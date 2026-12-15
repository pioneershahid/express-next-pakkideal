# This is the AWS deployment state. Keep it separate from any prior Floci state.
# Supply the pre-created bucket with: terraform init -backend-config=backend.hcl
terraform {
  backend "s3" {
    encrypt      = true
    region       = "us-east-1"
    use_lockfile = true
    key          = "tasks-aws.tfstate"
  }
}
