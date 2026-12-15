output "frontend_url" {
  description = "Public HTTPS URL for the Next.js app"
  value       = "https://${var.app_domain}"
}

output "backend_url" {
  description = "Public HTTPS URL for the Express API"
  value       = "https://${var.api_domain}"
}

output "aws_region" {
  description = "AWS region used by the deployment"
  value       = var.region
}

output "route53_zone_name_servers" {
  description = "Name servers of the existing public hosted zone"
  value       = data.aws_route53_zone.main.name_servers
}

output "route53_zone_id" {
  description = "ID of the public hosted zone containing the app and API aliases"
  value       = data.aws_route53_zone.main.zone_id
}

output "alb_dns_name" {
  description = "Raw ALB hostname (Route53 alias ka target)"
  value       = aws_lb.main.dns_name
}

output "nat_public_ips" {
  description = "Backend ki outbound IPs; third-party allowlist (payment, Firebase rules) mein ye dein"
  value       = aws_eip.nat[*].public_ip
}

output "ecr_backend_url" {
  value = aws_ecr_repository.backend.repository_url
}

output "ecr_frontend_url" {
  value = aws_ecr_repository.frontend.repository_url
}

output "ecs_cluster_name" {
  value = aws_ecs_cluster.ecs-cluster.name
}

output "backend_service_name" {
  value = module.backend.service_name
}

output "frontend_service_name" {
  value = module.frontend.service_name
}

output "tasks_table_name" {
  value = aws_dynamodb_table.tasks.name
}

output "cognito_user_pool_id" {
  value = aws_cognito_user_pool.main.id
}

output "cognito_client_id" {
  value = aws_cognito_user_pool_client.web.id
}
