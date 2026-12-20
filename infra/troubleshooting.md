# AWS aur Floci troubleshooting

[Project README](../README.md) | [Terraform deployment](README.md)

Browser DevTools mein **Network > Response** se status aur response body dekhein. Phir request path follow karein. DNS aur TLS ke liye Route 53 aur ACM, routing ke liye ALB rules aur target health, aur task startup ke liye ECS events, stopped reasons aur logs dekhein.

### CLI syntax samjhein

Bash examples mein pehle environment select karein. AWS ke liye `aws --profile "$profile" --region "$region" sts get-caller-identity` se account aur ARN check karein. `profile` aur `region` apni values par set karein. Neeche ke `faws` examples Floci ke liye hain. AWS par inhi service commands ko `aws --profile "$profile" --region "$region"` ke saath chalayein aur resource names deployed stack se lein.

- `aws ecs describe-services help` required arguments aur output fields dikhata hai.
- `--cluster` aur `--services` operation ke inputs hain. `--query` returned JSON par JMESPath lagata hai. Pehle `--output json` se response dekhein, phir query chhoti karein.
- `services[]` har service select karta hai. `services[0]` pehli service select karta hai. `services[].{Name:serviceName,Running:runningCount}` readable column names banata hai. `Listeners[?Port==`443`]` matching rows select karta hai.
- `--output table` summaries ke liye, `json` nested detail ke liye, aur `text` known single value ko variable mein lene ke liye use karein. Paginated result mein `text` query har page par lag sakti hai. [AWS CLI filtering guide](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)

### Connect to Floci

Terraform outputs ke liye active Floci state use karein. Windows deployment script `TF_DATA_DIR` ko `infra/.terraform-floci` par set karti hai. Doosri shell mein output lene se pehle wahi Terraform data directory aur Floci endpoint select karein.

Floci Linux host par loopback use karein. LAN client se CLI chalate waqt reachable Floci URL set karein. Docker aur local CA checks Floci host par chalayein.

```bash
region=us-east-1
floci_endpoint=http://127.0.0.1:4566
ca=/opt/floci/data/aws/tls/floci-root-ca.crt

faws() {
  AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_SESSION_TOKEN= \
    AWS_EC2_METADATA_DISABLED=true aws --endpoint-url "$floci_endpoint" \
    --region "$region" --no-cli-pager "$@"
}
```

### Floci demo user

