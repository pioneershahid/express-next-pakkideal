# Summary: DynamoDB task storage keyed by Cognito user ID and task ID.

## Tasks data model ##
# Partition key: userId (Cognito sub)
# Sort key:      taskId (UUID)

# Enable backup recovery and deletion protection in production.
locals {
  pitr_enabled        = var.environment == "prod"
  deletion_protection = var.environment == "prod"
}

# Create the on-demand tasks table with a composite primary key.
resource "aws_dynamodb_table" "tasks" {
  name         = "${var.project}-${var.environment}-tasks"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "taskId"

  # Define the string partition key for each user.
  attribute {
    name = "userId"
    type = "S"
  }

  # Define the string sort key for each task.
  attribute {
    name = "taskId"
    type = "S"
  }

  stream_enabled              = false
  deletion_protection_enabled = local.deletion_protection

  # Enable point-in-time recovery according to the environment.
  point_in_time_recovery {
    enabled = local.pitr_enabled
  }

  # Enable server-side encryption for table data.
  server_side_encryption {
    enabled = true
  }

  tags = {
    Name        = "${var.project}-${var.environment}-tasks"
    Environment = var.environment
  }
}
