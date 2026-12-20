# Private application uploads. The emulator uses the predictable local bucket name;
# AWS uses a unique generated suffix to avoid global bucket-name collisions.
resource "aws_s3_bucket" "uploads" {
  bucket        = var.floci_backend == null ? null : "${var.project}-${var.environment}-uploads"
  bucket_prefix = var.floci_backend == null ? "${var.project}-${var.environment}-uploads-" : null
}

resource "aws_s3_bucket_public_access_block" "uploads" {
  bucket                  = aws_s3_bucket.uploads.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}

resource "aws_s3_bucket_server_side_encryption_configuration" "uploads" {
  bucket = aws_s3_bucket.uploads.id
  rule {
    apply_server_side_encryption_by_default {
      sse_algorithm = "AES256"
    }
  }
}

resource "aws_s3_bucket_cors_configuration" "uploads" {
  bucket = aws_s3_bucket.uploads.id
  cors_rule {
    allowed_headers = ["Content-Type"]
    allowed_methods = ["GET", "PUT"]
    allowed_origins = concat(["https://${var.app_domain}"], var.environment == "dev" ? ["http://localhost:4306"] : [])
    expose_headers  = ["ETag"]
    max_age_seconds = 300
  }
}

# Require HTTPS on AWS; the local emulator is accessed over its configured HTTP endpoint.
resource "aws_s3_bucket_policy" "uploads_tls" {
  count  = var.floci_backend == null ? 1 : 0
  bucket = aws_s3_bucket.uploads.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid       = "RequireTLS"
      Effect    = "Deny"
      Principal = "*"
      Action    = "s3:*"
      Resource  = [aws_s3_bucket.uploads.arn, "${aws_s3_bucket.uploads.arn}/*"]
      Condition = { Bool = { "aws:SecureTransport" = "false" } }
    }]
  })
}
