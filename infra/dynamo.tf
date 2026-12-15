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
