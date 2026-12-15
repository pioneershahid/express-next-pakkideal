# Summary: Reusable Fargate service with CloudWatch logs, ALB registration, optional discovery, and CPU autoscaling.

# Declare the module provider requirements.
terraform {
  # Resolve AWS resource types from the HashiCorp AWS provider.
  required_providers {
    aws = {
      source = "hashicorp/aws"
    }
  }
}

# Create the service log group and set its retention.
resource "aws_cloudwatch_log_group" "this" {
  name              = "/aws/ecs/${var.name}"
  retention_in_days = var.log_retention_days
  tags              = var.tags
}

# Define the Fargate task, container image, runtime settings, and IAM roles.
resource "aws_ecs_task_definition" "this" {
  family                   = var.name
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = var.cpu
  memory                   = var.memory
  execution_role_arn       = var.execution_role_arn
  task_role_arn            = var.task_role_arn

  container_definitions = jsonencode([
    {
      name      = var.name
      image     = var.image
      essential = true

      portMappings = [
        {
          containerPort = var.container_port
          protocol      = "tcp"
        }
      ]

      environment = [for k, v in var.environment : { name = k, value = v }]
      secrets     = var.secrets

      linuxParameters = {
        initProcessEnabled = true
      }

      logConfiguration = {
        logDriver = "awslogs"
        options = {
          "awslogs-group"         = aws_cloudwatch_log_group.this.name
          "awslogs-region"        = var.region
          "awslogs-stream-prefix" = var.name
        }
      }
    }
  ])

  # Register the replacement task definition before retiring the old one.
  lifecycle {
    create_before_destroy = true
  }

  tags = var.tags
}

# Run the required number of Fargate tasks in the cluster and enable ECS Exec.
resource "aws_ecs_service" "this" {
  name                              = var.name
  cluster                           = var.cluster_arn
  task_definition                   = aws_ecs_task_definition.this.arn
  desired_count                     = var.min_count
  launch_type                       = "FARGATE"
  platform_version                  = "LATEST"
  enable_execute_command            = true
  health_check_grace_period_seconds = 90

  # Roll back failed ECS deployments.
  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }

  # Attach tasks to private subnets and security groups without public IPs.
  network_configuration {
    subnets          = var.subnet_ids
    security_groups  = var.security_group_ids
    assign_public_ip = false # private subnet, NAT ke zariye outbound
  }

  # Register the container IP and port with its ALB target group.
  load_balancer {
    target_group_arn = var.target_group_arn
    container_name   = var.name
    container_port   = var.container_port
  }

  # Add a service registry when a Cloud Map ARN is supplied.
  dynamic "service_registries" {
    for_each = var.registry_arn == null ? [] : [var.registry_arn]

    # Pass ECS the Cloud Map service ARN used for task registration.
    content {
      registry_arn = service_registries.value
    }
  }

  # Autoscaling desired_count badalta hai; Terraform ise wapas reset na kare.
  # Let autoscaling manage the desired count after service creation.
  lifecycle {
    ignore_changes = [desired_count]
  }

  tags = var.tags
}

## Autoscaling (CPU target tracking) ##

# Register the ECS desired task count as a scalable target with bounds.
resource "aws_appautoscaling_target" "this" {
  service_namespace  = "ecs"
  scalable_dimension = "ecs:service:DesiredCount"
  resource_id        = "service/${var.cluster_name}/${aws_ecs_service.this.name}"
  min_capacity       = var.min_count
  max_capacity       = var.max_count
}

# Scale the service using average CPU target tracking.
resource "aws_appautoscaling_policy" "cpu" {
  name               = "${var.name}-cpu-target"
  policy_type        = "TargetTrackingScaling"
  service_namespace  = aws_appautoscaling_target.this.service_namespace
  scalable_dimension = aws_appautoscaling_target.this.scalable_dimension
  resource_id        = aws_appautoscaling_target.this.resource_id

  # Configure the CPU target and scale-in and scale-out cooldown periods.
  target_tracking_scaling_policy_configuration {
    target_value       = var.cpu_target_percent
    scale_in_cooldown  = 300
    scale_out_cooldown = 60

    # Select ECS service average CPU utilization as the scaling metric.
    predefined_metric_specification {
      predefined_metric_type = "ECSServiceAverageCPUUtilization"
    }
  }
}
