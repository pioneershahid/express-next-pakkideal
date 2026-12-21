# Summary: Express Fargate service, backend network access, and runtime configuration.

# AWS Console steps
# 1. In EC2 > Security Groups, create the backend task group in the stack VPC.
#    Allow the backend TCP port from the ALB group, and also from the frontend
#    task group when private discovery is enabled. Allow all outbound IPv4.
# 2. After private routing, IAM, the backend image and HTTPS rules are ready,
#    follow modules/ecs-service/main.tf with the backend values below. Use
#    the backend target group and task role, all private subnets, and the
#    backend task group. Select the Cloud Map service when configured.
# 3. Copy the environment map into the container settings, using actual table
#    and Cognito IDs and the frontend HTTPS origin. Add configured Secrets
#    Manager references with the corresponding variable names. Emulator
#    overrides apply only when floci_backend is set.

## Backend (Express API) : private subnets ##

# Control access to private Express tasks.
resource "aws_security_group" "ecs-task-security-group" {
  name        = "${var.project}-${var.environment}-ecs-task-${var.backend_server_name}-sg"
  description = "Backend ECS tasks: ingress only from the ALB"
  vpc_id      = aws_vpc.main.id

  # Allow the ALB to reach the Express container port.
  ingress {
    description     = "Backend port from ALB"
    protocol        = "tcp"
    from_port       = var.backend_port
    to_port         = var.backend_port
    security_groups = [aws_security_group.alb.id]
  }

  # Add a frontend ingress rule when Cloud Map is enabled.
  dynamic "ingress" {
    for_each = var.backend_discovery_namespace == null ? [] : [1]

    # Allow frontend tasks to connect directly to the Express port.
    content {
      description     = "Backend port from frontend tasks"
      protocol        = "tcp"
      from_port       = var.backend_port
      to_port         = var.backend_port
      security_groups = [aws_security_group.frontend-task-security-group.id]
    }
  }

  # Allow outbound connections for AWS APIs and other dependencies.
  egress {
    protocol    = "-1"
    from_port   = 0
    to_port     = 0
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project}-${var.environment}-ecs-task-${var.backend_server_name}-sg"
  }
}

# Deploy Express with DynamoDB, Cognito, logs, and optional Cloud Map registration.
module "backend" {
  source = "./modules/ecs-service"

  name         = "${var.project}-${var.environment}-${var.backend_server_name}"
  cluster_arn  = aws_ecs_cluster.ecs-cluster.arn
  cluster_name = aws_ecs_cluster.ecs-cluster.name

  image              = "${aws_ecr_repository.backend.repository_url}:${var.image_tag}"
  container_port     = var.backend_port
  cpu                = var.backend_cpu
  memory             = var.backend_memory
  min_count          = var.backend_min_count
  max_count          = var.backend_max_count
  cpu_target_percent = var.cpu_target_percent

  subnet_ids         = aws_subnet.private[*].id
  security_group_ids = [aws_security_group.ecs-task-security-group.id]
  target_group_arn   = aws_lb_target_group.backend.arn
  registry_arn       = one(aws_service_discovery_service.backend[*].arn)

  execution_role_arn = aws_iam_role.ecs-task-execution-role.arn
  task_role_arn      = aws_iam_role.backend-task-role.arn

  region             = var.region
  log_retention_days = var.log_retention_days

  environment = merge({
    ENVIRONMENT          = var.environment
    PORT                 = tostring(var.backend_port)
    AWS_REGION           = var.region
    CORS_ORIGIN          = "https://${var.app_domain}"
    TASKS_TABLE          = aws_dynamodb_table.tasks.name
    PRODUCTS_TABLE       = aws_dynamodb_table.products.name
    BLOGS_TABLE          = aws_dynamodb_table.blogs.name
    ORDERS_TABLE         = aws_dynamodb_table.orders.name
    CHAT_TABLE           = aws_dynamodb_table.chat.name
    MARKETPLACE_TABLE    = aws_dynamodb_table.marketplace.name
    UPLOADS_BUCKET       = aws_s3_bucket.uploads.bucket
    COGNITO_USER_POOL_ID = aws_cognito_user_pool.main.id
    COGNITO_CLIENT_ID    = aws_cognito_user_pool_client.web.id
    COGNITO_REGION       = var.region
    }, var.floci_backend == null ? {} : {
    AWS_ENDPOINT   = var.floci_backend.endpoint
    COGNITO_ISSUER = "${trimsuffix(var.floci_backend.issuer_base_url, "/")}/${aws_cognito_user_pool.main.id}"
  })

  secrets = local.backend_secrets

  # Listener rule aur NAT route ready hone ke baad hi service banni chahiye
  # (warna task ECR se image pull nahi kar pata)
  depends_on = [
    aws_lb_listener_rule.backend,
    aws_lb_listener_rule.api_host,
    aws_route_table_association.private,
    aws_nat_gateway.main,
  ]
}
