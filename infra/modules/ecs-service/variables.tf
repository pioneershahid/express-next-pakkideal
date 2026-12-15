variable "name" {
  description = "Service name; also used as container name and log group suffix"
  type        = string
}

variable "cluster_arn" {
  type = string
}

variable "cluster_name" {
  type = string
}

variable "image" {
  description = "Full image URI including tag"
  type        = string
}

variable "container_port" {
  type = number
}

variable "cpu" {
  type = number
}

variable "memory" {
  type = number
}

variable "min_count" {
  type = number
}

variable "max_count" {
  type = number
}

variable "cpu_target_percent" {
  type    = number
  default = 60
}

variable "subnet_ids" {
  description = "Private subnets"
  type        = list(string)
}

variable "security_group_ids" {
  type = list(string)
}

variable "target_group_arn" {
  type = string
}

variable "execution_role_arn" {
  type = string
}

variable "task_role_arn" {
  type = string
}

variable "environment" {
  type    = map(string)
  default = {}
}

variable "secrets" {
  description = "List of { name, valueFrom } for Secrets Manager / SSM parameters"
  type = list(object({
    name      = string
    valueFrom = string
  }))
  default = []
}

variable "region" {
  type = string
}

variable "log_retention_days" {
  type    = number
  default = 90
}

variable "tags" {
  type    = map(string)
  default = {}
}


variable "registry_arn" {
  description = "Cloud Map service ARN for ECS task registration"
  type        = string
  default     = null
}
