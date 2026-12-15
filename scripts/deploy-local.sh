#!/usr/bin/env bash

set -euo pipefail


# # replacement script for deploy-local.ps1
ENDPOINT="${ENDPOINT:-http://192.168.1.33:4566}"
REGISTRY_HOST="${REGISTRY_HOST:-000000000000.dkr.ecr.us-east-1.localhost:4566}"

export REGISTRY_HOST
export ENDPOINT
export AWS_ACCESS_KEY_ID=test
export AWS_SECRET_ACCESS_KEY=test
export AWS_DEFAULT_REGION=us-east-1
export AWS_EC2_METADATA_DISABLED=true
export AWS_PROFILE=floci

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
INFRA_DIR="$PROJECT_ROOT/infra"

echo "Reading Terraform outputs..."

cd "$INFRA_DIR"

ECR_BACKEND_URL="$(terraform output -raw ecr_backend_url)"
ECR_FRONTEND_URL="$(terraform output -raw ecr_frontend_url)"
CLUSTER_NAME="$(terraform output -raw ecs_cluster_name)"
BACKEND_SERVICE="$(terraform output -raw backend_service_name)"
FRONTEND_SERVICE="$(terraform output -raw frontend_service_name)"
BACKEND_URL="$(terraform output -raw backend_url)"
FRONTEND_URL="$(terraform output -raw frontend_url)"
ALB_DNS="$(terraform output -raw alb_dns_name)"

BACKEND_IMAGE="${ECR_BACKEND_URL}:latest"
FRONTEND_IMAGE="${ECR_FRONTEND_URL}:latest"

echo "Logging into ECR..."

aws \
  --region "$AWS_DEFAULT_REGION" \
  --endpoint-url "$ENDPOINT" \
  ecr get-login-password \
| docker login \
  --username AWS \
  --password-stdin \
  "$REGISTRY_HOST"

echo "Building backend image..."

docker build \
  -t "$BACKEND_IMAGE" \
  "$PROJECT_ROOT/backend"

echo "Building frontend image..."

docker build \
  -t "$FRONTEND_IMAGE" \
  "$PROJECT_ROOT/frontend"

echo "Pushing backend image..."

docker push "$BACKEND_IMAGE"

echo "Pushing frontend image..."

docker push "$FRONTEND_IMAGE"

echo "Deploying backend..."

aws \
  --region "$AWS_DEFAULT_REGION" \
  --endpoint-url "$ENDPOINT" \
  ecs update-service \
  --cluster "$CLUSTER_NAME" \
  --service "$BACKEND_SERVICE" \
  --force-new-deployment

echo "Deploying frontend..."

aws \
  --region "$AWS_DEFAULT_REGION" \
  --endpoint-url "$ENDPOINT" \
  ecs update-service \
  --cluster "$CLUSTER_NAME" \
  --service "$FRONTEND_SERVICE" \
  --force-new-deployment

echo
echo "Deployment complete"
echo "ALB DNS      : $ALB_DNS"
echo "Backend URL  : $BACKEND_URL"
echo "Frontend URL : $FRONTEND_URL"
