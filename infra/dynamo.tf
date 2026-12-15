# Summary: Historical example for DynamoDB-based Terraform locking. The active S3 backend uses a lockfile, and database.tf defines the application table.

# AWS Console reference
# The active S3 backend uses a lockfile. Leave the historical example below
# disabled. For a legacy backend that explicitly uses DynamoDB locking,
# DynamoDB > Tables > Create table takes a String partition key named
# LockID and no sort key. The application table is documented in database.tf.

# Terraform state lock table is created outside this project (shared by all stacks).
#
# resource "aws_dynamodb_table" "terraform-lock" {
#   name           = var.state-lock
#   read_capacity  = 5
#   write_capacity = 5
#   hash_key       = "LockID"
#   attribute {
#     name = "LockID"
#     type = "S"
#   }
#   tags = {
#     "Name" = "DynamoDB Terraform State Lock Table"
#   }
# }

# do not uncomment
