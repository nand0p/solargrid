# Terraform Infrastructure for SolarGrid Solutions Website

This directory contains Terraform configuration files to deploy the SolarGrid Solutions website infrastructure on AWS. The infrastructure includes S3 static website hosting with optional CloudFront CDN distribution.

## 🏗️ Architecture Overview

### Components
- **S3 Bucket**: Static website hosting with proper security configurations
- **CloudFront Distribution**: Global CDN for fast content delivery (optional)
- **Origin Access Control**: Secure access from CloudFront to S3
- **Route53 Records**: DNS configuration for custom domains (optional)
- **Access Logging**: S3 and CloudFront access logs (optional)

### Security Features
- S3 bucket public access blocked (access only through CloudFront)
- Server-side encryption enabled
- HTTPS enforcement
- Origin Access Control for secure CloudFront-S3 communication

## 📋 Prerequisites

1. **AWS CLI** configured with appropriate credentials
   ```bash
   aws configure
   ```

2. **Terraform** installed (version >= 1.0)
   ```bash
   # macOS
   brew install terraform
   
   # Linux
   wget https://releases.hashicorp.com/terraform/1.6.0/terraform_1.6.0_linux_amd64.zip
   unzip terraform_1.6.0_linux_amd64.zip
   sudo mv terraform /usr/local/bin/
   ```

3. **AWS Permissions** - Your AWS user/role needs the following permissions:
   - S3: Full access to create and manage buckets
   - CloudFront: Full access to create and manage distributions
   - Route53: Access to manage DNS records (if using custom domain)
   - ACM: Access to SSL certificates (if using custom domain)

## 🚀 Quick Start

### 1. Configure Variables
```bash
# Copy the example variables file
cp terraform.tfvars.example terraform.tfvars

# Edit the variables file with your specific configuration
nano terraform.tfvars
```

### 2. Initialize Terraform
```bash
terraform init
```

### 3. Plan Deployment
```bash
terraform plan
```

### 4. Deploy Infrastructure
```bash
terraform apply
```

### 5. Build and Upload Website
```bash
# Build the React application
cd ..
npm run build

# Upload to S3 (use the bucket name from terraform output)
aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete

# Invalidate CloudFront cache (if CloudFront is enabled)
aws cloudfront create-invalidation --distribution-id YOUR-DISTRIBUTION-ID --paths "/*"
```

## ⚙️ Configuration Options

### Basic Configuration
```hcl
# terraform.tfvars
aws_region = "us-west-2"
environment = "production"
project_name = "solargrid-solutions"
enable_cloudfront = true
```

### Custom Domain Configuration
```hcl
# terraform.tfvars
domain_name = "www.solargridsolutions.com"
certificate_arn = "arn:aws:acm:us-east-1:123456789012:certificate/..."
route53_zone_id = "Z1234567890123"
```

### Advanced Configuration
```hcl
# terraform.tfvars
cloudfront_price_class = "PriceClass_All"
enable_logging = true
enable_versioning = true
force_destroy = false
```

## 📊 Variables Reference

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `aws_region` | string | `us-west-2` | AWS region for resources |
| `environment` | string | `production` | Environment name |
| `project_name` | string | `solargrid-solutions` | Project name |
| `enable_cloudfront` | bool | `true` | Enable CloudFront distribution |
| `domain_name` | string | `""` | Custom domain name |
| `certificate_arn` | string | `""` | SSL certificate ARN |
| `route53_zone_id` | string | `""` | Route53 hosted zone ID |
| `enable_versioning` | bool | `true` | Enable S3 versioning |
| `enable_logging` | bool | `true` | Enable access logging |
| `cloudfront_price_class` | string | `PriceClass_100` | CloudFront price class |
| `force_destroy` | bool | `false` | Force destroy S3 buckets |

## 🌐 Deployment Scenarios

### Scenario 1: Basic Deployment (CloudFront + S3)
```bash
# terraform.tfvars
enable_cloudfront = true
enable_logging = true
```

