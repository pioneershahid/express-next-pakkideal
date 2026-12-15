# Summary: Inputs for naming, DNS, networking, ECS sizing, secrets, and Floci.

# AWS Console reference
# Use the effective values from terraform.tfvars or the selected var-file
# when following the console steps. Choose the AWS region first, then use
# the naming, DNS, network, CPU/memory, port and scaling values below in the
# corresponding consoles. Supply existing Secrets Manager ARNs for secret
# references. Floci settings are for emulator deployments.

## General ##

# Set the project prefix for resource names.
variable "project" {
  description = "Project name, used as prefix for every resource"
  type        = string
  default     = "tasks"
}

# Choose the environment label used in resource names and safeguards.
variable "environment" {
  description = "dev | staging | prod"
  type        = string
  default     = "dev"
}

# Select the AWS region for infrastructure and service endpoints.
variable "region" {
  type    = string
  default = "us-east-1"
}

## DNS ##

# Identify the existing public hosted zone.
variable "hosted_zone_name" {
  description = "Registered domain name to host in a public Route53 hosted zone, e.g. example.com"
  type        = string
}

# Set the public Next.js hostname.
variable "app_domain" {
  description = "Public hostname of the storefront (Next.js), e.g. shop.example.com"
  type        = string

  # Require the app hostname to belong to the configured zone.
  validation {
    condition     = var.app_domain == var.hosted_zone_name || endswith(var.app_domain, ".${var.hosted_zone_name}")
    error_message = "app_domain must be the hosted zone apex or a subdomain of hosted_zone_name."
  }
}

# Set the public Express hostname.
variable "api_domain" {
  description = "Public hostname of the API (Express), e.g. api.example.com"
  type        = string

  # Require the API hostname to belong to the configured zone.
  validation {
    condition     = var.api_domain == var.hosted_zone_name || endswith(var.api_domain, ".${var.hosted_zone_name}")
    error_message = "api_domain must be the hosted zone apex or a subdomain of hosted_zone_name."
  }
}

## Network ##

# Set the IPv4 address range for the VPC.
variable "vpc_cidr" {
  type    = string
  default = "10.0.0.0/16"
}

# Choose how many availability zones to span.
variable "az_count" {
  description = "Number of Availability Zones (min 2 for the ALB)"
  type        = number
  default     = 2

  # Keep the zone count within the supported range.
  validation {
    condition     = var.az_count >= 2 && var.az_count <= 3
    error_message = "az_count must be 2 or 3."
  }
}

# Choose shared NAT egress or one NAT gateway per zone.
variable "single_nat_gateway" {
  description = "true = one shared NAT (cheaper, dev/staging). false = one NAT per AZ (prod, high availability)."
  type        = bool
  default     = true
}

## ECS: backend ##

# Set the backend service and repository name suffix.
variable "backend_server_name" {
  type    = string
  default = "backend"
}

# Set the Express listener and target port.
variable "backend_port" {
  type    = number
  default = 3000
}

# Set the path the ALB probes on Express.
variable "backend_health_path" {
  type    = string
  default = "/health"
}

# Allocate CPU units to each Express task.
variable "backend_cpu" {
  type    = number
  default = 512
}

# Allocate memory in MiB to each Express task.
variable "backend_memory" {
  type    = number
  default = 1024
}

# Set the initial backend task count and autoscaling floor.
variable "backend_min_count" {
  type    = number
  default = 1
}

# Set the backend autoscaling ceiling.
variable "backend_max_count" {
  type    = number
  default = 6
}

## ECS: frontend ##

# Set the frontend service and repository name suffix.
variable "frontend_server_name" {
  type    = string
  default = "frontend"
}

# Set the Next.js listener and target port.
variable "frontend_port" {
  type    = number
  default = 4306
}

# Set the path the ALB probes on Next.js.
variable "frontend_health_path" {
  type    = string
  default = "/api/health"
}

# Allocate CPU units to each Next.js task.
variable "frontend_cpu" {
  type    = number
  default = 512
}

# Allocate memory in MiB to each Next.js task.
variable "frontend_memory" {
  type    = number
  default = 1024
}

# Set the initial frontend task count and autoscaling floor.
variable "frontend_min_count" {
  type    = number
  default = 1
}

# Set the frontend autoscaling ceiling.
variable "frontend_max_count" {
  type    = number
  default = 6
}

# Select the ECR image tag used by both services.
variable "image_tag" {
  description = "Image tag deployed to both services. Prefer a git SHA over latest."
  type        = string
  default     = "latest"
}

# Set the average CPU target percentage for ECS autoscaling.
variable "cpu_target_percent" {
  description = "Target average CPU for autoscaling"
  type        = number
  default     = 60
}

# Set CloudWatch log retention in days.
variable "log_retention_days" {
  type    = number
  default = 90
}

## Secrets ##

# Accept the optional ARN declared for a Firebase service account.
variable "firebase_service_account_secret_arn" {
  description = "Secrets Manager ARN holding the Firebase service account JSON (optional)"
  type        = string
  default     = ""
}

# Map backend environment variable names to Secrets Manager ARNs.
variable "extra_backend_secrets" {
  description = "Extra secrets for the backend: { ENV_VAR_NAME = secrets_manager_arn }, e.g. payment provider keys"
  type        = map(string)
  default     = {}
}


# Accept the emulator endpoint input retained for existing configuration.
variable "aws_endpoint" {
  description = "Leave empty for AWS. Set a local emulator endpoint to enable the local HTTP ALB routing mode."
  type        = string
  default     = ""
}

# Configure the emulator endpoint and Cognito issuer base URL for Floci tasks.
variable "floci_backend" {
  description = "Floci endpoints used by Express for AWS SDK calls and Cognito token validation."
  type = object({
    endpoint        = string
    issuer_base_url = string
  })
  default = null
}
