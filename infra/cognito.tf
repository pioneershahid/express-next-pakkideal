# Summary: Cognito user directory and app client for email sign-in.

# AWS Console steps
# 1. In Amazon Cognito > User pools, choose Create user pool. Select Single-page
#    application for a public client. Name the client <project>-<environment>-web-client
#    and select Email as the sign-in identifier. Keep additional required
#    attributes unset to match the Terraform schema.
# 2. Set the pool name to <project>-<environment>-users where the console
#    exposes it. Review wizard defaults before creation, especially the
#    required attributes, sign-in identifier and managed login settings.
#    This stack uses direct authentication flows. If the wizard requires
#    settings beyond the configuration, use Terraform for an exact match.
# 3. Under Authentication, edit the password policy. Set minimum length to 8
#    and require lowercase, uppercase and numbers. Clear the symbol requirement.
# 4. Under Sign-up, enable automatic email verification. Under Authentication
#    > Sign-in, enable self-service account recovery by verified email only.
# 5. Add the Name and Environment tags and the provider defaults in main.tf.
# 6. Under Applications > App clients, select the public client. Enable
#    password, SRP and refresh-token authentication flows using the list below.
#    Clear other explicit flows if the wizard enabled them.
# 7. For console-created resources, initialize the intended backend before
#    importing. Replace the placeholders in these commands with actual IDs:
#    terraform import aws_cognito_user_pool.main POOL_ID
#    terraform import aws_cognito_user_pool_client.web POOL_ID/CLIENT_ID
#    Run terraform plan to review drift before applying.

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

# Admin membership must be assigned explicitly by an authorized operator.
resource "aws_cognito_user_group" "marketplace_admin" {
  name         = "marketplace-admin"
  user_pool_id = aws_cognito_user_pool.main.id
  description  = "Marketplace report and dispute moderators"
}
