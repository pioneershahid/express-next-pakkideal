# Summary: Container image repositories and image retention for both services.

# Store backend images and permit tag updates.
resource "aws_ecr_repository" "backend" {
  name                 = "${var.project}-${var.environment}-${var.backend_server_name}"
  image_tag_mutability = "MUTABLE"
  force_delete         = var.environment != "prod"

  # Scan each backend image on push.
  image_scanning_configuration {
    scan_on_push = true
  }
}

# Store frontend images and permit tag updates.
resource "aws_ecr_repository" "frontend" {
  name                 = "${var.project}-${var.environment}-${var.frontend_server_name}"
  image_tag_mutability = "MUTABLE"
  force_delete         = var.environment != "prod"

  # Scan each frontend image on push.
  image_scanning_configuration {
    scan_on_push = true
  }
}

# Sirf pichhli 10 images rakhein
# Expire older images when a repository contains more than ten.
resource "aws_ecr_lifecycle_policy" "keep-last-10" {
  for_each   = { backend = aws_ecr_repository.backend.name, frontend = aws_ecr_repository.frontend.name }
  repository = each.value

  policy = jsonencode({
    rules = [{
      rulePriority = 1
      description  = "Keep last 10 images"
      selection = {
        tagStatus   = "any"
        countType   = "imageCountMoreThan"
        countNumber = 10
      }
      action = { type = "expire" }
    }]
  })
}
