set -euo pipefail
cd "$(dirname "$0")"
tar -xzf source.tgz
export AWS_ACCESS_KEY_ID=test AWS_SECRET_ACCESS_KEY=test AWS_DEFAULT_REGION=us-east-1 AWS_EC2_METADATA_DISABLED=true
endpoint=http://127.0.0.1:4566
registry=000000000000.dkr.ecr.us-east-1.localhost:4566
aws --endpoint-url "$endpoint" ecr get-login-password | docker login --username AWS --password-stdin "$registry"
docker build -t "$registry/tasks-dev-frontend:latest" frontend
docker push "$registry/tasks-dev-frontend:latest"
aws --endpoint-url "$endpoint" ecs update-service --cluster tasks-dev-ecs-cluster --service tasks-dev-frontend --force-new-deployment --query 'service.{name:serviceName,desired:desiredCount,running:runningCount}'
