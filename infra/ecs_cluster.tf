# Summary: Shared ECS cluster for the frontend and backend Fargate services.

# AWS Console steps
# In Amazon ECS > Clusters > Create cluster, use the name below and keep
# Fargate infrastructure. Set Container Insights to the standard enabled
# option. This cluster is shared by the frontend and backend services.

# Create the cluster that hosts both services.
resource "aws_ecs_cluster" "ecs-cluster" {
  name = "${var.project}-${var.environment}-ecs-cluster"

  # Enable Container Insights for cluster observability.
  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}
