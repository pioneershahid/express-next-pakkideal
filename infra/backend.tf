# Summary: AWS Terraform state storage in an existing S3 bucket.

# AWS Console steps
# 1. In S3 > General purpose buckets, select the existing state bucket in
#    us-east-1, or bootstrap it there if this is a new deployment. Keep
#    public access blocked and enable versioning for state recovery.
# 2. Use backend.hcl.example to set bucket and region in backend.hcl.
#    The Terraform identity needs ListBucket and read/write access to the
#    state object, plus read/write/delete access to its .tflock object.
# 3. From infra, run terraform init -backend-config=backend.hcl.
#    Terraform writes the encrypted tasks-aws.tfstate object and manages its
#    lockfile. Keep the backend key for each independent stack distinct.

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
