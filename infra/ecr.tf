# Summary: Container image repositories and image retention for both services.

# AWS Console steps
# 1. In ECR > Private registry > Repositories, create the backend and frontend
#    repositories using the names below. Set image tags to Mutable and enable
#    scan on push in Basic scanning where the registry exposes that setting.
# 2. Open each repository's Lifecycle policy and add rule priority 1.
#    Match any tag status, expire images when the image count exceeds 10,
#    and save. Terraform's force_delete setting controls deletion from the CLI.
# 3. Use View push commands for each repository to push the image using
#    var.image_tag before starting the corresponding ECS service.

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
