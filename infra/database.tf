## Tasks data model ##
# Partition key: userId (Cognito sub)
# Sort key:      taskId (UUID)

locals {
  pitr_enabled        = var.environment == "prod"
  deletion_protection = var.environment == "prod"
}

resource "aws_dynamodb_table" "tasks" {
  name         = "${var.project}-${var.environment}-tasks"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "taskId"

  attribute {
    name = "userId"
    type = "S"
  }

  attribute {
    name = "taskId"
    type = "S"
  }

  stream_enabled              = false
  deletion_protection_enabled = local.deletion_protection

  point_in_time_recovery {
    enabled = local.pitr_enabled
  }

  server_side_encryption {
    enabled = true
  }

  tags = {
    Name        = "${var.project}-${var.environment}-tasks"
    Environment = var.environment
  }
}