**Result**: Website accessible via CloudFront URL with global CDN

### Scenario 2: S3-Only Deployment
```bash
# terraform.tfvars
enable_cloudfront = false
```

**Result**: Website accessible via S3 website endpoint (HTTP only)

### Scenario 3: Custom Domain with SSL
```bash
# terraform.tfvars
domain_name = "www.solargridsolutions.com"
certificate_arn = "arn:aws:acm:us-east-1:123456789012:certificate/..."
route53_zone_id = "Z1234567890123"
enable_cloudfront = true
```

**Result**: Website accessible via custom domain with SSL certificate

## 📤 Outputs

After successful deployment, Terraform provides the following outputs:

- `website_url`: Primary website URL
- `s3_bucket_name`: S3 bucket name for file uploads
- `cloudfront_distribution_id`: CloudFront distribution ID for cache invalidation
- `upload_instructions`: Commands for uploading website files

## 🔄 Deployment Workflow

### Initial Deployment
1. Configure variables in `terraform.tfvars`
2. Run `terraform init`
3. Run `terraform plan` to review changes
4. Run `terraform apply` to create infrastructure
5. Build website with `npm run build`
6. Upload files using AWS CLI or provided commands

### Updates and Maintenance
1. **Website Updates**: Build and upload new files, invalidate CloudFront cache
2. **Infrastructure Updates**: Modify variables, run `terraform plan` and `terraform apply`
3. **Monitoring**: Check CloudWatch metrics and access logs

### SSL Certificate Setup (Custom Domain)
1. **Request Certificate**: Use AWS Certificate Manager in `us-east-1` region
2. **Validate Domain**: Complete DNS or email validation
3. **Update Variables**: Add certificate ARN to `terraform.tfvars`
4. **Deploy**: Run `terraform apply` to update CloudFront configuration

## 🔧 Troubleshooting

### Common Issues

**Issue**: CloudFront distribution takes long to deploy
- **Solution**: CloudFront deployments typically take 15-20 minutes

**Issue**: Custom domain not working
- **Solution**: Verify certificate is in `us-east-1` region and domain is validated

**Issue**: S3 bucket already exists
- **Solution**: Choose a different `project_name` or add random suffix

**Issue**: Access denied errors
- **Solution**: Check AWS permissions and bucket policies

### Useful Commands
```bash
# Check Terraform state
terraform show

# Refresh state
terraform refresh

# Destroy infrastructure
terraform destroy

# Format Terraform files
terraform fmt

# Validate configuration
terraform validate
```

## 💰 Cost Estimation

### Monthly Costs (approximate)
- **S3 Storage**: $0.023 per GB
- **S3 Requests**: $0.0004 per 1,000 requests
- **CloudFront**: $0.085 per GB (first 10 TB)
- **Route53**: $0.50 per hosted zone

### Cost Optimization
- Use `PriceClass_100` for CloudFront (covers US, Canada, Europe)
- Enable S3 lifecycle policies for log retention
- Monitor usage with AWS Cost Explorer

## 🔒 Security Best Practices

1. **S3 Security**
   - Public access blocked
   - Server-side encryption enabled
   - Versioning enabled for data protection

2. **CloudFront Security**
   - HTTPS enforcement
   - Origin Access Control
   - Security headers configuration

3. **Access Control**
   - Least privilege IAM policies
   - Regular access review
   - CloudTrail logging enabled

## 📚 Additional Resources

- [AWS S3 Static Website Hosting](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [CloudFront Documentation](https://docs.aws.amazon.com/cloudfront/)
- [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs)
- [AWS Certificate Manager](https://docs.aws.amazon.com/acm/)

## 🤝 Support

For issues with the Terraform configuration:
1. Check the troubleshooting section above
2. Review AWS CloudFormation events for detailed error messages
3. Consult AWS documentation for service-specific issues
4. Contact the development team for infrastructure questions

