terraform {
  required_version = ">= 1.6"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = ">= 6.0, < 7.0"
    }
  }
}

provider "aws" {
  region = var.region

  default_tags {
    tags = {
      Proyecto  = "inivia"
      Ambiente  = var.ambiente
      Terraform = "true"
    }
  }
}

# CloudFront solo acepta certificados ACM creados en us-east-1.
provider "aws" {
  alias  = "us_east_1"
  region = "us-east-1"

  default_tags {
    tags = {
      Proyecto  = "inivia"
      Ambiente  = var.ambiente
      Terraform = "true"
    }
  }
}
