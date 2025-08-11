# S3 bucket outputs
output "s3_bucket_name" {
  description = "Name of the S3 bucket hosting the website"
  value       = aws_s3_bucket.website.bucket
}

output "s3_bucket_arn" {
  description = "ARN of the S3 bucket hosting the website"
  value       = aws_s3_bucket.website.arn
}

output "s3_bucket_domain_name" {
  description = "Domain name of the S3 bucket"
  value       = aws_s3_bucket.website.bucket_domain_name
}

output "s3_bucket_regional_domain_name" {
  description = "Regional domain name of the S3 bucket"
  value       = aws_s3_bucket.website.bucket_regional_domain_name
}

output "s3_website_endpoint" {
  description = "S3 website endpoint"
  value       = aws_s3_bucket_website_configuration.website.website_endpoint
}

# CloudFront outputs
output "cloudfront_distribution_id" {
  description = "ID of the CloudFront distribution"
  value       = var.enable_cloudfront ? aws_cloudfront_distribution.website[0].id : null
}

output "cloudfront_distribution_arn" {
  description = "ARN of the CloudFront distribution"
  value       = var.enable_cloudfront ? aws_cloudfront_distribution.website[0].arn : null
}

output "cloudfront_domain_name" {
  description = "Domain name of the CloudFront distribution"
  value       = var.enable_cloudfront ? aws_cloudfront_distribution.website[0].domain_name : null
}

output "cloudfront_hosted_zone_id" {
  description = "Hosted zone ID of the CloudFront distribution"
  value       = var.enable_cloudfront ? aws_cloudfront_distribution.website[0].hosted_zone_id : null
}

# Website URLs
output "website_url" {
  description = "URL of the website"
  value = var.domain_name != "" ? (
    var.enable_cloudfront ? "https://${var.domain_name}" : "http://${aws_s3_bucket_website_configuration.website.website_endpoint}"
  ) : (
    var.enable_cloudfront ? "https://${aws_cloudfront_distribution.website[0].domain_name}" : "http://${aws_s3_bucket_website_configuration.website.website_endpoint}"
  )
}

output "website_url_s3" {
  description = "Direct S3 website URL (without CloudFront)"
  value       = "http://${aws_s3_bucket_website_configuration.website.website_endpoint}"
}

output "website_url_cloudfront" {
  description = "CloudFront distribution URL"
  value       = var.enable_cloudfront ? "https://${aws_cloudfront_distribution.website[0].domain_name}" : null
}

# Logging outputs
output "logs_bucket_name" {
  description = "Name of the S3 bucket for access logs"
  value       = var.enable_logging ? aws_s3_bucket.logs[0].bucket : null
}

output "logs_bucket_arn" {
  description = "ARN of the S3 bucket for access logs"
  value       = var.enable_logging ? aws_s3_bucket.logs[0].arn : null
}

# Route53 outputs
output "route53_record_name" {
  description = "Name of the Route53 record"
  value       = var.domain_name != "" && var.route53_zone_id != "" && var.enable_cloudfront ? aws_route53_record.website[0].name : null
}

output "route53_record_fqdn" {
  description = "FQDN of the Route53 record"
  value       = var.domain_name != "" && var.route53_zone_id != "" && var.enable_cloudfront ? aws_route53_record.website[0].fqdn : null
}

# Deployment information
output "deployment_info" {
  description = "Information about the deployment"
  value = {
    environment        = var.environment
    project_name      = var.project_name
    aws_region        = var.aws_region
    cloudfront_enabled = var.enable_cloudfront
    custom_domain     = var.domain_name != "" ? var.domain_name : null
    logging_enabled   = var.enable_logging
    versioning_enabled = var.enable_versioning
  }
}

# Upload instructions
output "upload_instructions" {
  description = "Instructions for uploading website files"
  value = {
    build_command = "npm run build"
    upload_command = "aws s3 sync dist/ s3://${aws_s3_bucket.website.bucket} --delete"
    invalidate_command = var.enable_cloudfront ? "aws cloudfront create-invalidation --distribution-id ${aws_cloudfront_distribution.website[0].id} --paths '/*'" : null
  }
}

