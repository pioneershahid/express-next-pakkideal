# Floci troubleshooting guide

# ECS on floci: command cheat sheet

Cluster: `tasks-dev-ecs-cluster`
Services: `tasks-dev-backend`, `tasks-dev-frontend`

If the AWS CLI isn't already pointed at floci, add `--endpoint-url http://localhost:<port>` to each command.

## Inspect

```bash
# Cluster summary (running / pending / active services)
aws ecs describe-clusters --clusters tasks-dev-ecs-cluster \
  --query 'clusters[].{running:runningTasksCount,pending:pendingTasksCount,services:activeServicesCount}'

# Service summary
aws ecs describe-services --cluster tasks-dev-ecs-cluster \
  --services tasks-dev-backend tasks-dev-frontend \
  --query 'services[].{name:serviceName,desired:desiredCount,running:runningCount,pending:pendingCount}'

# List running tasks
aws ecs list-tasks --cluster tasks-dev-ecs-cluster --desired-status RUNNING

# Task details: which service/task definition each task belongs to
aws ecs describe-tasks --cluster tasks-dev-ecs-cluster \
  --tasks $(aws ecs list-tasks --cluster tasks-dev-ecs-cluster --query 'taskArns[]' --output text) \
  --query 'tasks[].{group:group,td:taskDefinitionArn,status:lastStatus}' --output table
```

## Scale

```bash
# Scale to 0
aws ecs update-service --cluster tasks-dev-ecs-cluster --service tasks-dev-backend  --desired-count 0
aws ecs update-service --cluster tasks-dev-ecs-cluster --service tasks-dev-frontend --desired-count 0

# Scale back up
aws ecs update-service --cluster tasks-dev-ecs-cluster --service tasks-dev-backend  --desired-count 2
aws ecs update-service --cluster tasks-dev-ecs-cluster --service tasks-dev-frontend --desired-count 2
```

Note: if the deploy script sets `desiredCount` on every run, it overrides a manual scale-to-0. Scale down after deploying, or parameterize the count.

## Stop leftover tasks

```bash
# Stop every task in the cluster
for t in $(aws ecs list-tasks --cluster tasks-dev-ecs-cluster --query 'taskArns[]' --output text); do
  aws ecs stop-task --cluster tasks-dev-ecs-cluster --task "$t" --reason "manual cleanup" >/dev/null
done
```

## Check floci containers

```bash
# All containers (task containers would be named tasks-dev-*)
docker ps --format 'table {{.ID}}\t{{.Names}}\t{{.Image}}\t{{.Status}}'

# Stop any leftover task containers (leaves floci-aws, floci-aws-ui, floci-aws-ecr-registry alone)
docker ps -q --filter "name=tasks-dev" | xargs -r docker stop
```

## Troubleshooting: GUI shows tasks but CLI shows none

Diagnosis from 2026-12-03 (floci 2.6.0):

- `list-tasks` was empty and `docker ps` showed no task containers.
- `describe-clusters` and the GUI still reported 8 running tasks.
- Conclusion: stale counter in floci, not real tasks. The CLI is the source of truth.

Options to clear it:

```bash
# 1. Restart floci (may wipe in-memory state; re-apply Terraform if resources vanish)
docker restart floci-aws

# 2. Delete services and cluster, then recreate with Terraform
aws ecs delete-service --cluster tasks-dev-ecs-cluster --service tasks-dev-backend  --force
aws ecs delete-service --cluster tasks-dev-ecs-cluster --service tasks-dev-frontend --force
aws ecs delete-cluster --cluster tasks-dev-ecs-cluster
terraform apply

# 3. Or ignore it: the number is cosmetic if the CLI shows nothing running
```

## What broke this time

The browser sent `POST https://tasks.example.com/api/tasks` to `192.168.1.33:443` and received 502. The frontend is a Next.js proxy. It receives `/api/tasks` and makes a separate server-side request to `https://api.example.com/tasks`. The two HTTPS connections have separate trust stores.

| Probe | Observed result |
|---|---|
| `GET https://tasks.example.com/api/health` | 200 from Next.js |
| `GET https://api.example.com/health` | 200 from Express |
| `GET https://api.example.com/tasks` without a session token | 401 from Express |
| `GET https://tasks.example.com/api/tasks` | 502 with `{"message":"Backend unreachable"}` |
| Node fetch from inside the frontend task | DNS resolves `api.example.com` to `172.18.0.2`, then TLS fails with `SELF_SIGNED_CERT_IN_CHAIN` |
| Same container with the Floci CA supplied to a one-off Node process | `/health` returns 200 and `/tasks` returns the expected 401 without a session token |