[Connect to Floci](#connect-to-floci) mein `faws` define karein, phir `pool` ko local Terraform output se set karein. Pool email se sign-in karta hai. CLI ka `Username` UUID ho sakta hai.

```bash
pool=$(terraform -chdir=infra output -raw cognito_user_pool_id)
faws cognito-idp list-users --user-pool-id "$pool" \
  --query 'Users[*].{Username:Username,Status:UserStatus,Email:Attributes[?Name==`email`].Value | [0]}' \
  --output table
```

Local test user reset karna ho to list se username select karein. Yeh command password badalti hai. Sirf Floci test pool par chalayein.

```bash
read -r -p 'Floci username: ' username
read -rs -p 'New test password: ' password
printf '\n'
faws cognito-idp admin-set-user-password --user-pool-id "$pool" \
  --username "$username" --password "$password" --permanent
unset password
```

### 1. Check containers and published ports

```bash
docker ps -a
docker port floci-aws
docker logs --tail 200 floci-aws 2>&1 | grep -i dns
```

Check that Floci and the frontend and backend task containers are running. Look for published ports 80, 443 and 4566, and note the host binding for container port `53/udp`, if published.

### 2. Check the VPC and subnets

```bash
faws ec2 describe-vpcs --query 'Vpcs[*].[VpcId,CidrBlock,IsDefault]' --output table
faws ec2 describe-subnets --query 'Subnets[*].[SubnetId,VpcId,CidrBlock,AvailabilityZone]' --output table
```

### 3. Check ALB listeners and rules

```bash
alb=$(faws elbv2 describe-load-balancers --names tasks-dev-alb \
  --query 'LoadBalancers[0].LoadBalancerArn' --output text)
faws elbv2 describe-listeners --load-balancer-arn "$alb" --output table

listener=$(faws elbv2 describe-listeners --load-balancer-arn "$alb" \
  --query 'Listeners[?Port==`443`].ListenerArn | [0]' --output text)
faws elbv2 describe-rules --listener-arn "$listener" --output json
```

On port 443, expect the default action to forward to `tasks-dev-fe-tg` and the `api.example.com` host rule to forward to `tasks-dev-be-tg`. The current Terraform also forwards `/health`, `/tasks` and `/tasks/*` to Express through a separate path rule. If a lookup returns `None` or an error, resolve the missing resource before running commands that use its ARN.

### 4. Check target health

```bash
for name in tasks-dev-fe-tg tasks-dev-be-tg; do
  group=$(faws elbv2 describe-target-groups --names "$name" \
    --query 'TargetGroups[0].TargetGroupArn' --output text) || continue
  printf '%s\n' "$name"
  faws elbv2 describe-target-health --target-group-arn "$group" \
    --query 'TargetHealthDescriptions[*].[Target.Id,Target.Port,TargetHealth.State,TargetHealth.Reason]' \
    --output table
done
```

Expect registered, healthy targets in both groups. If either group is empty or unhealthy, check ECS service events, target registration, and the health check path and port.

### 5. Check Route 53 and DNS

```bash
faws route53 list-hosted-zones --query 'HostedZones[*].[Name,Id]' --output table
read -r -p 'Hosted zone ID for example.com: ' zone
faws route53 list-resource-record-sets --hosted-zone-id "$zone" --output table
docker port floci-aws 53/udp
```

Check that both custom hostnames point to the active ALB. The commands below use the loopback binding from the earlier incident. Substitute the current binding if it differs.

```bash
for host in tasks.example.com api.example.com; do
  dig @127.0.0.1 -p 5353 "$host" A +time=2 +tries=1
done
```

If UDP DNS is unpublished or the query times out, continue with the pinned HTTPS tests. See [the earlier DNS investigation](#1-follow-the-published-udp-port-all-the-way-to-the-dns-listener) for a forwarding mismatch.

### 6. Check the HTTPS certificate

Look up the certificate attached to the active port 443 listener. Check its status and verify that its names cover both hosts.

```bash
cert=$(faws elbv2 describe-listeners --load-balancer-arn "$alb" \
  --query 'Listeners[?Port==`443`].Certificates[0].CertificateArn | [0]' --output text)
faws acm describe-certificate --certificate-arn "$cert" \
  --query 'Certificate.{Domain:DomainName,Names:SubjectAlternativeNames,Status:Status}'
```

### 7. Test HTTPS with and without DNS

Set `alb_ip` to an address that serves the published HTTPS port. The probes pin the destination while retaining the hostname for TLS and routing. Repeat without `--resolve` to check the client's normal name resolution. [curl manual](https://curl.se/docs/manpage.html#--resolve)

```bash
alb_ip=127.0.0.1
curl --noproxy '*' -sS --max-time 10 --cacert "$ca" \
  --resolve "tasks.example.com:443:$alb_ip" -w '\nHTTP %{http_code}\n' \
  https://tasks.example.com/api/health
curl --noproxy '*' -sS --max-time 10 --cacert "$ca" \
  --resolve "api.example.com:443:$alb_ip" -w '\nHTTP %{http_code}\n' \
  https://api.example.com/health
```

| Symptom | Next check |
|---|---|
| DNS query times out | Check UDP publication, forwarding and the DNS listener. |
| `No targets available` or HTTP 503 | Check the selected target group and its registrations. |
| `No listener for host` | Check the listener rules and look for another ALB serving the same hostname and port. |
| Certificate or hostname verification fails | Check the local CA, requested hostname and certificate on port 443. |
| Pinned HTTPS works and the normal request fails | Check which address the client resolves and whether it can reach it. |
| Frontend 502 with `Backend unreachable` | Probe the backend from inside the frontend task and inspect the Node error cause. |

### ECS aur CloudWatch checks

Cluster: `tasks-dev-ecs-cluster`
Services: `tasks-dev-backend`, `tasks-dev-frontend`

Use the `faws` helper above.

Service ke desired, running aur pending counts se shuru karein. Events se pata chalta hai ke scheduler ko image pull, task startup, placement ya ALB health mein kya problem mili.

```bash
cluster=tasks-dev-ecs-cluster
service=tasks-dev-backend

faws ecs describe-services --cluster "$cluster" --services "$service" \
  --query 'services[].{Name:serviceName,Desired:desiredCount,Running:runningCount,Pending:pendingCount,Revision:taskDefinition}' \
  --output table
faws ecs describe-services --cluster "$cluster" --services "$service" \
  --query '{Events:services[0].events[:5].[createdAt,message],Failures:failures}' \
  --output json

faws ecs list-tasks --cluster "$cluster" --service-name "$service" \
  --desired-status STOPPED --query 'taskArns' --output json
```

Recent stopped task ka ARN list se copy karein. Agar list empty ho, events aur logs check karein. Running task ke liye `--desired-status RUNNING` use karein. Actual task state `lastStatus` mein milti hai. [AWS ECS stopped task guide](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html)

```bash
read -r -p 'Task ARN: ' task
faws ecs describe-tasks --cluster "$cluster" --tasks "$task" \
  --query '{Tasks:tasks[].{Status:lastStatus,StopCode:stopCode,Reason:stoppedReason,Containers:containers[].{Name:name,Exit:exitCode,Reason:reason}},Failures:failures}' \
  --output json
```

Task definition ka image, configured backend URL aur log group dekhein. `service=tasks-dev-frontend` set karke bhi yeh check karein.

```bash
definition=$(faws ecs describe-services --cluster "$cluster" --services "$service" \
  --query 'services[0].taskDefinition' --output text)
faws ecs describe-task-definition --task-definition "$definition" \
  --query 'taskDefinition.containerDefinitions[].{Image:image,Backend:environment[?name==`BACKEND_URL`].value | [0],LogGroup:logConfiguration.options."awslogs-group"}' \
  --output json

faws logs tail "/aws/ecs/$service" --since 15m
```

Use the log group returned by the task definition if it differs. On the Floci host, find the actual task container with `docker ps --filter "name=$service"` and read its recent output with `docker logs --tail 100 "$container"` after setting `container` to its name.

### Cloud Map, Cognito aur DynamoDB checks

Agar sirf task requests fail hon, frontend task se backend `/health` check karein. Cloud Map private route ke liye pehle namespace aur service ID dhoondein, phir registered endpoints dekhein.

```bash
faws servicediscovery list-namespaces --query 'Namespaces[].[Id,Name,Type]' --output table
faws servicediscovery list-services --query 'Services[].[Id,Name,NamespaceId]' --output table
read -r -p 'Cloud Map backend service ID: ' discovery_service
faws servicediscovery list-instances --service-id "$discovery_service" \
  --query 'Instances[].{Id:Id,IP:Attributes.AWS_INSTANCE_IPV4}' --output table
```

Agar sign-in 200 ke baad task request 403 de, backend logs aur token issuer check karein. Pool ke OpenID configuration URL par advertised `issuer` ko backend ki expected value se compare karein. DynamoDB error aaye to table name aur region verify karein. CLI par table milne se aapke CLI principal ka access confirm hota hai. App ke access ke liye task role aur backend logs check karein.

```bash
table=$(terraform -chdir=infra output -raw tasks_table_name)
faws dynamodb describe-table --table-name "$table" \
  --query 'Table.{Name:TableName,Status:TableStatus,Keys:KeySchema}' --output json
```

<a id="stale-floci-task-counter"></a>

### Stale Floci task counter check karein

Services settle hone ke baad cluster summary, ECS task list aur Floci host par Docker containers compare karein. Floci 2.6.0 ki ek observation mein cluster summary ne 28 running tasks report kiye jab ek frontend aur ek backend healthy the. Mismatch emulator restart ke baad bhi reh sakta hai.

```bash
(
set -o pipefail
cluster=tasks-dev-ecs-cluster
reported=$(faws ecs describe-clusters --clusters "$cluster" \
  --query 'clusters[0].runningTasksCount' --output text) &&
listed=$(faws ecs list-tasks --cluster "$cluster" --desired-status RUNNING --output json \
  | jq -e '.taskArns | if type == "array" then length else error("Missing task ARNs") end') && {
  printf 'Cluster summary: %s. Task ARNs with RUNNING desired state: %s.\n' "$reported" "$listed"
  docker ps --filter name=tasks-dev
}
)
```

`list-tasks --desired-status RUNNING` desired state filter karta hai. Actual `lastStatus` ke liye task ARNs ko `describe-tasks` se check karein aur service counts aur Docker se confirm karein. Desired count ka faisla verified workloads par karein. Agar mismatch repeat ho, upstream report ke liye Floci version aur rollout ya restart se pehle aur baad ke counts record karein.

## Incident: Next.js returned 502 because Node did not trust the Floci CA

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
| `frontend/Dockerfile:11` | The standard runtime stage starts Next.js. |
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

During the incident, the first probe printed `SELF_SIGNED_CERT_IN_CHAIN`. The second trusted the CA for that process and returned 200. The `cause.code` field is more useful than Node's top-level `fetch failed` message.

### Current fix on Floci and AWS

Set `backend_discovery_namespace = "tasks-dev.internal"` in the environment tfvars. Terraform registers Express with ECS service discovery and sets the Next.js task's `BACKEND_URL` to `http://backend.tasks-dev.internal:3000`. Use the standard frontend image. Once deployed, run the first Node probe from the frontend task and expect HTTP 200. The one-off CA probe above applies to the earlier public HTTPS backend route.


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
for check_region in us-east-1 us-west-2; do
  printf '\n%s\n' "$check_region"
  region="$check_region" faws elbv2 describe-load-balancers \
    --query 'LoadBalancers[].{name:LoadBalancerName,dns:DNSName,vpc:VpcId}' --output table
  region="$check_region" faws ecs list-clusters --query 'clusterArns' --output text
  for alb in $(region="$check_region" faws elbv2 describe-load-balancers \
    --query 'LoadBalancers[].LoadBalancerArn' --output text); do
    region="$check_region" faws elbv2 describe-listeners --load-balancer-arn "$alb" \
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
| Logs around one request | Use `docker logs --since 5m --tail 200 "$fe" 2>&1 \| grep -Ei 'fetch failed\|certificate\|econn\|enotfound\|error' \| tail -n 30`. A caught error may never appear in logs. Run a direct probe from that process's container to get the cause. |
| A few source lines on the SSH server | Use `grep -nE 'BACKEND_URL|Backend unreachable|fetch' frontend/lib/backend.ts` or `nl -ba frontend/lib/backend.ts \| sed -n '1,45p'`. |
