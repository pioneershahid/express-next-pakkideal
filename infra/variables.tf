## General ##

variable "project" {
  description = "Project name, used as prefix for every resource"
  type        = string
  default     = "tasks"
}

variable "environment" {
  description = "dev | staging | prod"
  type        = string
  default     = "dev"
}

variable "region" {
  type    = string
  default = "us-east-1"
}

## DNS ##

variable "hosted_zone_name" {
  description = "Registered domain name to host in a public Route53 hosted zone, e.g. example.com"
  type        = string
}

variable "app_domain" {
  description = "Public hostname of the storefront (Next.js), e.g. shop.example.com"
  type        = string

  validation {
    condition     = var.app_domain == var.hosted_zone_name || endswith(var.app_domain, ".${var.hosted_zone_name}")
    error_message = "app_domain must be the hosted zone apex or a subdomain of hosted_zone_name."
  }
}

variable "api_domain" {
  description = "Public hostname of the API (Express), e.g. api.example.com"
  type        = string

  validation {
    condition     = var.api_domain == var.hosted_zone_name || endswith(var.api_domain, ".${var.hosted_zone_name}")
    error_message = "api_domain must be the hosted zone apex or a subdomain of hosted_zone_name."
  }
}

## Network ##

variable "vpc_cidr" {
  type    = string
  default = "10.0.0.0/16"
}

variable "az_count" {
  description = "Number of Availability Zones (min 2 for the ALB)"
  type        = number
  default     = 2

  validation {
    condition     = var.az_count >= 2 && var.az_count <= 3
    error_message = "az_count must be 2 or 3."
  }
}

variable "single_nat_gateway" {
  description = "true = one shared NAT (cheaper, dev/staging). false = one NAT per AZ (prod, high availability)."
  type        = bool
  default     = true
}

## ECS: backend ##

variable "backend_server_name" {
  type    = string
  default = "backend"
}

variable "backend_port" {
  type    = number
  default = 3000
}

variable "backend_health_path" {
  type    = string
  default = "/health"
}

variable "backend_cpu" {
  type    = number
  default = 512
}

variable "backend_memory" {
  type    = number
  default = 1024
}

variable "backend_min_count" {
  type    = number
  default = 1
}

variable "backend_max_count" {
  type    = number
  default = 6
}

## ECS: frontend ##

variable "frontend_server_name" {
  type    = string
  default = "frontend"
}

variable "frontend_port" {
  type    = number
  default = 4306
}

variable "frontend_health_path" {
  type    = string
  default = "/api/health"
}

variable "frontend_cpu" {
  type    = number
  default = 512
}

variable "frontend_memory" {
  type    = number
  default = 1024
}

variable "frontend_min_count" {
  type    = number
  default = 1
}

variable "frontend_max_count" {
  type    = number
  default = 6
}

variable "image_tag" {
  description = "Image tag deployed to both services. Prefer a git SHA over latest."
  type        = string
  default     = "latest"
}

variable "cpu_target_percent" {
  description = "Target average CPU for autoscaling"
  type        = number
  default     = 60
}

variable "log_retention_days" {
  type    = number
  default = 90
}

## Secrets ##

variable "firebase_service_account_secret_arn" {
  description = "Secrets Manager ARN holding the Firebase service account JSON (optional)"
  type        = string
  default     = ""
}

variable "extra_backend_secrets" {
  description = "Extra secrets for the backend: { ENV_VAR_NAME = secrets_manager_arn }, e.g. payment provider keys"
  type        = map(string)
  default     = {}
}


variable "aws_endpoint" {
  description = "Leave empty for AWS. Set a local emulator endpoint to enable the local HTTP ALB routing mode."
  type        = string
  default     = ""
}

variable "floci_backend" {
  description = "Floci endpoints used by Express for AWS SDK calls and Cognito token validation."
  type = object({
    endpoint        = string
    issuer_base_url = string
  })
  default = null
}
