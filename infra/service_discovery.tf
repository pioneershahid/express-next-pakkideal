# Summary: Optional Cloud Map registration and the frontend runtime backend URL.

# Choose a private namespace or use the public API hostname with the default null value.
variable "backend_discovery_namespace" {
  description = "Private DNS namespace for backend discovery. Null uses the public API hostname."
  type        = string
  default     = null
}

# Create the optional private DNS namespace in the application VPC.
resource "aws_service_discovery_private_dns_namespace" "tasks" {
  count = var.backend_discovery_namespace == null ? 0 : 1

  name = var.backend_discovery_namespace
  vpc  = aws_vpc.main.id
}

# Create the Cloud Map service where ECS registers Express task IPs.
resource "aws_service_discovery_service" "backend" {
  count = var.backend_discovery_namespace == null ? 0 : 1

  name = "backend"
  # Configure multivalue DNS responses for registered backend instances.
  dns_config {
    namespace_id   = aws_service_discovery_private_dns_namespace.tasks[0].id
    routing_policy = "MULTIVALUE"

    # Return IPv4 addresses with a short DNS cache lifetime.
    dns_records {
      type = "A"
      ttl  = 10
    }
  }
}

# Select private HTTP or public HTTPS for Next.js backend requests.
locals {
  backend_url = var.backend_discovery_namespace == null ? "https://${var.api_domain}" : "http://backend.${var.backend_discovery_namespace}:${var.backend_port}"
}
