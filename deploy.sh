#!/bin/bash

# SolarGrid Solutions Website Deployment Script
# This script automates the deployment of the website infrastructure and content

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check if AWS CLI is installed
    if ! command_exists aws; then
        print_error "AWS CLI is not installed. Please install it first."
        exit 1
    fi
    
    # Check if Terraform is installed
    if ! command_exists terraform; then
        print_error "Terraform is not installed. Please install it first."
        exit 1
    fi
    
    # Check if Node.js is installed
    if ! command_exists node; then
        print_error "Node.js is not installed. Please install it first."
        exit 1
    fi
    
    # Check if npm/pnpm is installed
    if ! command_exists npm && ! command_exists pnpm; then
        print_error "npm or pnpm is not installed. Please install Node.js first."
        exit 1
    fi
    
    # Check AWS credentials
    if ! aws sts get-caller-identity >/dev/null 2>&1; then
        print_error "AWS credentials not configured. Please run 'aws configure' first."
        exit 1
    fi
    
    print_success "All prerequisites met!"
}

# Function to initialize Terraform
init_terraform() {
    print_status "Initializing Terraform..."
    cd terraform
    
    if [ ! -f "terraform.tfvars" ]; then
        print_warning "terraform.tfvars not found. Creating from example..."
        cp terraform.tfvars.example terraform.tfvars
        print_warning "Please edit terraform/terraform.tfvars with your configuration before proceeding."
        read -p "Press Enter to continue after editing terraform.tfvars..."
    fi
    
    terraform init
    print_success "Terraform initialized!"
    cd ..
}

# Function to plan Terraform deployment
plan_terraform() {
    print_status "Planning Terraform deployment..."
    cd terraform
    terraform plan -out=tfplan
    print_success "Terraform plan created!"
    cd ..
}

# Function to apply Terraform configuration
apply_terraform() {
    print_status "Applying Terraform configuration..."
    cd terraform
    terraform apply tfplan
    print_success "Infrastructure deployed!"
    cd ..
}

# Function to build the website
build_website() {
    print_status "Building website..."
    
    # Install dependencies if node_modules doesn't exist
    if [ ! -d "node_modules" ]; then
        print_status "Installing dependencies..."
        if command_exists pnpm; then
            pnpm install
        else
            npm install
        fi
    fi
    
    # Build the website
    if command_exists pnpm; then
        pnpm run build
    else
        npm run build
    fi
    
    print_success "Website built successfully!"
}

# Function to upload website to S3
upload_website() {
    print_status "Uploading website to S3..."
    cd terraform
    
    # Get S3 bucket name from Terraform output
    BUCKET_NAME=$(terraform output -raw s3_bucket_name)
    
    if [ -z "$BUCKET_NAME" ]; then
        print_error "Could not get S3 bucket name from Terraform output"
        exit 1
    fi
    
    print_status "Uploading to bucket: $BUCKET_NAME"
    cd ..
    
    # Upload files to S3
    aws s3 sync dist/ s3://$BUCKET_NAME --delete --exclude "*.map"
    
    print_success "Website uploaded to S3!"
    
    # Invalidate CloudFront cache if CloudFront is enabled
    cd terraform
    DISTRIBUTION_ID=$(terraform output -raw cloudfront_distribution_id 2>/dev/null || echo "")
    
    if [ ! -z "$DISTRIBUTION_ID" ] && [ "$DISTRIBUTION_ID" != "null" ]; then
        print_status "Invalidating CloudFront cache..."
        aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*"
        print_success "CloudFront cache invalidated!"
    fi
    
    cd ..
}

# Function to display deployment information
show_deployment_info() {
    print_status "Deployment completed! Here's your website information:"
    cd terraform
    
    echo ""
    echo "=== Deployment Information ==="
    terraform output deployment_info
    
    echo ""
    echo "=== Website URLs ==="
    WEBSITE_URL=$(terraform output -raw website_url)
    echo "Primary URL: $WEBSITE_URL"
    
    S3_URL=$(terraform output -raw website_url_s3)
    echo "S3 Direct URL: $S3_URL"
    
    CLOUDFRONT_URL=$(terraform output -raw website_url_cloudfront 2>/dev/null || echo "Not enabled")
    if [ "$CLOUDFRONT_URL" != "Not enabled" ] && [ "$CLOUDFRONT_URL" != "null" ]; then
        echo "CloudFront URL: $CLOUDFRONT_URL"
    fi
    
    echo ""
    echo "=== Upload Instructions for Future Updates ==="
    terraform output upload_instructions
    
    cd ..
}

# Function to destroy infrastructure
destroy_infrastructure() {
    print_warning "This will destroy all infrastructure resources!"
    read -p "Are you sure you want to continue? (yes/no): " confirm
    
    if [ "$confirm" = "yes" ]; then
        print_status "Destroying infrastructure..."
        cd terraform
        terraform destroy
        print_success "Infrastructure destroyed!"
        cd ..
    else
        print_status "Destruction cancelled."
    fi
}

# Function to show help
show_help() {
    echo "SolarGrid Solutions Website Deployment Script"
    echo ""
    echo "Usage: $0 [COMMAND]"
    echo ""
    echo "Commands:"
    echo "  deploy     - Full deployment (infrastructure + website)"
    echo "  infra      - Deploy infrastructure only"
    echo "  website    - Build and upload website only"
    echo "  plan       - Show Terraform plan"
    echo "  destroy    - Destroy all infrastructure"
    echo "  status     - Show deployment status"
    echo "  help       - Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0 deploy          # Full deployment"
    echo "  $0 website         # Update website only"
    echo "  $0 plan            # Preview changes"
}

# Main script logic
case "${1:-deploy}" in
    "deploy")
        print_status "Starting full deployment..."
        check_prerequisites
        init_terraform
        plan_terraform
        apply_terraform
        build_website
        upload_website
        show_deployment_info
        ;;
    "infra")
        print_status "Deploying infrastructure only..."
        check_prerequisites
        init_terraform
        plan_terraform
        apply_terraform
        show_deployment_info
        ;;
    "website")
        print_status "Building and uploading website only..."
        check_prerequisites
        build_website
        upload_website
        ;;
    "plan")
        print_status "Showing Terraform plan..."
        check_prerequisites
        init_terraform
        plan_terraform
        ;;
    "destroy")
        destroy_infrastructure
        ;;
    "status")
        if [ -d "terraform" ] && [ -f "terraform/terraform.tfstate" ]; then
            cd terraform
            show_deployment_info
            cd ..
        else
            print_error "No deployment found. Run '$0 deploy' first."
        fi
        ;;
    "help"|"-h"|"--help")
        show_help
        ;;
    *)
        print_error "Unknown command: $1"
        show_help
        exit 1
        ;;
esac

