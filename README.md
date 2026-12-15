# Express + Next.js Tasks App

Yeh app tasks banane, dekhne, edit karne aur delete karne ke liye hai. Next.js browser aur API ke beech ka kaam sambhalta hai, Express business logic chalata hai, Cognito sign-in verify karta hai aur DynamoDB tasks store karta hai.

- [Local development aur debugging](#local-development)
- [Sign-in aur task request ka flow](#request-flow)
- [Tests](#tests)
- [AWS par Terraform deployment](#aws-terraform-deployment)
- [Private backend routing: Cloud Map aur Service Connect](#private-backend-routing)
- [Manual ECS architecture aur commands](#manual-ecs-reference)
- [Next.js aur Express seekhne ka agla plan](#learning-plan)

<a id="local-development"></a>

## Local development aur debugging

| Tareeqa | Frontend | Express | Frontend ka `BACKEND_URL` |
| --- | --- | --- | --- |
| VS Code ka **Full stack (F5)** | `http://localhost:4306` | `http://localhost:3000` | `http://localhost:3000` |
| Docker Compose | `http://localhost:4306` | `http://localhost:3000` host se | `http://backend:3000` Compose network ke andar |
| Floci ECS | `https://tasks.example.com` | `https://api.example.com` public entry | `http://backend.tasks.internal:3000` Cloud Map par |

### Floci ki settings

1. `backend/.env` aur `frontend/.env.local` ke liye dono folders ki `.env.example` files dekhein. Dono apps mein ek hi Floci endpoint (`AWS_ENDPOINT`), AWS region, Cognito user pool ID aur Cognito client ID use karein. Backend mein `TASKS_TABLE` ko Floci ki table ke naam par set karein.
2. `AWS_ENDPOINT` us address par set karein jo app jis machine ya container mein chal rahi hai wahan se reachable ho. LAN host par Floci ki misaal `http://192.168.1.33:4566` hai. Local Cognito aur DynamoDB resources Floci ke AWS-compatible CLI se banayein ya existing local state use karein. `infra/` default mein AWS ke liye hai. Existing Floci stack deploy karne ke liye [Floci wale endpoint aur state steps](#private-backend-routing) use karein.
3. Agar Floci Docker mein chal raha ho, `FLOCI_BASE_URL` mein wahi reachable URL advertise karein. Cognito issuer isi URL se banta hai.

```yaml
environment:
  FLOCI_BASE_URL: "http://192.168.1.33:4566"
```

Is project ke documented local pool ka issuer `http://192.168.1.33:4566/us-east-1_10b851560` hai. Agar pool dobara bana hai to apna naya pool ID use karein. Floci kya advertise kar raha hai, PowerShell se dekhein.

```powershell
(Invoke-RestMethod "http://192.168.1.33:4566/us-east-1_10b851560/.well-known/openid-configuration").issuer
```

### App chalana

**VS Code.** Project root open karein. Dono app folders mein dependencies install karne ke liye `npm ci` chalayein. Run and Debug mein **Full stack (F5)** select karke F5 dabayein. Next.js ka output integrated terminal mein aur Express ka output Debug Console mein aata hai. `.vscode/launch.json` mein explicitly set env values bhi check karein agar aap ne host ya pool change kiya ho.

**Docker Compose.** Project root se chalayein taake build paths `frontend/` aur `backend/` ko point karein.

```text
docker compose --project-directory . -f scripts/docker-compose.yaml up --build
```

Debug karte waqt yeh breakpoints request ke raste mein aate hain.

| Sawal | File |
| --- | --- |
| Sign-in kahan handle hota hai? | [frontend/app/api/auth/signin/route.ts](frontend/app/api/auth/signin/route.ts) |
| Browser ka task request kahan aata hai? | [frontend/app/api/tasks/route.ts](frontend/app/api/tasks/route.ts) |
| Next.js Express ko kaise call karta hai? | [frontend/lib/backend.ts](frontend/lib/backend.ts) |
| Express token kahan verify karta hai? | [backend/src/middleware/auth.ts](backend/src/middleware/auth.ts) |
| Task list aur create logic kahan hai? | [backend/src/routes/taskRoutes.ts](backend/src/routes/taskRoutes.ts) |

### Floci HTTPS par 502 aaye to

DevTools mein **Network > Response** dekhein. `No listener for host` par local ALB listeners, host rules aur regions compare karein. `Backend unreachable` par frontend ECS container ke andar `BACKEND_URL` par Node fetch test karein aur `error.cause.code` dekhein. Is project mein `SELF_SIGNED_CERT_IN_CHAIN` Floci CA ke trust ki wajah se reproduce hua tha. Local frontend image mein Floci ka public root certificate add kar ke `NODE_EXTRA_CA_CERTS` set karna is ka fix hai. Host ke browser ya curl mein certificate trust hone se container ke Node process ka trust store change nahi hota.

<a id="request-flow"></a>

## Sign-in aur task request ka flow

1. Browser credentials Next.js ke `POST /api/auth/signin` par bhejta hai.
2. Next.js Cognito se sign-in karta hai aur ID token `tasks_id_token` naam ki `HttpOnly` cookie mein set karta hai. Browser cookie bhejta hai aur client-side JavaScript usay read nahi kar sakti.
3. Browser Next.js ke `GET /api/tasks` ya `POST /api/tasks` ko call karta hai. Kisi ek task ke liye `/api/tasks/[id]` ka route use hota hai.
4. `frontend/lib/backend.ts` cookie se token parhta hai aur Express ko HTTP `Authorization: Bearer ...` header ke saath call karta hai.
5. Express Cognito JWKS se JWT ki signature, issuer aur audience verify karta hai. Phir route user ke tasks par kaam karta hai aur DynamoDB se read ya write karta hai.

Debugging ke liye local/test user use karein. Password ya JWT logs aur messages mein share na karein.

### Floci ka example login

Demo email, password reset aur user lookup ki local copy `FLOCI-DEMO.local.md` mein hai. Apne Floci demo user se sign in karein. Cognito pool email se sign-in karta hai aur user list mein Username UUID ho sakta hai.

<a id="tests"></a>

## Tests

`backend/` aur `frontend/` dono mein alag se `npm test` chalayein. Backend mein [app.test.ts](backend/src/app.test.ts) aur frontend mein [AuthForm.test.tsx](frontend/components/AuthForm.test.tsx) se shuru karein. Protected routes test karne ke liye signed test JWT aur JWKS fixture use kar sakte hain. Floci ya dedicated AWS test pool ke integration checks regular unit tests se alag rakhein.

<a id="aws-terraform-deployment"></a>

## AWS par Terraform deployment

Yeh [infra/](infra/) ke current code ka deployment hai. Browser app hostname use karta hai. Default setting mein Next.js public API hostname se Express ko call karta hai. Private backend hostname enable karne ke liye neeche Cloud Map ke steps dekhein.

- Public ALB kam az kam do public subnets mein hota hai. Port `443` app aur API hostname ke ACM certificate se HTTPS serve karta hai. Port `80` HTTPS par redirect karta hai.
- Next.js aur Express ECS Fargate services private subnets mein hoti hain. Service ports ka inbound access ALB security group se aata hai. Cloud Map enable ho to backend port par frontend task security group se bhi traffic allow hota hai.
- Public Route 53 hosted zone mein app aur API ke A-alias records isi ALB ko point karte hain.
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

`BACKEND_URL` Next.js server ke runtime ka address hai. VS Code mein dono processes ek machine par hon to `http://localhost:3000` kaam karta hai. Docker Compose mein `http://backend:3000` Compose service name hai. ECS mein frontend aur backend alag tasks hain, is liye private service name use karein.

### Option 1. Cloud Map private DNS

Floci stack ke liye yeh option configure hai. `tasks.internal` private DNS namespace hai. Us mein `backend` service A records deti hai. ECS backend task start hone par IP register karta hai aur task stop hone par registration remove karta hai. `CreateHttpNamespace` se AWS API-based discovery milti hai. Hostname resolution ke liye `CreatePrivateDnsNamespace` use hota hai. [Floci Cloud Map](https://floci.io/floci/services/cloudmap/#dns-resolution)

Terraform ki wiring [service_discovery.tf](infra/service_discovery.tf), [ecs_backend.tf](infra/ecs_backend.tf) aur [ecs_frontend.tf](infra/ecs_frontend.tf) mein hai. Backend module mein `service_registries` registry ARN leta hai. Frontend ko `http://backend.tasks.internal:3000` milta hai. Browser HTTPS par app ALB use karta hai. Public API alias alag clients ke liye available hai.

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

### Option 2. ECS Service Connect

AWS par managed ECS proxy aur short client alias ke liye yeh alternative hai. Floci Service Connect configuration store karta hai, lekin client aliases ko route nahi karta. Floci ke actual data path ke liye upar wala Cloud Map option use karein. [Floci ECS Service Connect behavior](https://floci.io/floci/services/ecs/) [AWS Service Connect configuration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-service-connect.html)

1. AWS mein `aws_service_discovery_http_namespace` resource se ek namespace banayein, misaal `tasks-connect`. Dono ECS services isi namespace mein join karein.
2. [ECS module task definition](infra/modules/ecs-service/main.tf) mein backend container ke port mapping ko `name = "backend-http"`, `containerPort = 3000`, `protocol = "tcp"` dein. Mapping ka name aur Service Connect ka `port_name` ek jaisa rakhein.
3. ECS module mein optional `service_connect_configuration` input aur block add karein. Backend ke liye neeche ka block use karein. Frontend ke client block mein sirf `enabled` aur `namespace` rakhein. Backend port `3000` par frontend task security group se ingress allow karein. Cloud Map wali explicit ECS registry configuration use karne ki zaroorat nahi.

```hcl
service_connect_configuration {
  enabled   = true
  namespace = aws_service_discovery_http_namespace.tasks.arn

  service {
    port_name      = "backend-http"
    discovery_name = "backend"

    client_alias {
      dns_name = "backend"
      port     = 3000
    }
  }
}
```

4. Pehle backend aur namespace deploy karein. Phir frontend service ko client ke taur par roll out karein aur us ka `BACKEND_URL` `http://backend:3000` set karein. Fresh frontend task ke andar se `GET /health` par `200` aur unauthenticated `GET /tasks` par `401` verify karein. Browser ka HTTPS public ALB par rehta hai.


<a id="manual-ecs-reference"></a>

## Manual ECS architecture aur commands

`DEPLOY.md` mein ek purana alternative design tha. Us ke options aur command examples yahan reference ke liye hain. Current Terraform setup ke liye [AWS deployment](#aws-terraform-deployment) follow karein. Neeche ke commands illustrative hain. In mein region, account, port, subnet aur resource placeholders ko actual values se replace karna hota hai. Purana example frontend ke liye `3000` use karta hai. Is project ke current frontend ka port `4306` hai. `ecs/*.json` examples current checkout mein maujood nahi hain.

| Option | Design | Kab kaam aata hai |
| --- | --- | --- |
| A | Dono services ECS Fargate par ek cluster mein. Public ALB frontend ko serve karta hai. Private backend ka address Service Connect se `http://backend:3000` hota hai. | Purane guide ka recommended design. Backend public IP/DNS ke baghair chalta hai aur same-origin frontend proxy ki wajah se browser ko alag CORS setup nahi chahiye. |
| B | Dono ECS services ek public ALB par. `/` frontend ko aur `/backend/*` backend ko route hota hai. | Jab mobile app, third party ya browser ko backend seedha call karna ho. |
| C | Backend ECS, API Gateway aur VPC Link ke through internal ALB. | Managed API edge chahiye to HTTP API par Cognito JWT authorizer use kar sakte hain. API keys, usage plans aur per-client throttling ke liye REST API dekhein. |
| D | Ek service EC2 par, doosri ECS par. | Jab EC2 par GPU ya host-level agent jaisi zaroorat ho. Do ops models aur EC2 patching sambhalni padti hai. |

[API Gateway mein REST API aur HTTP API ka farq](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

Option A mein Next.js ka server `/api/*` se backend ko call karta hai. Public backend address ki zaroorat nahi hoti. Backend ko bheja jane wala authorization header server par banta hai. Option C mein `BACKEND_URL` API Gateway URL par set hoga aur purane `API_TOKEN` design ke bajaye authorizer use hoga. VPC Link ka target internal ALB hoga.

```
Route53 (app.example.com)
   |
Public ALB :443 (ACM cert)
   |
ECS service: frontend (Next.js :3000)   -- public subnets ya private + NAT
   |  http://backend:3000  (Service Connect)
ECS service: backend (Express :3000)    -- private subnets, no public IP
```

### 1. ECR repos banayein aur images push karein

```bash
REGION=<REGION>; ACCOUNT=<ACCOUNT_ID>
ECR=$ACCOUNT.dkr.ecr.$REGION.amazonaws.com

aws ecr create-repository --repository-name tasks-backend  --region $REGION
aws ecr create-repository --repository-name tasks-frontend --region $REGION

aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ECR

docker build -t $ECR/tasks-backend:latest  ./backend  && docker push $ECR/tasks-backend:latest
docker build -t $ECR/tasks-frontend:latest ./frontend && docker push $ECR/tasks-frontend:latest
```

### 2. Purane API token design ka secret banayein

Yeh step purane shared-token design ka hissa tha. `ecsTaskExecutionRole` ko secret ke liye `secretsmanager:GetSecretValue` permission chahiye. Current app Cognito JWT use karti hai.

```bash
aws secretsmanager create-secret --name tasks/api-token \
  --secret-string "$(openssl rand -hex 24)" --region $REGION
```

### 3. Cluster aur Service Connect namespace banayein

```bash
aws servicediscovery create-http-namespace --name tasks.local --region $REGION
aws ecs create-cluster --cluster-name tasks \
  --service-connect-defaults namespace=tasks.local --region $REGION
```

### 4. Security groups set karein

- `alb-sg` par internet se ports `80` aur `443` allow karein.
- `frontend-sg` par `alb-sg` se frontend port allow karein.
- `backend-sg` par sirf `frontend-sg` se backend port allow karein.

### 5. Task definitions register karein

Purane examples mein `ecs/*.json` ke andar `<ACCOUNT_ID>` aur `<REGION>` replace karne the. Manual setup ke liye pehle matching task definitions tayyar karni hongi.

```bash
aws ecs register-task-definition --cli-input-json file://ecs/backend-task.json  --region $REGION
aws ecs register-task-definition --cli-input-json file://ecs/frontend-task.json --region $REGION
```

### 6. Frontend ka ALB, target group aur listeners banayein

Pehle ACM certificate request aur validate karein. Target group health check ke liye `/api/health` use karta hai.

```bash
aws elbv2 create-target-group --name tasks-frontend-tg --protocol HTTP --port 3000 \
  --vpc-id <VPC_ID> --target-type ip --health-check-path /api/health

aws elbv2 create-load-balancer --name tasks-alb --subnets <PUBLIC_SUBNETS> --security-groups <alb-sg-id>

# HTTPS listener (ACM certificate pehle request/validate karein)
aws elbv2 create-listener --load-balancer-arn <ALB_ARN> --protocol HTTPS --port 443 \
  --certificates CertificateArn=<ACM_ARN> \
  --default-actions Type=forward,TargetGroupArn=<FRONTEND_TG_ARN>

# HTTP -> HTTPS redirect
aws elbv2 create-listener --load-balancer-arn <ALB_ARN> --protocol HTTP --port 80 \
  --default-actions 'Type=redirect,RedirectConfig={Protocol=HTTPS,Port=443,StatusCode=HTTP_301}'
```

### 7. ECS services banayein

Backend private subnets mein Service Connect server hai. Frontend ALB ke peeche Service Connect client hai. Private subnets ko ECR, CloudWatch aur Secrets Manager tak pohanchne ke liye NAT gateway ya VPC endpoints chahiye. Commands mein `<PRIVATE_SUBNETS>` aur ALB ke liye `<PUBLIC_SUBNETS>` apne subnet IDs se replace karein.

```bash
aws ecs create-service --cluster tasks --service-name backend \
  --task-definition tasks-backend --desired-count 2 --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[<PRIVATE_SUBNETS>],securityGroups=[<backend-sg-id>],assignPublicIp=DISABLED}" \
  --service-connect-configuration '{
    "enabled": true,
    "namespace": "tasks.local",
    "services": [{
      "portName": "backend-http",
      "discoveryName": "backend",
      "clientAliases": [{ "port": 3000, "dnsName": "backend" }]
    }]
  }'
```

```bash
aws ecs create-service --cluster tasks --service-name frontend \
  --task-definition tasks-frontend --desired-count 2 --launch-type FARGATE \
  --network-configuration "awsvpcConfiguration={subnets=[<PRIVATE_SUBNETS>],securityGroups=[<frontend-sg-id>],assignPublicIp=DISABLED}" \
  --load-balancers targetGroupArn=<FRONTEND_TG_ARN>,containerName=frontend,containerPort=3000 \
  --service-connect-configuration '{ "enabled": true, "namespace": "tasks.local" }'
```

### 8. Route 53 alias add karein

```bash
aws route53 change-resource-record-sets --hosted-zone-id <ZONE_ID> --change-batch '{
  "Changes": [{
    "Action": "UPSERT",
    "ResourceRecordSet": {
      "Name": "app.example.com",
      "Type": "A",
      "AliasTarget": {
        "HostedZoneId": "<ALB_CANONICAL_ZONE_ID>",
        "DNSName": "<ALB_DNS_NAME>",
        "EvaluateTargetHealth": true
      }
    }
  }]
}'
```

### 9. Naya version deploy karein

```bash
docker build -t $ECR/tasks-backend:latest ./backend && docker push $ECR/tasks-backend:latest
aws ecs update-service --cluster tasks --service backend --force-new-deployment
```

Production mein `latest` ke bajaye Git SHA tag aur nayi task definition revision use karein. In-memory data har task restart par reset hota hai aur do tasks ke darmiyan share nahi hota. Durable storage ke liye DynamoDB ya RDS/Postgres use karein. Is project mein DynamoDB aur Cognito JWT pehle se hain. CPU target tracking ke liye AWS Application Auto Scaling aur ECS logs ke liye CloudWatch ke `/ecs/tasks-*` groups dekhein.

<a id="learning-plan"></a>

## Next.js aur Express seekhne ka agla plan

Har exercise mein pehle expected result likhenge, phir ek ya do files mein chhoti change karenge aur browser, curl ya test se usay verify karenge. Search aur status filtering, CRUD, Cognito aur DynamoDB already maujood hain. Pehle un ka flow samajhna hai, phir naya feature add karna hai.

| Qadam | Kya seekhna hai | Kahan se shuru karein | Chhoti exercise |
| --- | --- | --- | --- |
| 1 | Next.js page, server component aur client state | [page.tsx](frontend/app/page.tsx), [TaskBoard.tsx](frontend/components/TaskBoard.tsx) | Empty list aur search se zero results ke liye alag message dikhayein. |
| 2 | Route handlers, Express routing aur HTTP status | [Next.js tasks route](frontend/app/api/tasks/route.ts), [backend.ts](frontend/lib/backend.ts), [app.ts](backend/src/app.ts), [taskRoutes.ts](backend/src/routes/taskRoutes.ts) | GET aur POST ko Next.js se Express tak breakpoint ke saath trace karein. `201`, `400` aur `401` responses samjhein. |
| 3 | Validation aur backend tests | [validate.ts](backend/src/middleware/validate.ts), [taskRoutes.ts](backend/src/routes/taskRoutes.ts), [app.test.ts](backend/src/app.test.ts) | Whitespace-only task name ke liye pehle test likhein. Phir dekhein current validation kya karti hai aur zaroorat par chhoti change karein. |
| 4 | TypeScript model aur DynamoDB se poora feature | [Backend Task model](backend/src/models/task.ts), [tasks.ts](backend/src/data/tasks.ts), [frontend types](frontend/lib/types.ts), [TaskBoard.tsx](frontend/components/TaskBoard.tsx) | Optional due date add karne ki planning karein. Purane tasks load hon aur nayi date create, edit aur reload ke baad dikhe. |
| 5 | Sign-in, cookies aur user isolation | [Sign-in route](frontend/app/api/auth/signin/route.ts), [auth.ts](backend/src/middleware/auth.ts), [tasks.ts](backend/src/data/tasks.ts) | Do test users se verify karein ke har user ko apne tasks milte hain. |
| 6 | Integration test aur deploy | [AWS deployment](#aws-terraform-deployment), [local deploy script](scripts/deploy-local.sh) | Local checks ke baad app ko Floci mein run karein aur ek feature browser se verify karein. |

Agli baat-cheet mein is prompt se shuru karein. ?Mujhe `frontend/app/page.tsx` aur `frontend/components/TaskBoard.tsx` ka flow samjhao. Phir empty-state exercise ka acceptance check, file aur function batao. Pehle clue do, taake implementation main khud karun.?
