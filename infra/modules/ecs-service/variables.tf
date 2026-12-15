# Summary: Inputs required to deploy, network, and scale one Fargate service.

# AWS Console reference
# Use the values passed by the root module in ECS task definition and
# service settings, and in CloudWatch Logs for retention. VPC subnet IDs,
# security group IDs, the target group, and role ARNs identify existing
# resources. Enter secret references as valueFrom entries in the container
# definition. Select the Cloud Map registry only when registry_arn is set.

# Name the ECS service, container, and log group suffix.
variable "name" {
  description = "Service name; also used as container name and log group suffix"
  type        = string
}

# Identify the cluster where ECS creates the service.
variable "cluster_arn" {
  type = string
}

# Identify the cluster by name for autoscaling registration.
variable "cluster_name" {
  type = string
}

# Set the full container image URI and tag.
variable "image" {
  description = "Full image URI including tag"
  type        = string
}

# Expose the container port to the configured target group.
variable "container_port" {
  type = number
}

# Allocate CPU units to the Fargate task.
variable "cpu" {
  type = number
}

# Allocate task memory in MiB.
variable "memory" {
  type = number
}

# Set the initial task count and autoscaling floor.
variable "min_count" {
  type = number
}

# Limit how high the service can scale.
variable "max_count" {
  type = number
}

# Set the target average service CPU percentage.
variable "cpu_target_percent" {
  type    = number
  default = 60
}

# Select private subnets for task network interfaces.
variable "subnet_ids" {
  description = "Private subnets"
  type        = list(string)
}

# Attach security groups to task network interfaces.
variable "security_group_ids" {
  type = list(string)
}

# Identify the ALB target group for this service.
variable "target_group_arn" {
  type = string
}

# Identify the IAM role for ECS startup operations such as image pulls and log delivery.
variable "execution_role_arn" {
  type = string
}

# Supply application permissions to code that runs in the task.
variable "task_role_arn" {
  type = string
}

# Pass plain runtime environment variables to the container.
variable "environment" {
  type    = map(string)
  default = {}
}

# Pass secret references for injection at container startup.
variable "secrets" {
  description = "List of { name, valueFrom } for Secrets Manager / SSM parameters"
  type = list(object({
    name      = string
    valueFrom = string
  }))
  default = []
}

# Select the AWS region for CloudWatch Logs.
variable "region" {
  type = string
}

# Set the CloudWatch log group retention period.
variable "log_retention_days" {
  type    = number
  default = 90
}

# Apply caller-supplied tags to the supported resources.
variable "tags" {
  type    = map(string)
  default = {}
}


# Optionally register tasks with the supplied Cloud Map service.
variable "registry_arn" {
  description = "Cloud Map service ARN for ECS task registration"
  type        = string
  default     = null
}