Both GET and POST use the same proxy helper. The 502 is generated when that helper catches the failed outbound request. It returns the backend's status when a response actually arrives. The tests used GET requests and did not create a task or modify the deployment.

### Where to look

These are paths under `/opt/express-next-tasks` on the SSH host.

| File | What to inspect |
|---|---|
| `frontend/app/api/tasks/route.ts:7` and `:12` | Both methods proxy to Express `/tasks`. |
| `frontend/lib/backend.ts:4`, `:9` and `:26` | The runtime URL, the actual fetch, and the catch block that masks the Node error behind a generic 502. |
| `infra/ecs_frontend.tf:54` | The ECS task receives `BACKEND_URL=https://api.example.com` at runtime. |
| `frontend/Dockerfile:11` | The Node runtime stage starts Next.js. The Floci CA belongs in the local variant of this stage. |
| `scripts/deploy-local.sh:55` and `:79` | The local frontend build and the ECS redeploy. The PowerShell equivalent is `scripts/deploy-images-local.ps1`. |
| `backend/src/routes/taskRoutes.ts:56` | Express returns 201 after authenticated task creation. |

### Reproduce it from the failing process

Run the Bash commands in this guide after `ssh root@192.168.1.33`. The current deployment had one frontend task. If you have several, select and test each frontend task by name.

```bash
fe=$(docker ps --filter name=tasks-dev-frontend --format '{{.Names}}' | head -n 1)
docker exec "$fe" sh -c 'printf "BACKEND_URL=%s\nNODE_EXTRA_CA_CERTS=%s\n" "$BACKEND_URL" "$NODE_EXTRA_CA_CERTS"'

probe='
const url = new URL("/health", process.env.BACKEND_URL);
require("node:dns").lookup(url.hostname, {all: true}, (err, addresses) =>
  console.log("DNS", err?.code ?? addresses));
fetch(url, {signal: AbortSignal.timeout(6000)})
  .then(response => console.log("HTTPS", response.status))
  .catch(error => {
    console.error(error.message, error.cause?.code, error.cause?.message);
    process.exitCode = 1;
  });
'
docker exec "$fe" node -e "$probe"
docker exec -i -e NODE_EXTRA_CA_CERTS=/dev/stdin "$fe" node -e "$probe" \
  </opt/floci/data/aws/tls/floci-root-ca.crt
```

The first probe currently prints `SELF_SIGNED_CERT_IN_CHAIN`. The second trusts the CA for that process and returns 200. No container files are edited. The `cause.code` field is more useful than Node's top-level `fetch failed` message.

### Make the fix yourself

1. Copy the Floci **root certificate** into the frontend build context. Use the certificate file ending in `.crt` and keep the CA private key on the server.

   ```bash
   cd /opt/express-next-tasks
   install -m 0644 /opt/floci/data/aws/tls/floci-root-ca.crt frontend/floci-root-ca.crt
   ```

