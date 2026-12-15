#!/usr/bin/env bash

set -euo pipefail

ENDPOINT="${1:-http://192.168.1.33:4566}"
STATE_BUCKET="${STATE_BUCKET:-dp-express-next-tasks}"
APPLY="${APPLY:-false}"

#APPLY=true ./scripts/deploy-infra.sh
#export APPLY=true
#./scripts/deploy-infra.sh
#export ENDPOINT=http://192.168.1.33:4566
export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1
export AWS_EC2_METADATA_DISABLED=true
export AWS_ENDPOINT_URL="$ENDPOINT"
export AWS_ENDPOINT_URL_S3="$ENDPOINT"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
INFRA_DIR="$PROJECT_ROOT/infra"
export TF_DATA_DIR="$INFRA_DIR/.terraform-floci"

echo "Checking Terraform state bucket..."

if ! aws \
    --region "$AWS_DEFAULT_REGION" \
    --endpoint-url "$ENDPOINT" \
    s3api head-bucket \
    --bucket "$STATE_BUCKET" >/dev/null 2>&1; then

    echo "Creating state bucket..."

    aws \
      --region "$AWS_DEFAULT_REGION" \
      --endpoint-url "$ENDPOINT" \
      s3api create-bucket \
      --bucket "$STATE_BUCKET"
fi

cd "$INFRA_DIR"

echo "Initializing Terraform..."

terraform init \
  -reconfigure \
  -backend-config=backend.floci.hcl \
  -backend-config="bucket=$STATE_BUCKET" \
  -input=false

echo "Running Terraform plan..."

terraform plan \
  -var-file=floci.tfvars \
  -out=floci.tfplan \
  -input=false

if [[ "$APPLY" == "true" ]]; then

    echo "Running Terraform apply..."

    terraform apply -input=false floci.tfplan
fi

echo
echo "Terraform complete"
