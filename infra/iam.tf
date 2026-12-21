# Summary: ECS execution and task roles for image pulls, logs, secrets, DynamoDB, and ECS Exec.

# AWS Console steps
# 1. In IAM > Roles > Create role, create the execution, backend task and
#    frontend task roles using the names below. Each trusts
#    ecs-tasks.amazonaws.com to call sts:AssumeRole.
# 2. Attach AmazonECSTaskExecutionRolePolicy to the execution role. When
#    extra_backend_secrets is populated, add the inline policy below with
#    secretsmanager:GetSecretValue scoped to those secret ARNs.
# 3. On the backend task role, add an inline JSON policy with the DynamoDB
#    actions below scoped to the task table ARN and its index/* ARN pattern.
# 4. On both task roles, add the four ssmmessages actions below with resource
#    "*". In ECS, select the execution role and the appropriate task role
#    in their respective task definition fields.

# Build reusable task trust, secret references, table ARNs, and ECS Exec permissions.
locals {
  backend_secret_map  = var.extra_backend_secrets
  backend_secrets     = [for k, v in local.backend_secret_map : { name = k, valueFrom = v }]
  backend_secret_arns = values(local.backend_secret_map)

  dynamodb_table_arns = [
    aws_dynamodb_table.tasks.arn,
    aws_dynamodb_table.products.arn,
    aws_dynamodb_table.blogs.arn,
    aws_dynamodb_table.orders.arn,
    aws_dynamodb_table.chat.arn,
    aws_dynamodb_table.marketplace.arn,
  ]

  ecs_assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid       = "TrustTask"
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "ecs-tasks.amazonaws.com" }
    }]
  })

  # ECS Exec (enable_execute_command = true) ke liye zaroori
  ssm_exec_statement = {
    Effect = "Allow"
    Action = [
      "ssmmessages:CreateControlChannel",
      "ssmmessages:CreateDataChannel",
      "ssmmessages:OpenControlChannel",
      "ssmmessages:OpenDataChannel"
    ]
    Resource = "*"
  }
}

## Execution role: ECR pull, logs, secrets read (ECS agent use karta hai) ##

# Create the execution role used by ECS at task startup.
resource "aws_iam_role" "ecs-task-execution-role" {
  name               = "${var.project}-${var.environment}-ecs-task-execution-role"
  assume_role_policy = local.ecs_assume_role_policy
}

# Grant standard permissions for ECR image pulls and CloudWatch logging.
resource "aws_iam_role_policy_attachment" "ecs-task-execution-role-attachment" {
  role       = aws_iam_role.ecs-task-execution-role.id
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
}

# Allow ECS to retrieve configured Secrets Manager values when present.
resource "aws_iam_role_policy" "ecs-task-execution-secrets-policy" {
  count = length(local.backend_secret_arns) > 0 ? 1 : 0
  name  = "${var.project}-${var.environment}-ecs-secrets-policy"
  role  = aws_iam_role.ecs-task-execution-role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect   = "Allow"
      Action   = ["secretsmanager:GetSecretValue"]
      Resource = local.backend_secret_arns
    }]
  })
}

## Backend task role: app ke andar se AWS access (least privilege) ##

# Create the application role assumed by Express tasks.
resource "aws_iam_role" "backend-task-role" {
  name               = "${var.project}-${var.environment}-ecs-${var.backend_server_name}-task-role"
  assume_role_policy = local.ecs_assume_role_policy
}

# Grant Express DynamoDB access to the tasks table and enable ECS Exec channels.
resource "aws_iam_role_policy" "backend-task-policy" {
  name = "${var.project}-${var.environment}-ecs-${var.backend_server_name}-task-policy"
  role = aws_iam_role.backend-task-role.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "dynamodb:GetItem",
          "dynamodb:PutItem",
          "dynamodb:UpdateItem",
          "dynamodb:DeleteItem",
          "dynamodb:Scan",
          "dynamodb:Query",
          "dynamodb:BatchGetItem",
          "dynamodb:BatchWriteItem",
          "dynamodb:TransactWriteItems",
          "dynamodb:ConditionCheckItem"
        ]
        Resource = concat(
          local.dynamodb_table_arns,
          [for arn in local.dynamodb_table_arns : "${arn}/index/*"]
        )
      },
      {
        Effect   = "Allow"
        Action   = ["s3:GetObject", "s3:PutObject"]
        Resource = "${aws_s3_bucket.uploads.arn}/uploads/*"
      },
      local.ssm_exec_statement
    ]
  })
}

## Frontend task role: AWS resources ki zaroorat nahi, sirf ECS Exec ##

# Create a separate application role for Next.js tasks.
resource "aws_iam_role" "frontend-task-role" {
  name               = "${var.project}-${var.environment}-ecs-${var.frontend_server_name}-task-role"
  assume_role_policy = local.ecs_assume_role_policy
}

# Grant the frontend task the Session Manager channels used by ECS Exec.
resource "aws_iam_role_policy" "frontend-task-policy" {
  name = "${var.project}-${var.environment}-ecs-${var.frontend_server_name}-task-policy"
  role = aws_iam_role.frontend-task-role.id

  policy = jsonencode({
    Version   = "2012-10-17"
    Statement = [local.ssm_exec_statement]
  })
}
