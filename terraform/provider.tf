terraform {
  required_version = ">= 1.0"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
    random = {
      source  = "hashicorp/random"
      version = "~> 3.1"
    }
  }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "SolarGrid Solutions Website"
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}

# Additional provider for CloudFront (requires us-east-1 for certificates)
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Project     = "SolarGrid Solutions Website"
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}

