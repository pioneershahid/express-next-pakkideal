# Deployment design decisions

[README deployment steps](README.md#aws-terraform-deployment) chalane ke liye hain. Yahan current design, alternatives aur unko choose karne ki conditions hain.

## Current design

Next.js aur Express ek ECS Fargate cluster mein alag services hain. Dono ke tasks private subnets mein chalte hain. Public ALB port 443 par ACM certificate ke saath HTTPS serve karta hai. Route 53 app aur API hostnames ko isi ALB par point karta hai.

```text
Browser
  -> https://tasks.example.com/api/tasks
  -> ALB app route
  -> Next.js :4306
  -> BACKEND_URL
       Terraform default: https://api.example.com -> ALB API route
       Floci tfvars:      http://backend.tasks.internal:3000 -> Cloud Map DNS
  -> Express :3000
  -> DynamoDB
```

Browser same-origin Next.js routes use karta hai. Next.js Cognito ID token ko HttpOnly cookie se read karke Express ko bearer token bhejta hai. Express token verify karta hai aur user ke tasks par kaam karta hai. Current ALB design mein API ingress public hai aur ECS task IPs private hain. API host rule ke ilawa ALB raw `/health`, `/tasks` aur `/tasks/*` ko bhi Express tak forward karta hai. Cloud Map enable karne se Next.js ka internal route badalta hai. Public API alias aur backend forwarding rules Terraform mein rehte hain.

## Architecture alternatives

| Option | Kab choose karein | Trade-off |
| --- | --- | --- |
| **Current public ALB with two hostnames** | App aur API ko alag hostnames chahiye aur ek ALB se terminate karna hai. | Default Next.js request API hostname aur ALB se guzarti hai. API ingress public hai. |
| **Public ALB for Next.js, private Express** | Browser hi main client ho aur backend ko Next.js ke through expose karna ho. | Private discovery chahiye. Public API ingress band karne ke liye API alias aur backend host aur path rules hataein aur backend ingress ko private traffic tak limit karein. |
| **One public hostname with path routing** | Ek host par frontend aur direct API consumers dono support karne hon. | Direct API ke liye reserved prefix tay karein. ALB rule aur Express paths ya URL rewrite align karein. Next.js ke existing `/api/*` routes ka path preserve karein. |
| **API Gateway and private ECS integration** | Mobile apps, partners ya external clients ko separately managed API endpoint dena ho. | Gateway, VPC Link aur auth configuration ka extra kharcha aur operational work hai. |
| **EC2 for one service, ECS for the other** | Host-level agents ya direct host control chahiye. | EC2 patching, capacity aur service discovery alag se manage karni hogi. Stable private DNS ya internal load balancer use karein. |

## Private service discovery

- **Cloud Map private DNS** repo mein implemented option hai. ECS backend task IPs register karta hai aur frontend `backend.tasks.internal` resolve karta hai. Floci tfvars isi route ko select karti hain. AWS par bhi `backend_discovery_namespace = "tasks.internal"` se enable kar sakte hain. Frontend task ke network se DNS aur HTTP reachability verify karein. [Floci Cloud Map DNS](https://floci.io/floci/services/cloudmap/#dns-resolution)
- **ECS Service Connect** AWS par managed proxy aur short alias ka option hai. Dono ECS services ek namespace join karti hain. Backend ke named port mapping, misaal `backend-http`, ko Service Connect service mein reference karein. Frontend client ka `BACKEND_URL` alias par set karein, jaise `http://backend:3000`. Security group ko frontend se backend port allow karna hoga. Is repo ko Service Connect configuration add karni hogi. Floci ke actual data path ke liye Cloud Map DNS use karein. [AWS Service Connect configuration](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/create-service-connect.html) · [Floci ECS](https://floci.io/floci/services/ecs/)

## API Gateway kab use karein?

Is project mein APIs already hain. Browser Next.js ke `/api/*` routes call karta hai aur Express `/tasks` aur `/health` serve karta hai. ALB HTTPS aur target routing sambhalta hai. Current browser flow ke liye API Gateway ki zaroorat nahi.

Agar mobile app ya partners ko apna managed API endpoint dena ho, HTTP API ko Cognito JWT authorizer aur VPC Link ke zariye internal ALB ke saath use kar sakte hain. API keys, usage plans aur per-client throttling chahiye to REST API evaluate karein. API keys usage track karne ke liye hain. Authorization ke liye suitable authorizer use karein. [HTTP API private integration](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-private-integration.html) · [JWT authorizer](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-jwt-authorizer.html) · [HTTP API vs REST API](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-vs-rest.html)

Gateway add karte waqt decide karein ke kaun se clients gateway call karenge aur Express identity kaise verify karega. Existing Next.js proxy Cognito ID token forward karta hai. Agar gateway routes scopes require karein, client aur backend auth contract review karein, kyun ke scopes aam tor par access token mein hote hain.
