# Summary: Multi-AZ VPC, subnet routing, NAT egress, and AWS gateway endpoints.

# AWS Console steps
# 1. In VPC > Your VPCs, create a VPC only with var.vpc_cidr. Enable both DNS
#    resolution and DNS hostnames. Create and attach an internet gateway.
# 2. In Subnets, create one public and one private subnet in each selected
#    zone. For zero-based zone index i, use cidrsubnet(var.vpc_cidr, 8, i)
#    for public and cidrsubnet(var.vpc_cidr, 8, i + 10) for private.
#    Keep automatic public IPv4 assignment disabled on both subnet types.
# 3. Allocate a VPC Elastic IP for each public NAT gateway. Place one NAT
#    gateway in the first public subnet if single_nat_gateway is true,
#    otherwise place one in each public subnet. Wait for Available.
# 4. In Route Tables, associate all public subnets to the shared public table
#    and send 0.0.0.0/0 to the internet gateway. Associate each private subnet
#    to its own table and route 0.0.0.0/0 to the shared NAT or its zonal NAT.
# 5. In Endpoints, create S3 and DynamoDB gateway endpoints for var.region
#    and associate both with every private route table. Apply the tags below.

# Discover available zones in the selected region.
data "aws_availability_zones" "available" {
  state = "available"
}

# Select zones and determine how many NAT gateways to create.
locals {
  azs       = slice(data.aws_availability_zones.available.names, 0, var.az_count)
  nat_count = var.single_nat_gateway ? 1 : var.az_count
}

# Create the VPC and enable DNS resolution and hostnames.
resource "aws_vpc" "main" {
  cidr_block           = var.vpc_cidr
  enable_dns_support   = true
  enable_dns_hostnames = true

  tags = {
    Name = "${var.project}-${var.environment}-vpc"
  }
}

# Attach the internet gateway to the VPC.
resource "aws_internet_gateway" "main" {
  vpc_id = aws_vpc.main.id

  tags = {
    Name = "${var.project}-${var.environment}-igw"
  }
}

## Subnets ##
# Public  : sirf ALB aur NAT gateway
# Private : ECS tasks (frontend + backend)

# Allocate one public subnet per selected zone for the ALB and NAT.
resource "aws_subnet" "public" {
  count                   = var.az_count
  vpc_id                  = aws_vpc.main.id
  cidr_block              = cidrsubnet(var.vpc_cidr, 8, count.index)
  availability_zone       = local.azs[count.index]
  map_public_ip_on_launch = false

  tags = {
    Name = "${var.project}-${var.environment}-public-${local.azs[count.index]}"
    Tier = "public"
  }
}

# Allocate one private subnet per selected zone for ECS tasks.
resource "aws_subnet" "private" {
  count                   = var.az_count
  vpc_id                  = aws_vpc.main.id
  cidr_block              = cidrsubnet(var.vpc_cidr, 8, count.index + 10)
  availability_zone       = local.azs[count.index]
  map_public_ip_on_launch = false

  tags = {
    Name = "${var.project}-${var.environment}-private-${local.azs[count.index]}"
    Tier = "private"
  }
}

## NAT: private tasks ko outbound internet (ECR pull, Firebase, payment APIs) ##

# Allocate a public IP for each NAT gateway.
resource "aws_eip" "nat" {
  count  = local.nat_count
  domain = "vpc"

  tags = {
    Name = "${var.project}-${var.environment}-nat-eip-${count.index + 1}"
  }

  depends_on = [aws_internet_gateway.main]
}

# Create public NAT gateways for outbound private-subnet traffic.
resource "aws_nat_gateway" "main" {
  count         = local.nat_count
  allocation_id = aws_eip.nat[count.index].id
  subnet_id     = aws_subnet.public[count.index].id

  tags = {
    Name = "${var.project}-${var.environment}-nat-${count.index + 1}"
  }

  depends_on = [aws_internet_gateway.main]
}

## Route tables ##

# Create the shared routing table for the public subnets.
resource "aws_route_table" "public" {
  vpc_id = aws_vpc.main.id

  # Send public default traffic through the internet gateway.
  route {
    cidr_block = "0.0.0.0/0"
    gateway_id = aws_internet_gateway.main.id
  }

  tags = {
    Name = "${var.project}-${var.environment}-public-rt"
  }
}

# Associate each public subnet with the shared public route table.
resource "aws_route_table_association" "public" {
  count          = var.az_count
  subnet_id      = aws_subnet.public[count.index].id
  route_table_id = aws_route_table.public.id
}

# Create a private route table per selected zone.
resource "aws_route_table" "private" {
  count  = var.az_count
  vpc_id = aws_vpc.main.id

  # Send private default traffic through the shared or zone-local NAT gateway.
  route {
    cidr_block     = "0.0.0.0/0"
    nat_gateway_id = aws_nat_gateway.main[var.single_nat_gateway ? 0 : count.index].id
  }

  tags = {
    Name = "${var.project}-${var.environment}-private-rt-${count.index + 1}"
  }
}

# Associate each private subnet with its zone-specific route table.
resource "aws_route_table_association" "private" {
  count          = var.az_count
  subnet_id      = aws_subnet.private[count.index].id
  route_table_id = aws_route_table.private[count.index].id
}

## Gateway endpoints (free): S3 aur DynamoDB traffic NAT se nahi guzarta ##

# Route S3 traffic from private subnets through a gateway endpoint.
resource "aws_vpc_endpoint" "s3" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${var.region}.s3"
  vpc_endpoint_type = "Gateway"
  route_table_ids   = aws_route_table.private[*].id

  tags = {
    Name = "${var.project}-${var.environment}-s3-endpoint"
  }
}

# Route DynamoDB traffic from private subnets through a gateway endpoint.
resource "aws_vpc_endpoint" "dynamodb" {
  vpc_id            = aws_vpc.main.id
  service_name      = "com.amazonaws.${var.region}.dynamodb"
  vpc_endpoint_type = "Gateway"
  route_table_ids   = aws_route_table.private[*].id

  tags = {
    Name = "${var.project}-${var.environment}-dynamodb-endpoint"
  }
}
