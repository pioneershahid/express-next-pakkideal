param(
    [string]$Endpoint = "http://192.168.1.33:4566",
    [string]$RegistryHost = "000000000000.dkr.ecr.us-east-1.localhost:4566"
)

$ErrorActionPreference = "Stop"

$env:AWS_ACCESS_KEY_ID = "test"
$env:AWS_SECRET_ACCESS_KEY = "test"
$env:AWS_DEFAULT_REGION = "us-east-1"
$env:AWS_EC2_METADATA_DISABLED = "true"

$projectRoot = Split-Path -Parent $PSScriptRoot
$infraDir = Join-Path $projectRoot "infra"

Push-Location $infraDir
try {
    $ecrBackendUrl = & terraform.exe output -raw ecr_backend_url
    $ecrFrontendUrl = & terraform.exe output -raw ecr_frontend_url
    $clusterName = & terraform.exe output -raw ecs_cluster_name
    $backendService = & terraform.exe output -raw backend_service_name
    $frontendService = & terraform.exe output -raw frontend_service_name
    $backendUrl = & terraform.exe output -raw backend_url
    $frontendUrl = & terraform.exe output -raw frontend_url
    $albDns = & terraform.exe output -raw alb_dns_name
} finally {
    Pop-Location
}

$backendImage = "${ecrBackendUrl}:latest"
$frontendImage = "${ecrFrontendUrl}:latest"

$password = & aws --region $env:AWS_DEFAULT_REGION --endpoint-url $Endpoint ecr get-login-password
if ($LASTEXITCODE -ne 0) {
    throw "Unable to obtain emulator ECR credentials."
}
$password | & docker login --username AWS --password-stdin $RegistryHost
if ($LASTEXITCODE -ne 0) {
    throw "Docker registry login failed. Check RegistryHost and Docker insecure-registry settings."
}

& docker build -t $backendImage (Join-Path $projectRoot "backend")
if ($LASTEXITCODE -ne 0) {
    throw "Backend image build failed."
}

& docker build -t $frontendImage (Join-Path $projectRoot "frontend")
if ($LASTEXITCODE -ne 0) {
    throw "Frontend image build failed."
}

& docker push $backendImage
if ($LASTEXITCODE -ne 0) {
    throw "Backend image push failed."
}

& docker push $frontendImage
if ($LASTEXITCODE -ne 0) {
    throw "Frontend image push failed."
}

& aws --region $env:AWS_DEFAULT_REGION --endpoint-url $Endpoint ecs update-service `
    --cluster $clusterName `
    --service $backendService `
    --force-new-deployment
if ($LASTEXITCODE -ne 0) {
    throw "Backend ECS deployment failed."
}

& aws --region $env:AWS_DEFAULT_REGION --endpoint-url $Endpoint ecs update-service `
    --cluster $clusterName `
    --service $frontendService `
    --force-new-deployment
if ($LASTEXITCODE -ne 0) {
    throw "Frontend ECS deployment failed."
}

Write-Host "ALB DNS:      $albDns"
Write-Host "Backend URL:  $backendUrl"
Write-Host "Frontend URL: $frontendUrl"
