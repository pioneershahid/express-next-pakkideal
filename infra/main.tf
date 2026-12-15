# Summary: Root Terraform requirements, AWS provider settings, and shared resource tags.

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
