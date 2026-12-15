# Summary: Cognito user directory and app client for email sign-in.

## Cognito User Pool for user authentication & email verification ##

# Create the user directory with email sign-in and verification.
resource "aws_cognito_user_pool" "main" {
  name = "${var.project}-${var.environment}-users"

  username_attributes      = ["email"]
  auto_verified_attributes = ["email"]

  # Set password length and character requirements.
  password_policy {
    minimum_length    = 8
    require_lowercase = true
    require_numbers   = true
    require_symbols   = false
    require_uppercase = true
  }

  # Configure how users recover their accounts.
  account_recovery_setting {
    # Use the verified email address for account recovery.
    recovery_mechanism {
      name     = "verified_email"
      priority = 1
    }
  }

  tags = {
    Name        = "${var.project}-${var.environment}-users"
    Environment = var.environment
  }
}

# Create the app client without a client secret and enable the supported auth flows.
resource "aws_cognito_user_pool_client" "web" {
  name         = "${var.project}-${var.environment}-web-client"
  user_pool_id = aws_cognito_user_pool.main.id

  generate_secret = false

  explicit_auth_flows = [
    "ALLOW_USER_PASSWORD_AUTH",
    "ALLOW_USER_SRP_AUTH",
    "ALLOW_REFRESH_TOKEN_AUTH",
  ]
}
