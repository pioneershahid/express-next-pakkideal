param(
    [string]$Endpoint = "http://192.168.1.33:4566",
    [string]$StateBucket = "dp-express-next-tasks",
    [switch]$Apply
)

$ErrorActionPreference = "Stop"

$env:AWS_ACCESS_KEY_ID = "test"
$env:AWS_SECRET_ACCESS_KEY = "test"
$env:AWS_DEFAULT_REGION = "us-east-1"
$env:AWS_EC2_METADATA_DISABLED = "true"
$env:AWS_ENDPOINT_URL = $Endpoint
$env:AWS_ENDPOINT_URL_S3 = $Endpoint

$projectRoot = Split-Path -Parent $PSScriptRoot
$infraDir = Join-Path $projectRoot "infra"
$env:TF_DATA_DIR = Join-Path $infraDir ".terraform-floci"

& aws --region $env:AWS_DEFAULT_REGION --endpoint-url $Endpoint s3api head-bucket --bucket $StateBucket *> $null
if ($LASTEXITCODE -ne 0) {
    & aws --region $env:AWS_DEFAULT_REGION --endpoint-url $Endpoint s3api create-bucket --bucket $StateBucket
    if ($LASTEXITCODE -ne 0) {
        throw "Unable to create Terraform state bucket."
    }
}

Push-Location $infraDir
try {
    & terraform.exe init -reconfigure "-backend-config=backend.floci.hcl" "-backend-config=bucket=$StateBucket" -input=false
    if ($LASTEXITCODE -ne 0) {
        throw "Terraform init failed."
    }

    & terraform.exe plan "-var-file=floci.tfvars" "-out=floci.tfplan" -input=false
    if ($LASTEXITCODE -ne 0) {
        throw "Terraform plan failed."
    }

    if ($Apply) {
        & terraform.exe apply -input=false floci.tfplan
        if ($LASTEXITCODE -ne 0) {
            throw "Terraform apply failed."
        }
    }
} finally {
    Pop-Location
}
