# Summary: Shared ECS cluster for the frontend and backend Fargate services.

# Create the cluster that hosts both services.
resource "aws_ecs_cluster" "ecs-cluster" {
  name = "${var.project}-${var.environment}-ecs-cluster"

  # Enable Container Insights for cluster observability.
  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}
