# Summary: Root Terraform requirements, AWS provider settings, and shared resource tags.

# AWS Console reference
# 1. Select the intended AWS account and var.region in the console.
#    The S3 state bucket region is configured separately in backend.tf.
# 2. For resources that support tagging, add Project = var.project,
#    Environment = var.environment and ManagedBy = terraform, along with
#    any resource-specific tags shown in its Terraform block.
# Terraform 1.10+ and the AWS provider version below are CLI requirements.

# Declare the Terraform version and provider dependencies.
terraform {
  required_version = ">= 1.10.0"

  # Pin the AWS provider to the 5.x series.
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

# Configure the provider for the deployment region.
provider "aws" {
  region = var.region

  # Apply project, environment, and ownership tags where supported.
  default_tags {
    tags = {
      Project     = var.project
      Environment = var.environment
      ManagedBy   = "terraform"
    }
  }
}
