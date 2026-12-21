# Terraform deployment

[Project README](../README.md) | [Architecture overview](../README.md#technology-and-architecture) | [Troubleshooting](troubleshooting.md)

<a id="aws-terraform-deployment"></a>

## AWS par Terraform deployment

AWS ke liye normal AWS credentials use karein aur Floci endpoint variables unset rakhein. Browser app hostname use karta hai. Default setting mein Next.js public API hostname se Express ko call karta hai. Private routing ke liye [Cloud Map configuration](#private-backend-routing) dekhein.

- Public ALB kam az kam do public subnets mein hota hai. Port `443` app aur API hostname ke ACM certificate se HTTPS serve karta hai. Port `80` HTTPS par redirect karta hai.
- Next.js aur Express ECS Fargate services private subnets mein hoti hain. Service ports ka inbound access ALB security group se aata hai. Cloud Map enable ho to backend port par frontend task security group se bhi traffic allow hota hai.
- Public Route 53 hosted zone mein app aur API ke A-alias records isi ALB ko point karte hain. HTTPS listener API hostname aur raw `/health`, `/api/v1` aur `/api/v1/*` paths Express ko forward karta hai. Website ka `/tasks` page aur `/api/*` Next.js par jate hain; `/api/v1/*` Express ke liye reserved hai.
- Cognito user pool aur app client, DynamoDB application tables, private S3 uploads bucket, ECR repos, CloudWatch log groups, task aur execution IAM roles, NAT, aur S3 aur DynamoDB gateway endpoints stack ka hissa hain.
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

Terraform ECR repos aur ECS services banata hai. Pehli apply ke baad `infra/` se images push karein aur ECS deploy force karein. Yeh commands default `image_tag = "latest"` ke liye hain.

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

<a id="private-backend-routing"></a>

## Private backend routing

`BACKEND_URL` Next.js server ko batata hai ke Express kahan milta hai. Isay runtime par configure karein. Browser Next.js ke same-origin `/api/*` routes use karta hai.

| Setup | Next.js ka `BACKEND_URL` |
| --- | --- |
| Next.js aur Express ek host par | `http://localhost:3000` |
| Dono containers ek Compose network par | `http://backend:3000`, agar Compose service ka naam `backend` ho |
| Default Terraform deployment | `https://<api_domain>`, public ALB ka API hostname |
| Cloud Map enabled | `http://backend.tasks.internal:3000`, agar namespace `tasks.internal` ho |

Cloud Map private DNS deta hai. Floci mein Next.js ka `BACKEND_URL` `http://backend.tasks-dev.internal:3000` ho, frontend-to-Express call private HTTP par hoti hai.

Floci ki `floci.tfvars` Cloud Map enable karti hai. Backend ECS tasks private DNS service mein register hote hain. Terraform us name ko frontend ke `BACKEND_URL` mein inject karta hai. Browser ka HTTPS aur public API alias ALB par rehte hain. AWS ke private routing alternatives aur selection ke liye [Architecture overview](../README.md#technology-and-architecture) dekhein.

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

Naye frontend container mein `BACKEND_URL` inspect karein aur usi container se `http://backend.tasks-dev.internal:3000/health` test karein. `200` aaye to phir browser se app health aur task proxy check karein. Bina login `GET /api/tasks` ka expected jawab `401` hai. Signed-in test user se task create karne par `201` aana chahiye. Backend replacement ke baad Cloud Map `list-instances --service-id <SERVICE_ID>` mein naye task ka ID aur IP confirm karein. Container IP ko env mein hardcode karne se agli replacement par route toot sakta hai.

**AWS par Cloud Map enable karna.** Normal AWS backend aur credentials use karein. Apni environment tfvars mein `backend_discovery_namespace = "tasks.internal"` add karein aur normal plan/apply follow karein. VPC mein DNS support aur hostnames enabled hone chahiye. Private backend HTTP ka faisla apni network aur encryption policy ke mutabiq karein.
