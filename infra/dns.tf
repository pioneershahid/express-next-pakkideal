# Summary: Existing public Route 53 zone, ACM certificate validation, and ALB aliases.

# AWS Console steps
# 1. In Route 53 > Hosted zones, open the existing public zone matching
#    var.hosted_zone_name. Keep its registrar delegation in place.
# 2. In Certificate Manager in the ALB region, request a public certificate
#    for var.app_domain and add var.api_domain as an additional name.
#    Choose DNS validation and add the certificate Name tag.
# 3. In the hosted zone, publish the ACM-provided CNAME name and value for
#    each domain with TTL 60. Wait for Issued before configuring HTTPS.
# 4. After the ALB exists, create an A alias for each hostname in the same
#    hosted zone. Select Alias to Application and Classic Load Balancer,
#    the ALB region and the stack ALB. Enable Evaluate target health.
# The removed block only transfers legacy zone tracking out of Terraform state.

# Use the existing public zone so applying this stack does not create a duplicate
# zone or replace the domain's registrar delegation.
# Look up the existing public hosted zone by domain name.
data "aws_route53_zone" "main" {
  name         = var.hosted_zone_name
  private_zone = false
}

# Older state files managed this same zone as a resource. Keep the existing zone
# when transitioning to the data source above.
# Remove the legacy managed-zone address from Terraform state.
removed {
  from = aws_route53_zone.main

  # Preserve the hosted zone during the state transition.
  lifecycle {
    destroy = false
  }
}

############################################
# ACM Certificate
############################################
## ACM certificate (storefront + API ek hi cert mein) ##

# Request a DNS-validated certificate for both public hostnames.
resource "aws_acm_certificate" "main" {
  domain_name               = var.app_domain
  subject_alternative_names = [var.api_domain]
  validation_method         = "DNS"

  # Create the replacement certificate before retiring the previous one.
  lifecycle {
    create_before_destroy = true
  }

  tags = {
    Name = "${var.project}-${var.environment}-cert"
  }
}

############################################
# Certificate Validation Records
############################################
# Publish each ACM validation record in the existing zone.
resource "aws_route53_record" "cert_validation" {
  for_each = {
    for dvo in aws_acm_certificate.main.domain_validation_options : dvo.domain_name => {
      name   = dvo.resource_record_name
      record = dvo.resource_record_value
      type   = dvo.resource_record_type
    }
  }

  allow_overwrite = true
  zone_id         = data.aws_route53_zone.main.zone_id
  name            = each.value.name
  type            = each.value.type
  ttl             = 60
  records         = [each.value.record]
}

# Wait for ACM validation before the listener uses the certificate.
resource "aws_acm_certificate_validation" "main" {
  certificate_arn         = aws_acm_certificate.main.arn
  validation_record_fqdns = [for r in aws_route53_record.cert_validation : r.fqdn]
}

############################################
# App DNS Record
############################################
## Public records: dono hostnames ALB ko point karte hain ##

# Publish the app hostname as an A alias.
resource "aws_route53_record" "app" {
  zone_id = data.aws_route53_zone.main.zone_id
  name    = var.app_domain
  type    = "A"

  # Point the app alias at the ALB and evaluate target health.
  alias {
    name                   = aws_lb.main.dns_name
    zone_id                = aws_lb.main.zone_id
    evaluate_target_health = true
  }
}

############################################
# API DNS Record
############################################
# Publish the API hostname as an A alias.
resource "aws_route53_record" "api" {
  zone_id = data.aws_route53_zone.main.zone_id
  name    = var.api_domain
  type    = "A"

  # Point the API alias at the same ALB and evaluate target health.
  alias {
    name                   = aws_lb.main.dns_name
    zone_id                = aws_lb.main.zone_id
    evaluate_target_health = true
  }
}
