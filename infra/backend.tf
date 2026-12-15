# Summary: AWS Terraform state storage in an existing S3 bucket.

# This is the AWS deployment state. Keep it separate from any prior Floci state.
# Supply the pre-created bucket with: terraform init -backend-config=backend.hcl
# Configure remote state for this root module.
terraform {
  # Encrypt the state object and use an S3 lockfile to coordinate writes.
  backend "s3" {
    encrypt      = true
    region       = "us-east-1"
    use_lockfile = true
    key          = "tasks-aws.tfstate"
  }
}
