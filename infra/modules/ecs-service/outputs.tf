# Summary: ECS service, task definition, and logging outputs for callers.

# Expose the service name for deployments and diagnostics.
output "service_name" {
  value = aws_ecs_service.this.name
}

# Expose the ARN of the task definition revision.
output "task_definition_arn" {
  value = aws_ecs_task_definition.this.arn
}

# Expose the CloudWatch log group name for log inspection.
output "log_group_name" {
  value = aws_cloudwatch_log_group.this.name
}