2. Append these stages to `frontend/Dockerfile`, after the existing `run` stage. Select `floci` explicitly when building for the emulator. The last stage keeps the default build on the original runtime.

   ```dockerfile
   FROM run AS floci
   COPY --chmod=0644 floci-root-ca.crt /app/floci-root-ca.crt
   ENV NODE_EXTRA_CA_CERTS=/app/floci-root-ca.crt

   FROM run AS production
   ```

   Node reads `NODE_EXTRA_CA_CERTS` at process startup. This adds the local CA while keeping certificate and hostname verification enabled. [Node.js CLI documentation](https://nodejs.org/api/cli.html#node_extra_ca_certsfile)

3. Define the `faws` helper under “Compare the active ALB with other ALBs that share its ports,” then use your existing Floci ECR login to build, push and roll out **only the frontend**. The image below is the one the running ECS task definition uses. If this host needs a registry login, use the login block at lines 38–47 of `scripts/deploy-local.sh`.

   ```bash
   cd /opt/express-next-tasks
   frontend_image=000000000000.dkr.ecr.us-east-1.localhost:4566/tasks-dev-frontend:latest
   docker build --target floci -t "$frontend_image" frontend &&
     docker push "$frontend_image" &&
     faws --region us-east-1 ecs update-service --cluster tasks-dev-ecs-cluster \
       --service tasks-dev-frontend --force-new-deployment \
       --query 'service.{name:serviceName,desired:desiredCount,running:runningCount}' \
       --output table
   ```

   For future builds through the local script, add `--target floci` to its **frontend** `docker build` command so the next push retains this fix. If the CA changes, copy the new certificate and rebuild that image.

4. Once the new frontend task is running, reselect `fe`, confirm the certificate is readable and run the first Node probe again without the temporary CA injection. Expect 200. An unauthenticated GET to the public frontend's `/api/tasks` should return the backend's 401. Finally, sign in and add a task from the browser. DevTools should show 201 and the task should appear in the list. If the response changes to an application error after TLS succeeds, read its body before checking auth or the database.

## How the earlier DNS and ALB diagnoses worked

### 1. Follow the published UDP port all the way to the DNS listener

I read the incident notes, then checked `/opt/floci/compose.yaml`, the Docker and Compose versions, and the running container. The previously suggested `gw_priority: 100` change was already deployed. I checked the actual forwarding and listener addresses after Floci attached to its VPC network.

```bash
cd /opt/floci
docker compose version
docker version --format '{{.Server.Version}}'
docker compose ps
docker inspect floci-aws --format '{{range $name, $net := .NetworkSettings.Networks}}{{println $name $net.IPAddress $net.GwPriority}}{{end}}'
iptables -t nat -S | grep -- '--dport 5353'
ps -ef | grep '[d]ocker-proxy' | grep -- '-host-port 5353'
docker logs --tail 500 floci-aws 2>&1 |
  grep -Ei 'embedded dns server started|attached floci container' | tail -n 12

for host in tasks.example.com api.example.com; do
  dig @127.0.0.1 -p 5353 "$host" A +time=2 +tries=1 +noall +comments +answer
done
```

Originally the notes showed Docker forwarding to `10.0.0.2:53` while the listener was at `172.18.0.2:53`. On the live system the rule and proxy both pointed at `172.18.0.2:53`, and both queries returned authoritative answers. The comparison closed the DNS part of the investigation. The DNS port is published on host loopback.

### 2. Compare the same HTTPS request at three addresses

I kept the hostname fixed and changed only the destination address. The published LAN IP and both Floci container IPs all returned the same two failures. I then sent requests directly to the frontend and backend task IPs and got 200 from both. That located the remaining fault between the ALB listener and its target selection.

```bash
ca=/opt/floci/data/aws/tls/floci-root-ca.crt
response=$(mktemp)
for ip in 192.168.1.33 172.18.0.2 10.0.0.2; do
  for entry in tasks.example.com/ api.example.com/health; do
    host=${entry%%/*}
    if code=$(curl --noproxy '*' -sS --max-time 5 --cacert "$ca" \
      --resolve "$host:443:$ip" -o "$response" -w '%{http_code}' "https://$entry"); then
      printf '%s %s HTTP %s\n' "$ip" "$entry" "$code"
      if (( code >= 400 )); then
        head -c 350 "$response"
        printf '\n'
      fi
    fi
  done
done
rm -f -- "$response"
```

Use the current container IPs from `docker inspect` because task IPs can change after a deployment. `--resolve` preserves the HTTP hostname and TLS SNI while pinning the destination. For a direct task probe, read the current IPs with `docker inspect` and request the frontend on port `4306` at `/api/health` and the backend on port `3000` at `/health`.

In the original incident the storefront returned `No targets available` and the API returned `No listener for host`. In the new incident the 502 body is `Backend unreachable`. Reading the response body distinguished the two.

### 3. Compare the active ALB with other ALBs that share its ports

I located the Terraform files under `/opt/express-next-tasks/infra`, read `alb.tf` and `dns.tf`, and matched the live ALB against the state in `dp-express-next-tasks/tasks-aws.tfstate`. I compared Floci's persisted ELBv2 listener, rule and target-group data across regions and checked the same resources through the local API. The active ALB's generated hostname worked. The Route 53 aliases also pointed at that active ALB.

The decisive finding was another ALB with the same name in `us-west-2`. It had listeners on the same ports, declared the same custom hosts and had no registered targets. The active ALB was in `us-east-1`. Floci serves these listeners from shared sockets, so the HTTP hostname is involved in choosing the listener even when the aliases point to the correct ALB. [Floci ELBv2 listener selection](https://floci.io/floci/services/elb/#multiple-load-balancers-on-the-same-port)

```bash
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test
export AWS_EC2_METADATA_DISABLED=true AWS_PAGER=
faws() { aws --endpoint-url http://127.0.0.1:4566 --no-cli-pager "$@"; }

for region in us-east-1 us-west-2; do
  printf '\n%s\n' "$region"
  faws --region "$region" elbv2 describe-load-balancers \
    --query 'LoadBalancers[].{name:LoadBalancerName,dns:DNSName,vpc:VpcId}' --output table
  faws --region "$region" ecs list-clusters --query 'clusterArns' --output text
  for alb in $(faws --region "$region" elbv2 describe-load-balancers \
    --query 'LoadBalancers[].LoadBalancerArn' --output text); do
    faws --region "$region" elbv2 describe-listeners --load-balancer-arn "$alb" \
      --query 'Listeners[].[Port,Protocol,ListenerArn]' --output text
  done
done
```

For one listener, query `describe-rules --listener-arn "$listener"` and project `Rules[].{priority:Priority,hosts:Conditions[].HostHeaderConfig.Values[],paths:Conditions[].PathPatternConfig.Values[],target:Actions[].TargetGroupArn}`. For one target group, query `describe-target-health --target-group-arn "$group"` with `TargetHealthDescriptions[].{id:Target.Id,port:Target.Port,state:TargetHealth.State,reason:TargetHealth.Reason}`. Pass the region from the ARN.

### 4. Change the narrowest live setting and verify each path

After confirming the west-region ALB was outside the current Terraform state, I moved its HTTP and HTTPS listeners to unused ports `8080` and `8443` through Floci's `modify-listener` API. I then checked both custom hosts on the original ports and got 200 over HTTPS with the local CA.

The HTTP redirect still produced `//health` and following it returned 404. I removed the explicit `Path=/#{path}` from the active Floci redirect and verified 301 → 200, including a query string. A Terraform apply that rewrites the listener can restore the faulty redirect on Floci 2.6.0. I checked that both the listener port changes and the redirect action were saved in Floci's persisted data. [Floci redirect bug #9862](https://github.com/floci-io/floci/issues/9862)

## Keep command output focused

| What you need | How to narrow the output |
|---|---|
| The exact error and who emitted it | Read the browser's Network → Response body or use `curl -sS -w '\nHTTP %{http_code}\n'`. For large successful bodies, use `-o /dev/null` with `-w` to keep status, remote IP and timing. |
| A few AWS API fields | Use `--query` to project the fields. Use `--output table` to read rows or `--output text` for one scalar or a shell loop. Always pass the region and local endpoint. |
| One Docker container or setting | Use `docker ps --filter name=tasks-dev-frontend --format '{{.Names}} {{.Status}}'` and `docker inspect --format ...`. For runtime environment, print just the specific variable names you need. |
| Logs around one request | Use `docker logs --since 5m --tail 200 "$fe" 2>&1 \\| grep -Ei 'fetch failed|certificate|econn|enotfound|error' \\| tail -n 30`. A caught error may never appear in logs. Run a direct probe from that process's container to get the cause. |
| A few source lines on the SSH server | Use `grep -nE 'BACKEND_URL|Backend unreachable|fetch' frontend/lib/backend.ts` or `nl -ba frontend/lib/backend.ts \\| sed -n '1,45p'`. |

### ECS checks from the supplied cheatsheet

Compare desired, running and pending counts for the two services, then check actual task ARNs and containers. The supplied notes describe a prior incident where the GUI and `describe-clusters` reported eight running tasks while `list-tasks` and Docker showed none. Treat the cluster total as a summary and reconcile it with the task list and actual containers before considering any cleanup.

```bash
faws --region us-east-1 ecs describe-services --cluster tasks-dev-ecs-cluster \
  --services tasks-dev-backend tasks-dev-frontend \
  --query 'services[].{name:serviceName,desired:desiredCount,running:runningCount,pending:pendingCount}' \
  --output table
faws --region us-east-1 ecs list-tasks --cluster tasks-dev-ecs-cluster \
  --desired-status RUNNING --query 'taskArns[]' --output text
docker ps --filter name=tasks-dev --format 'table {{.Names}}\t{{.Image}}\t{{.Status}}'
```

For a returned task ARN, use `describe-tasks --tasks "$task" --cluster tasks-dev-ecs-cluster` with `--query 'tasks[].{group:group,taskDefinition:taskDefinitionArn,status:lastStatus}'`. The cheatsheet's scale, stop, restart and delete commands change the deployment. They were not used for this diagnosis.
