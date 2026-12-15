# Express + Next.js Tasks App

Yeh app tasks banane, dekhne, edit karne aur delete karne ke liye hai. Next.js browser aur API ke beech ka kaam sambhalta hai, Express business logic chalata hai, Cognito sign-in verify karta hai aur DynamoDB tasks store karta hai.

- [Local development aur debugging](#local-development)
- [Sign-in aur task request ka flow](#request-flow)
- [Tests](#tests)
- [AWS par Terraform deployment](#aws-terraform-deployment)
- [Private backend routing: Cloud Map aur Service Connect](#private-backend-routing)
- [Floci par Terraform deployment](#floci-deployment)
- [AWS CLI troubleshooting](#aws-cli-troubleshooting)
- [Design decisions](Design%20decision.md)

<a id="local-development"></a>

## Local development aur debugging

| Tareeqa | Frontend | Express | Frontend ka `BACKEND_URL` |
| --- | --- | --- | --- |
| VS Code ka **Full stack (F5)** | `http://localhost:4306` | `http://localhost:3000` | `http://localhost:3000` |
| Floci ECS | `https://tasks.example.com` | `https://api.example.com` public entry | `http://backend.tasks.internal:3000` Cloud Map par |

### Runtime settings

Local run ke liye [backend/.env.example](backend/.env.example) aur [frontend/.env.example](frontend/.env.example) se settings lein. Express ke liye `TASKS_TABLE` ko selected environment ki DynamoDB table par set karein.

| Setting | Local app with Floci | ECS on AWS |
| --- | --- | --- |
| `AWS_ENDPOINT` | App jis machine ya container mein chalti hai, wahan se reachable Floci URL dein. Host par `http://localhost:4566` ya LAN par `http://192.168.1.33:4566` misaal hain. | Unset rakhein taake SDK AWS service endpoints use kare. |
| `AWS_REGION` | Floci resources wali region dein, aam tor par `us-east-1`. | Terraform deployment wali region inject karta hai. Region AWS aur Floci dono mein relevant hai. |
| `COGNITO_CLIENT_ID` | Next.js sign-in ke liye aur Express ID token audience check ke liye use karta hai. | Terraform dono ECS task definitions mein app client ID deta hai. |
| `COGNITO_USER_POOL_ID` | Express pool ke issuer aur JWKS ke liye use karta hai. | Terraform pool se ID leta hai aur task definitions mein inject karta hai. |

Cognito IDs dene ke do tareeqe hain.

1. **Local env mein values set karein.** Sahi Terraform workspace/state se `terraform output -raw cognito_user_pool_id` aur `terraform output -raw cognito_client_id` lein. Agar pool Terraform se manage nahi hota, AWS CLI se `cognito-idp list-user-pools --max-results 20` aur `cognito-idp list-user-pool-clients --user-pool-id "$pool"` chalayein. Floci ke liye neeche wala `faws` helper use karein. Values badalne par local processes restart karein aur naye pool ya client se dobara sign in karein.
2. **Deployment se values inject karein.** ECS ke liye yeh repo already Terraform resource references use karta hai. ID change hone par plan review karke apply karein. ECS updated runtime env wali task definition par roll out karega. Sirf env change ke liye image rebuild ki zaroorat nahi. Agar central runtime config chahiye to SSM Parameter Store ek option hai. ECS startup par inject ki gayi parameter value badle to fresh tasks start karne honge.

Pool aur app client IDs identifiers hain. Passwords, client secrets aur AWS credentials ko secret storage ya workload identity ke through handle karein. `AWS_ENDPOINT` app ki setting hai. CLI ke liye `--endpoint-url` aur Terraform scripts ke liye `AWS_ENDPOINT_URL` use hota hai.

### App chalana

**VS Code.** Project root open karein. Dono app folders mein dependencies install karne ke liye `npm ci` chalayein. Run and Debug mein **Full stack (F5)** select karke F5 dabayein. Next.js ka output integrated terminal mein aur Express ka output Debug Console mein aata hai. `.vscode/launch.json` mein explicitly set env values bhi check karein agar aap ne host ya pool change kiya ho.

Debug karte waqt yeh breakpoints request ke raste mein aate hain.

| Sawal | File |
| --- | --- |
| Sign-in kahan handle hota hai? | [frontend/app/api/auth/signin/route.ts](frontend/app/api/auth/signin/route.ts) |
| Browser ka task request kahan aata hai? | [frontend/app/api/tasks/route.ts](frontend/app/api/tasks/route.ts) |
| Next.js Express ko kaise call karta hai? | [frontend/lib/backend.ts](frontend/lib/backend.ts) |
| Express token kahan verify karta hai? | [backend/src/middleware/auth.ts](backend/src/middleware/auth.ts) |
| Task list aur create logic kahan hai? | [backend/src/routes/taskRoutes.ts](backend/src/routes/taskRoutes.ts) |

<a id="request-flow"></a>

## Sign-in aur task request ka flow

1. Browser credentials Next.js ke `POST /api/auth/signin` par bhejta hai.
2. Next.js Cognito se sign-in karta hai aur ID token `tasks_id_token` naam ki `HttpOnly` cookie mein set karta hai. Browser cookie bhejta hai aur client-side JavaScript usay read nahi kar sakti.
3. Browser Next.js ke `GET /api/tasks` ya `POST /api/tasks` ko call karta hai. Kisi ek task ke liye `/api/tasks/[id]` ka route use hota hai.
4. `frontend/lib/backend.ts` cookie se token parhta hai aur Express ko HTTP `Authorization: Bearer ...` header ke saath call karta hai.
5. Express Cognito JWKS se JWT ki signature, issuer aur audience verify karta hai. Phir route user ke tasks par kaam karta hai aur DynamoDB se read ya write karta hai.

### Floci demo user

[AWS CLI troubleshooting](#aws-cli-troubleshooting) mein `faws` define karein, phir `pool` ko local Terraform output se set karein. Pool email se sign-in karta hai. CLI ka `Username` UUID ho sakta hai.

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

<a id="tests"></a>

## Tests

`backend/` aur `frontend/` dono mein `npm ci` ke baad `npm test` chalayein. Backend ke [app.test.ts](backend/src/app.test.ts) aur frontend ke [AuthForm.test.tsx](frontend/components/AuthForm.test.tsx) se shuru karein. Live sign-in, routing aur task creation Floci ya dedicated AWS test deployment par verify karein.

<a id="aws-terraform-deployment"></a>

## AWS par Terraform deployment

Yeh [infra/](infra/) ke current code ka deployment hai. Browser app hostname use karta hai. Default setting mein Next.js public API hostname se Express ko call karta hai. Private backend hostname enable karne ke liye neeche Cloud Map ke steps dekhein.

- Public ALB kam az kam do public subnets mein hota hai. Port `443` app aur API hostname ke ACM certificate se HTTPS serve karta hai. Port `80` HTTPS par redirect karta hai.
- Next.js aur Express ECS Fargate services private subnets mein hoti hain. Service ports ka inbound access ALB security group se aata hai. Cloud Map enable ho to backend port par frontend task security group se bhi traffic allow hota hai.
- Public Route 53 hosted zone mein app aur API ke A-alias records isi ALB ko point karte hain. HTTPS listener API hostname aur raw `/health`, `/tasks` aur `/tasks/*` paths Express ko forward karta hai.
- Cognito user pool aur app client, DynamoDB task table, ECR repos, CloudWatch log groups, task aur execution IAM roles, NAT, aur S3 aur DynamoDB gateway endpoints stack ka hissa hain.
- Express ka `GET /health` health checks ke liye public hai. Task routes valid Cognito token mangte hain.

### Kya chahiye

- Stack ke resources create karne ki permission wale AWS credentials.
- Apna registered domain aur us ka existing public Route 53 hosted zone. Registrar mein usi hosted zone ke name servers delegate karein. Tfvars ke `example.com` placeholders ki teenon values apne domain se badlein.
- Terraform state ke liye pehle se bana S3 bucket. Is deployment ka state key `tasks-aws.tfstate` hai. Purani Floci state ko AWS state mein migrate na karein.
- Terraform `1.10` ya baad ka version, kyun ke S3 backend native state locking use karta hai.

Terraform existing hosted zone mein ACM validation records aur app/API aliases add karta hai. Registrar delegation aap alag se karte hain. DNS kisi aur provider par ho to pehle zone ko Route 53 mein move ya delegate karein aur current records, jaise MX, preserve karein.

### Configure karein aur apply chalayein

`infra/` se PowerShell mein yeh commands chalayein.

```powershell
Copy-Item backend.hcl.example backend.hcl
```

`backend.hcl` mein apna S3 state bucket set karein. `terraform.tfvars` edit karein. Agar file maujood na ho to `terraform.tfvars.example` copy karein. Misaal yeh hai.

```hcl
hosted_zone_name = "mydomain.com"
app_domain       = "tasks.mydomain.com"
api_domain       = "api.mydomain.com"
```

S3 backend initialize karein, plan parhein aur phir apply karein.

```powershell
terraform init -reconfigure -backend-config=backend.hcl
terraform plan
terraform apply
```

Terraform ACM ke DNS validation records add karta hai, certificate validate hone ka wait karta hai aur HTTPS listener aur Route 53 aliases create karta hai.

### App images publish karein

Terraform ECR repos aur ECS services banata hai. Pehli apply ke baad `infra/` se images push karein aur ECS deploy force karein.

```powershell
$backendRepo = terraform output -raw ecr_backend_url
$frontendRepo = terraform output -raw ecr_frontend_url
$region = terraform output -raw aws_region
$registry = $backendRepo.Split('/')[0]
aws ecr get-login-password --region $region | docker login --username AWS --password-stdin $registry

docker build -t "${backendRepo}:latest" ../backend
docker push "${backendRepo}:latest"
docker build -t "${frontendRepo}:latest" ../frontend
docker push "${frontendRepo}:latest"

$cluster = terraform output -raw ecs_cluster_name
$backendService = terraform output -raw backend_service_name
$frontendService = terraform output -raw frontend_service_name
aws ecs update-service --cluster $cluster --service $backendService --force-new-deployment
aws ecs update-service --cluster $cluster --service $frontendService --force-new-deployment
aws ecs wait services-stable --cluster $cluster --services $backendService $frontendService
```

### Public DNS aur routes test karein

Pehle delegation, ACM validation, image deployment aur ECS health checks complete hon. Phir yeh URLs aur health response check karein.

```powershell
terraform output -raw frontend_url
terraform output -raw backend_url
terraform output -json route53_zone_name_servers
curl.exe -i "https://api.mydomain.com/health"
```

Browser mein frontend URL kholein aur deployed Cognito pool ke user se sign in karein. Bina token `GET /tasks` ka expected jawab `401` hai. Signed-in frontend se task request Next.js ke zariye Express tak pohanchni chahiye. ALB internet-facing hai aur HTTP/HTTPS ingress internet se accept karta hai. Agar test site private rakhni ho to ingress ko trusted source ranges tak limit karein.

### Terraform files ka naqsha

| File | Kaam |
| --- | --- |
| [main.tf](infra/main.tf) | AWS provider aur default tags |
| [backend.tf](infra/backend.tf) | AWS ke liye S3 state key |
| [network.tf](infra/network.tf) | VPC, subnets, gateways, NAT aur gateway endpoints |
| [dns.tf](infra/dns.tf) | Existing public zone, ACM validation aur ALB aliases |
| [alb.tf](infra/alb.tf) | Public ALB, HTTPS aur redirect listeners, host aur path routing |
| [ecs_cluster.tf](infra/ecs_cluster.tf), [ecs_backend.tf](infra/ecs_backend.tf), [ecs_frontend.tf](infra/ecs_frontend.tf) | ECS cluster, services aur task security groups |
| [modules/ecs-service](infra/modules/ecs-service/) | Task definitions, services, logs aur autoscaling |
| [cognito.tf](infra/cognito.tf), [dynamo.tf](infra/dynamo.tf) | Sign-in aur task storage |
| [iam.tf](infra/iam.tf) | ECS execution aur limited-permission task roles |
| [ecr.tf](infra/ecr.tf) | Backend aur frontend image repos |
| [outputs.tf](infra/outputs.tf) | Test URLs, Route 53 name servers aur deployment identifiers |

<a id="private-backend-routing"></a>

## Private backend routing

`BACKEND_URL` Next.js server ko batata hai ke Express kahan milta hai. Isay runtime par configure karein. Browser Next.js ke same-origin `/api/*` routes use karta hai.

| Setup | Next.js ka `BACKEND_URL` | | --- | --- |
| Next.js aur Express ek host par | `http://localhost:3000` | | Dono containers ek Compose network par | `http://backend:3000`, agar Compose service ka naam `backend` ho |
| Default Terraform deployment | `https://<api_domain>`, public ALB ka API hostname |
| Cloud Map enabled | `http://backend.tasks.internal:3000`, agar namespace `tasks.internal` ho |
| ECS Service Connect configured | `http://backend:3000`, agar client alias `backend` ho |

Image build ke waqt Compose hostname set karna zaroori nahi. Agar Express EC2 par chale, pehle us ka stable DNS name ya internal ALB configure karein. Phir reachable URL ECS task env mein set karein aur frontend roll out karein. Usi frontend network se DNS, backend port aur security group access verify karein. Private hostname resolve karne ke liye frontend ko us VPC ya connected DNS/network tak access chahiye.

Floci ki `floci.tfvars` Cloud Map enable karti hai. Backend ECS tasks private DNS service mein register hote hain. Terraform us name ko frontend ke `BACKEND_URL` mein inject karta hai. Browser ka HTTPS aur public API alias ALB par rehte hain. AWS ke private routing alternatives aur selection ke liye [Design decisions](Design%20decision.md#private-service-discovery) dekhein.

<a id="floci-deployment"></a>

## Floci par Terraform deployment
**Windows project folder se Floci plan.** PowerShell mein project root se yeh command chalayein. Script existing Floci state bucket aur key use karti hai, API ko LAN endpoint par bhejti hai aur `infra/floci.tfvars` load karke `infra/floci.tfplan` save karti hai.

```powershell
.\scripts\deploy-local.ps1 -Endpoint http://192.168.1.33:4566
terraform -chdir=infra show floci.tfplan
```

`floci.tfvars` Terraform khud se load nahi karta. Floci state ke saath plain `terraform plan` Cloud Map aur local Cognito settings ko hataane ka plan bana sakta hai. AWS ke liye `floci.tfvars` omit karein aur AWS backend use karein. Floci plan mein Route 53 zone ya existing service delete hoti dikhe to pehle state aur live resources compare karein.

**Bash se manual plan.** Project root se `cd infra` karein. Windows ke local project, WSL ya kisi aur LAN machine se LAN endpoint use karein. Floci host khud se chalate waqt loopback endpoint use kar sakte hain.

```bash
cd infra
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1 AWS_EC2_METADATA_DISABLED=true
export AWS_ENDPOINT_URL=http://192.168.1.33:4566
export AWS_ENDPOINT_URL_S3="$AWS_ENDPOINT_URL"
export TF_DATA_DIR="$PWD/.terraform-floci"
terraform init -reconfigure -backend-config=backend.floci.hcl
terraform state list
terraform plan -var-file=floci.tfvars -out=floci.tfplan
terraform show floci.tfplan
```

Plan review ke baad isi configuration aur API env wali shell mein `terraform apply floci.tfplan` chalayein. Existing stack migrate karte hue pehle sirf backend service ka plan/apply kar sakte hain. Plan command mein `-target=module.backend.aws_ecs_service.this` add karein, phir Cloud Map registration verify karein. Us ke baad frontend ka plan review karein. Targeted apply ke baad full plan pending changes dikhata hai. Purani state mein managed Route 53 zone ka entry ab state se hat jayega aur hosted zone data source ke zariye use hota rahega. Public ALB listener drift aur purani ECS task revisions ko apply se pehle alag se review karein.

**Floci Cognito settings.** `infra/floci.tfvars` se Express ko `AWS_ENDPOINT=http://localhost.floci.io:4566` milta hai taake woh container network se JWKS aur DynamoDB tak pohanch sake. `issuer_base_url` Floci ke `FLOCI_BASE_URL` ke barabar rakhein. Terraform us URL ke saath pool ID jor kar `COGNITO_ISSUER` set karta hai. Sign-in 200 ke baad task request 403 de to backend ke token verification logs aur pool ke OpenID metadata mein issuer check karein.

**Containers roll out aur verify karein.** Terraform task definition ka runtime env update karta hai. Agar app source bhi update hua ho to usi Floci registry mein images build aur push karein. Sirf routing change mein existing images reuse karke ECS ka naya deployment trigger kar sakte hain.

```bash
for role in backend frontend; do
  aws --endpoint-url "$AWS_ENDPOINT_URL" ecs update-service \
    --cluster tasks-dev-ecs-cluster --service "tasks-dev-$role" \
    --force-new-deployment \
    --query 'service.{name:serviceName,desired:desiredCount,running:runningCount}'
done
```

Naye frontend container mein `BACKEND_URL` inspect karein aur usi container se `http://backend.tasks.internal:3000/health` test karein. `200` aaye to phir browser se app health aur task proxy check karein. Bina login `GET /api/tasks` ka expected jawab `401` hai. Signed-in test user se task create karne par `201` aana chahiye. Backend replacement ke baad Cloud Map `list-instances --service-id <SERVICE_ID>` mein naye task ka ID aur IP confirm karein. Container IP ko env mein hardcode karne se agli replacement par route toot sakta hai.

**AWS par Cloud Map enable karna.** Normal AWS backend aur credentials use karein. Apni environment tfvars mein `backend_discovery_namespace = "tasks.internal"` add karein aur normal plan/apply follow karein. VPC mein DNS support aur hostnames enabled hone chahiye. Private backend HTTP ka faisla apni network aur encryption policy ke mutabiq karein.

## AWS CLI troubleshooting

Browser DevTools mein **Network > Response** se status aur response body dekhein. Phir request path follow karein. DNS aur TLS ke liye Route 53 aur ACM, routing ke liye ALB rules aur target health, aur task startup ke liye ECS events, stopped reasons aur logs dekhein.

### CLI syntax samjhein

Bash examples mein pehle environment select karein. AWS ke liye `aws --profile "$profile" --region "$region" sts get-caller-identity` se account aur ARN check karein. `profile` aur `region` apni values par set karein. Neeche ke `faws` examples Floci ke liye hain. AWS par inhi service commands ko `aws --profile "$profile" --region "$region"` ke saath chalayein aur resource names deployed stack se lein.

- `aws ecs describe-services help` required arguments aur output fields dikhata hai.
- `--cluster` aur `--services` operation ke inputs hain. `--query` returned JSON par JMESPath lagata hai. Pehle `--output json` se response dekhein, phir query chhoti karein.
- `services[]` har service select karta hai. `services[0]` pehli service select karta hai. `services[].{Name:serviceName,Running:runningCount}` readable column names banata hai. `Listeners[?Port==`443`]` matching rows select karta hai.
- `--output table` summaries ke liye, `json` nested detail ke liye, aur `text` known single value ko variable mein lene ke liye use karein. Paginated result mein `text` query har page par lag sakti hai. [AWS CLI filtering guide](https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html)

### Connect to Floci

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

### Troubleshooting: GUI shows tasks but CLI shows none

Diagnosis from 2026-12-03 (floci 2.6.0):

- `list-tasks` was empty and `docker ps` showed no task containers.
- `describe-clusters` and the GUI still reported 8 running tasks.
- The cluster counter appeared stale. Reconcile the task list with Docker before taking action.

Agar task ARN aur task container dono absent hain, summary counter ki wajah se services delete karne ki zaroorat nahi. Floci restart se pehle state persistence check karein.

## Incident: Next.js returned 502 because Node did not trust the Floci CA

The browser sent `POST https://tasks.example.com/api/tasks` to `192.168.1.33:443` and received 502. The frontend is a Next.js proxy. It receives `/api/tasks` and makes a separate server-side request to `https://api.example.com/tasks`. The two HTTPS connections have separate trust stores.

| Probe | Observed result |
|---|---|
| `GET https://tasks.example.com/api/health` | 200 from Next.js |
| `GET https://api.example.com/health` | 200 from Express |
| `GET https://api.example.com/tasks` without a session token | 401 from Express |
| `GET https://tasks.example.com/api/tasks` | 502 with `{"message":"Backend unreachable"}` |
| Node fetch from inside the frontend task | DNS resolves `api.example.com` to `172.18.0.2`, then TLS fails with `SELF_SIGNED_CERT_IN_CHAIN` | | Same container with the Floci CA supplied to a one-off Node process | `/health` returns 200 and `/tasks` returns the expected 401 without a session token |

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

During the incident, the first probe printed `SELF_SIGNED_CERT_IN_CHAIN`. The second trusted the CA for that process and returned 200. The `cause.code` field is more useful than Node's top-level `fetch failed` message.

### Add the Floci CA to the local frontend image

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

3. Use the `faws` helper above and your existing Floci ECR login to build, push and roll out **only the frontend**. The image below is the one the running ECS task definition uses. If this host needs a registry login, use the login block at lines 38–47 of `scripts/deploy-local.sh`.

   ```bash
   cd /opt/express-next-tasks
   frontend_image=000000000000.dkr.ecr.us-east-1.localhost:4566/tasks-dev-frontend:latest
   docker build --target floci -t "$frontend_image" frontend &&
     docker push "$frontend_image" &&
     region=us-east-1 faws ecs update-service --cluster tasks-dev-ecs-cluster \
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
