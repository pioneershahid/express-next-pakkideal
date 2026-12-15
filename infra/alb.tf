# Summary: Public HTTP and HTTPS entry point, target health checks, and frontend/backend routing.

## Public ALB: internet se sirf yehi resource reachable hai ##

# Allow internet traffic to reach the ALB listeners.
resource "aws_security_group" "alb" {
  name        = "${var.project}-${var.environment}-alb-sg"
  description = "Public HTTP/HTTPS access to the load balancer"
  vpc_id      = aws_vpc.main.id

  # Accept public HTTP for the HTTPS redirect.
  ingress {
    description = "HTTP (redirects to HTTPS)"
    protocol    = "tcp"
    from_port   = 80
    to_port     = 80
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Accept public HTTPS requests.
  ingress {
    description = "HTTPS"
    protocol    = "tcp"
    from_port   = 443
    to_port     = 443
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Allow outbound connections from the ALB to targets.
  egress {
    protocol    = "-1"
    from_port   = 0
    to_port     = 0
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "${var.project}-${var.environment}-alb-sg"
  }
}

# Place the internet-facing ALB in the public subnets.
resource "aws_lb" "main" {
  name                       = substr("${var.project}-${var.environment}-alb", 0, 32)
  internal                   = false
  load_balancer_type         = "application"
  subnets                    = aws_subnet.public[*].id
  security_groups            = [aws_security_group.alb.id]
  drop_invalid_header_fields = true
  enable_deletion_protection = var.environment == "prod"
}

## Target groups (target_type = ip, Fargate awsvpc ke liye) ##

# Register Next.js task IPs as HTTP targets.
resource "aws_lb_target_group" "frontend" {
  name                 = substr("${var.project}-${var.environment}-fe-tg", 0, 32)
  port                 = var.frontend_port
  protocol             = "HTTP"
  vpc_id               = aws_vpc.main.id
  target_type          = "ip"
  deregistration_delay = 30

  # Check the Next.js health endpoint for HTTP 200.
  health_check {
    path                = var.frontend_health_path
    matcher             = "200"
    interval            = 30
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }
}

# Register Express task IPs as HTTP targets.
resource "aws_lb_target_group" "backend" {
  name                 = substr("${var.project}-${var.environment}-be-tg", 0, 32)
  port                 = var.backend_port
  protocol             = "HTTP"
  vpc_id               = aws_vpc.main.id
  target_type          = "ip"
  deregistration_delay = 30

  # Check the Express health endpoint for HTTP 200.
  health_check {
    path                = var.backend_health_path
    matcher             = "200"
    interval            = 30
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }
}

## Listeners ##

# Accept HTTP on port 80.
resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.main.arn
  port              = 80
  protocol          = "HTTP"

  # Redirect every HTTP request to HTTPS.
  default_action {
    type = "redirect"

    # Return a permanent redirect to port 443.
    redirect {
      port        = "443"
      protocol    = "HTTPS"
      status_code = "HTTP_301"
    }
  }
}

# Terminate TLS using the validated ACM certificate.
resource "aws_lb_listener" "https" {
  load_balancer_arn = aws_lb.main.arn
  port              = 443
  protocol          = "HTTPS"
  ssl_policy        = "ELBSecurityPolicy-TLS13-1-2-2021-06"
  certificate_arn   = aws_acm_certificate_validation.main.certificate_arn

  # Send unmatched HTTPS requests to Next.js.
  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.frontend.arn
  }
}

# Requests to the API hostname go to Express regardless of path.
# Route the API hostname to Express before evaluating the path rule.
resource "aws_lb_listener_rule" "api_host" {
  listener_arn = aws_lb_listener.https.arn
  priority     = 5

  # Forward matching requests to the Express target group.
  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.backend.arn
  }

  # Match on the incoming hostname.
  condition {
    # Match the configured public API hostname.
    host_header {
      values = [var.api_domain]
    }
  }
}

# Path-based routing (single ALB): /health, /tasks* -> backend, everything else -> frontend
# Route raw health and task paths to Express on the shared listener.
resource "aws_lb_listener_rule" "backend" {
  listener_arn = aws_lb_listener.https.arn
  priority     = 10

  # Forward matching paths to the Express target group.
  action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.backend.arn
  }

  # Match the request path.
  condition {
    # List the raw Express paths exposed through the ALB.
    path_pattern {
      values = ["/health", "/tasks", "/tasks/*"]
    }
  }
}

