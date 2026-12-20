# Summary: Deployment URLs and resource identifiers for publishing, verification, and local configuration.

# AWS Console reference
# Look up public hostnames and zone details in Route 53, the ALB hostname in
# EC2 > Load Balancers, NAT public IPs in VPC > Elastic IPs, repository URIs
# in ECR, and cluster/service names in ECS. The table name is in DynamoDB.
# The Cognito pool ID is under the pool overview and the client ID is under
# Applications > App clients. For the Terraform-managed stack, these values
# are available through terraform output.

# Print the public Next.js URL.
output "frontend_url" {
  description = "Public HTTPS URL for the Next.js app"
  value       = "https://${var.app_domain}"
}

# Print the public Express URL used for external checks.
output "backend_url" {
  description = "Public HTTPS URL for the Express API"
  value       = "https://${var.api_domain}"
}

# Expose the deployment region for CLI commands.
output "aws_region" {
  description = "AWS region used by the deployment"
  value       = var.region
}

# Print DNS servers for registrar delegation checks.
output "route53_zone_name_servers" {
  description = "Name servers of the existing public hosted zone"
  value       = data.aws_route53_zone.main.name_servers
}

# Expose the hosted zone ID for DNS inspection.
output "route53_zone_id" {
  description = "ID of the public hosted zone containing the app and API aliases"
  value       = data.aws_route53_zone.main.zone_id
}

# Expose the ALB hostname for DNS and routing checks.
output "alb_dns_name" {
  description = "Raw ALB hostname (Route53 alias ka target)"
  value       = aws_lb.main.dns_name
}

# List NAT IPs for outbound allowlists.
output "nat_public_ips" {
  description = "Backend ki outbound IPs; third-party allowlist (payment, Firebase rules) mein ye dein"
  value       = aws_eip.nat[*].public_ip
}

# Print the ECR URI used to publish backend images.
output "ecr_backend_url" {
  value = aws_ecr_repository.backend.repository_url
}

# Print the ECR URI used to publish frontend images.
output "ecr_frontend_url" {
  value = aws_ecr_repository.frontend.repository_url
}

# Expose the ECS cluster name for CLI operations.
output "ecs_cluster_name" {
  value = aws_ecs_cluster.ecs-cluster.name
}

# Expose the backend service name for deployment and diagnostics.
output "backend_service_name" {
  value = module.backend.service_name
}

# Expose the frontend service name for deployment and diagnostics.
output "frontend_service_name" {
  value = module.frontend.service_name
}

# Expose the tasks table name for app configuration and diagnostics.
output "tasks_table_name" {
  value = aws_dynamodb_table.tasks.name
}

# Expose the Cognito pool ID for local app configuration.
output "cognito_user_pool_id" {
  value = aws_cognito_user_pool.main.id
}

# Expose the Cognito app client ID for local app configuration.
output "cognito_client_id" {
  value = aws_cognito_user_pool_client.web.id
}

output "uploads_bucket" {
  description = "Private application uploads bucket"
  value       = aws_s3_bucket.uploads.bucket
}
