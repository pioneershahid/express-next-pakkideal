# Summary: DynamoDB task storage keyed by Cognito user ID and task ID.

# AWS Console steps
# 1. In DynamoDB > Tables > Create table, enter <project>-<environment>-tasks.
#    Set the partition key to userId (String) and sort key to taskId (String).
# 2. Choose Customize settings, DynamoDB Standard table class and on-demand
#    capacity. Leave secondary indexes and resource-based policy unset.
# 3. For encryption at rest, choose the AWS managed key (aws/dynamodb).
#    Enable deletion protection for prod only. Add the Name and Environment
#    tags and the provider defaults in main.tf.
# 4. Create the table and wait for Active. Under Backups, enable point-in-time
#    recovery with a 35-day window for prod only. Under Exports and streams,
#    leave DynamoDB Streams disabled.
# 5. Use the backend task role in iam.tf to grant table access. To adopt a
#    console-created table, initialize the intended backend, run
#    terraform import aws_dynamodb_table.tasks TABLE_NAME
#    with the actual name, and run terraform plan to review drift.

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

# Private product storage keyed by owner and product ID.
resource "aws_dynamodb_table" "products" {
  name         = "${var.project}-${var.environment}-products"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "productId"

  # Define the string partition key for each user.
  attribute {
    name = "userId"
    type = "S"
  }

  # Define the string sort key for each product.
  attribute {
    name = "productId"
    type = "S"
  }

  attribute {
    name = "status"
    type = "S"
  }
  attribute {
    name = "createdAt"
    type = "S"
  }
  attribute {
    name = "price"
    type = "N"
  }
  global_secondary_index {
    name            = "listing-status-price"
    hash_key        = "status"
    range_key       = "price"
    projection_type = "ALL"
  }
  global_secondary_index {
    name            = "listing-status-created"
    hash_key        = "status"
    range_key       = "createdAt"
    projection_type = "ALL"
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
    Name        = "${var.project}-${var.environment}-products"
    Environment = var.environment
  }
}

# Published listings use a sparse status index. Drafts are excluded by the query.
# The table's owner/product key remains the authoritative source for writes.
# Private blog storage.
resource "aws_dynamodb_table" "blogs" {
  name         = "${var.project}-${var.environment}-blogs"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "blogId"

  # Define the string partition key for each user.
  attribute {
    name = "userId"
    type = "S"
  }

  # Define the string sort key for each blog.
  attribute {
    name = "blogId"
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
    Name        = "${var.project}-${var.environment}-blogs"
    Environment = var.environment
  }
}

# Owner-scoped orders with immutable price snapshots.
resource "aws_dynamodb_table" "orders" {
  name         = "${var.project}-${var.environment}-orders"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "orderId"

  # Define the string partition key for each user.
  attribute {
    name = "userId"
    type = "S"
  }

  # Define the string sort key for each order.
  attribute {
    name = "orderId"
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
    Name        = "${var.project}-${var.environment}-orders"
    Environment = var.environment
  }
}

# Each private message is written atomically into both participants' partitions.
resource "aws_dynamodb_table" "chat" {
  name         = "${var.project}-${var.environment}-chat"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "messageKey"

  attribute {
    name = "userId"
    type = "S"
  }

  attribute {
    name = "messageKey"
    type = "S"
  }

  deletion_protection_enabled = local.deletion_protection

  point_in_time_recovery {
    enabled = local.pitr_enabled
  }

  server_side_encryption {
    enabled = true
  }
}

# Participant-owned negotiation and engagement records.
resource "aws_dynamodb_table" "marketplace" {
  name         = "${var.project}-${var.environment}-marketplace"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"
  range_key    = "recordKey"
  attribute {
    name = "userId"
    type = "S"
  }
  attribute {
    name = "recordKey"
    type = "S"
  }
  deletion_protection_enabled = local.deletion_protection
  point_in_time_recovery {
    enabled = local.pitr_enabled
  }
  server_side_encryption {
    enabled = true
  }
}
