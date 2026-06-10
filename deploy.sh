#!/bin/bash
set -e

PROJECT_DIR="/home/dcc7a27c/Desktop/ProjectManagement"
cd "$PROJECT_DIR"

echo "=========================================="
echo "🚀 Starting AWS Deployment Process"
echo "=========================================="

# Step 1: Build Frontend
echo ""
echo "📦 Step 1: Building React Frontend..."
cd "$PROJECT_DIR/frontend"
npm install
npm run build
echo "✅ Frontend built successfully"

# Step 2: Package Backend for Lambda
echo ""
echo "📦 Step 2: Packaging Backend for Lambda..."
cd "$PROJECT_DIR/backend"

# Create deployment package directory
DEPLOY_DIR="$PROJECT_DIR/backend/deployment"
rm -rf "$DEPLOY_DIR"
mkdir -p "$DEPLOY_DIR"

# Copy app code
cp -r "$PROJECT_DIR/backend/app" "$DEPLOY_DIR/"

# Copy requirements and install dependencies
cp "$PROJECT_DIR/backend/requirements.txt" "$DEPLOY_DIR/"
cd "$DEPLOY_DIR"
pip install -r requirements.txt -t . --quiet
echo "✅ Backend dependencies packaged"

# Create Lambda handler wrapper if needed
if [ ! -f "$DEPLOY_DIR/app/main.py" ]; then
    echo "⚠️  app/main.py not found in deployment package"
fi

# Create ZIP file for Lambda
cd "$PROJECT_DIR/backend"
rm -f backend.zip
cd "$DEPLOY_DIR"
zip -r "$PROJECT_DIR/backend/backend.zip" . -q
cd "$PROJECT_DIR"
echo "✅ Backend packaged as backend.zip"

# Step 3: Deploy with Terraform
echo ""
echo "🔧 Step 3: Initializing and Deploying with Terraform..."
cd "$PROJECT_DIR/terraform"

# Initialize Terraform
terraform init

# Plan deployment
echo ""
echo "📋 Terraform Plan:"
terraform plan -out=tfplan

# Apply deployment
echo ""
echo "🚀 Applying Terraform Configuration..."
terraform apply tfplan

echo ""
echo "=========================================="
echo "✅ Deployment Complete!"
echo "=========================================="
echo ""
echo "📤 Outputs:"
terraform output
echo ""
echo "Your application is now deployed on AWS!"
