# Summary: Next.js Fargate service, frontend network access, and runtime configuration.

# AWS Console steps
# 1. In EC2 > Security Groups, create the frontend task group in the stack
#    VPC. Allow the frontend TCP port from the ALB group and allow all
#    outbound IPv4 traffic.
# 2. After private routing, IAM, the frontend image and HTTPS listener are
#    ready, follow modules/ecs-service/main.tf with the frontend values
#    below. Use the frontend target group and task role, all private subnets,
#    and the frontend task group.
# 3. Copy the environment map into the container settings with the actual
#    Cognito IDs. For BACKEND_URL use the public API HTTPS URL or the private
#    Cloud Map URL as calculated in service_discovery.tf.

## Frontend (Next.js storefront) : private subnets, sirf ALB se traffic ##

# Control access to private Next.js tasks.
resource "aws_security_group" "frontend-task-security-group" {
  name        = "${var.project}-${var.environment}-ecs-task-${var.frontend_server_name}-sg"
  description = "Frontend ECS tasks: ingress only from the ALB"
  vpc_id      = aws_vpc.main.id

  # Allow the ALB to reach the Next.js container port.
  ingress {
    description     = "Frontend port from ALB"
    protocol        = "tcp"
    from_port       = var.frontend_port
    to_port         = var.frontend_port
    security_groups = [aws_security_group.alb.id]
  }

  # Allow outbound access for Cognito and backend requests.
  egress {
    protocol    = "-1"
    from_port   = 0
    to_port     = 0
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project}-${var.environment}-ecs-task-${var.frontend_server_name}-sg"
  }
}

# Deploy Next.js with its image, target group, Cognito settings, and runtime backend URL.
module "frontend" {
  source = "./modules/ecs-service"

  name         = "${var.project}-${var.environment}-${var.frontend_server_name}"
  cluster_arn  = aws_ecs_cluster.ecs-cluster.arn
  cluster_name = aws_ecs_cluster.ecs-cluster.name

  image              = "${aws_ecr_repository.frontend.repository_url}:${var.image_tag}"
  container_port     = var.frontend_port
  cpu                = var.frontend_cpu
  memory             = var.frontend_memory
  min_count          = var.frontend_min_count
  max_count          = var.frontend_max_count
  cpu_target_percent = var.cpu_target_percent

  subnet_ids         = aws_subnet.private[*].id
  security_group_ids = [aws_security_group.frontend-task-security-group.id]
  target_group_arn   = aws_lb_target_group.frontend.arn

  execution_role_arn = aws_iam_role.ecs-task-execution-role.arn
  task_role_arn      = aws_iam_role.frontend-task-role.arn

  region             = var.region
  log_retention_days = var.log_retention_days

  environment = merge({
    NODE_ENV             = "production"
    PORT                 = tostring(var.frontend_port)
    BACKEND_URL          = local.backend_url
    APP_ORIGIN           = "https://${var.app_domain}"
    AWS_REGION           = var.region
    COGNITO_USER_POOL_ID = aws_cognito_user_pool.main.id
    COGNITO_CLIENT_ID    = aws_cognito_user_pool_client.web.id
    }, var.floci_backend == null ? {} : {
    AWS_ENDPOINT       = var.floci_backend.endpoint
    FILE_RELAY_ENABLED = "true"
    UPLOADS_BUCKET     = aws_s3_bucket.uploads.bucket
  })

  depends_on = [
    aws_lb_listener.http,
    aws_lb_listener.https,
    aws_route_table_association.private,
    aws_nat_gateway.main,
  ]
}
