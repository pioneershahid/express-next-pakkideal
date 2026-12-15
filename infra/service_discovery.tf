variable "backend_discovery_namespace" {
  description = "Private DNS namespace for backend discovery. Null uses the public API hostname."
  type        = string
  default     = null
}

resource "aws_service_discovery_private_dns_namespace" "tasks" {
  count = var.backend_discovery_namespace == null ? 0 : 1

  name = var.backend_discovery_namespace
  vpc  = aws_vpc.main.id
}

resource "aws_service_discovery_service" "backend" {
  count = var.backend_discovery_namespace == null ? 0 : 1

  name = "backend"
  dns_config {
    namespace_id   = aws_service_discovery_private_dns_namespace.tasks[0].id
    routing_policy = "MULTIVALUE"

    dns_records {
      type = "A"
      ttl  = 10
    }
  }
}

locals {
  backend_url = var.backend_discovery_namespace == null ? "https://${var.api_domain}" : "http://backend.${var.backend_discovery_namespace}:${var.backend_port}"
}
