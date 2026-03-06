#!/bin/bash
# === Load environment variables from .env file if it exists ===
if [ -f .env ]; then
  echo "📝 Loading environment variables from .env file..."
  export $(grep -v '^#' .env | xargs)
fi

# === Configuration ===
STACK_NAME="${STACK_NAME:-SazonSite}"
REGION="${AWS_REGION:-us-east-1}"
DOMAIN_NAME="${DOMAIN_NAME:-sazonmnm.com}"
HOSTED_ZONE_ID="${HOSTED_ZONE_ID:-Z08696393961X54UOQ0Y1}"
CERTIFICATE_ARN="${CERTIFICATE_ARN:-arn:aws:acm:us-east-1:529376456722:certificate/4b61856e-bdf2-4135-b8c1-472b7644b99d}"
SITE_DIR="${SITE_DIR:-./site}"
MIN_DIR="${MIN_DIR:-./site-min}"
TEMPLATE_FILE="${TEMPLATE_FILE:-template.yaml}"

# === Step 1: Clean/minify target directory ===
echo "🔄 Cleaning and preparing minified site directory..."
rm -rf "$MIN_DIR"
mkdir -p "$MIN_DIR"

echo "🧼 Minifying styles.css..."
if command -v csso &> /dev/null; then
  csso "$SITE_DIR/styles.css" --output "$MIN_DIR/styles.css" || {
    echo "⚠️ Minification failed, copying original styles.css instead."
    cp "$SITE_DIR/styles.css" "$MIN_DIR/styles.css"
  }
else
  echo "⚠️ csso not found. Copying original styles.css instead."
  cp "$SITE_DIR/styles.css" "$MIN_DIR/styles.css"
fi

echo "🧼 Minifying index.html..."
if command -v html-minifier-terser &> /dev/null; then
  html-minifier-terser "$SITE_DIR/index.html" \
    --collapse-whitespace \
    --remove-comments \
    --remove-optional-tags \
    --minify-css true \
    --minify-js true \
    --output "$MIN_DIR/index.html" || {
      echo "⚠️ Minification failed, copying original index.html instead."
      cp "$SITE_DIR/index.html" "$MIN_DIR/index.html"
    }
else
  echo "⚠️ html-minifier-terser not found. Copying original index.html instead."
  cp "$SITE_DIR/index.html" "$MIN_DIR/index.html"
fi

echo "🧼 Minifying script.js..."
if command -v terser &> /dev/null; then
  terser "$SITE_DIR/script.js" --compress --mangle --output "$MIN_DIR/script.js" || {
    echo "⚠️ Minification failed, copying original script.js instead."
    cp "$SITE_DIR/script.js" "$MIN_DIR/script.js"
  }
else
  echo "⚠️ terser not found. Copying original script.js instead."
  cp "$SITE_DIR/script.js" "$MIN_DIR/script.js"
fi

# Copy assets
echo "📁 Copying other site assets..."
cp "$SITE_DIR"/*.ico "$MIN_DIR" 2>/dev/null

# Copy all directories (fonts, images, etc.)
echo "📁 Copying directories..."
for dir in "$SITE_DIR"/*/; do
  if [ -d "$dir" ]; then
    dirname=$(basename "$dir")
    echo "Copying directory: $dirname"
    mkdir -p "$MIN_DIR/$dirname"
    cp -r "$dir"/* "$MIN_DIR/$dirname/"
  fi
done

# Debug: Check what's actually in the directories
# echo "🔍 Debug: Contents of site directory:"
# ls -la "$SITE_DIR/"
# echo "🔍 Debug: Contents of site-min directory:"
# ls -la "$MIN_DIR/"
# echo "🔍 Debug: Looking for images directory:"
# ls -la "$SITE_DIR/images/" 2>/dev/null || echo "❌ No images directory found in $SITE_DIR"

# === Step 2: Build SAM ===
echo "🔨 Building SAM template..."
sam build

# === Step 3: Deploy SAM stack ===
echo "🚀 Deploying with SAM..."
sam deploy \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --capabilities CAPABILITY_IAM \
  --no-fail-on-empty-changeset \
  --parameter-overrides \
    DomainName="$DOMAIN_NAME" \
    HostedZoneId="$HOSTED_ZONE_ID" \
    CertificateArn="$CERTIFICATE_ARN" || {
    echo "❌ Deployment failed. Please check the error messages above."
    exit 1
  }

# === Step 4: Sync to S3 ===
echo "☁️ Uploading site to S3..."
aws s3 sync "$MIN_DIR" "s3://$DOMAIN_NAME" --delete

# === Step 5: Set correct content types ===
echo "🔤 Setting correct content types..."

# CSS files
find "$MIN_DIR" -name "*.css" -type f | while read -r file; do
  relative_path=${file#"$MIN_DIR/"}
  aws s3 cp "$file" "s3://$DOMAIN_NAME/$relative_path" --content-type "text/css"
done

# Font files
find "$MIN_DIR" -name "*.woff2" -type f | while read -r file; do
  relative_path=${file#"$MIN_DIR/"}
  aws s3 cp "$file" "s3://$DOMAIN_NAME/$relative_path" --content-type "font/woff2"
done

find "$MIN_DIR" -name "*.woff" -type f | while read -r file; do
  relative_path=${file#"$MIN_DIR/"}
  aws s3 cp "$file" "s3://$DOMAIN_NAME/$relative_path" --content-type "font/woff"
done

# Image files
find "$MIN_DIR" -name "*.webp" -type f | while read -r file; do
  relative_path=${file#"$MIN_DIR/"}
  aws s3 cp "$file" "s3://$DOMAIN_NAME/$relative_path" --content-type "image/webp"
done

find "$MIN_DIR" -name "*.jpg" -type f | while read -r file; do
  relative_path=${file#"$MIN_DIR/"}
  aws s3 cp "$file" "s3://$DOMAIN_NAME/$relative_path" --content-type "image/jpeg"
done

find "$MIN_DIR" -name "*.png" -type f | while read -r file; do
  relative_path=${file#"$MIN_DIR/"}
  aws s3 cp "$file" "s3://$DOMAIN_NAME/$relative_path" --content-type "image/png"
done

# === Step 6: Output CloudFront domain ===
echo "🌐 Retrieving CloudFront domain..."
CF_DOMAIN=$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='WebsiteURL'].OutputValue" \
  --output text)

# === Step 6: Invalidate CloudFront cache ===
echo "🔄 Retrieving CloudFront distribution ID..."
CF_DIST_ID=$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" \
  --output text)

if [ -z "$CF_DIST_ID" ] || [ "$CF_DIST_ID" = "None" ]; then
  echo "⚠️ CloudFront Distribution ID not found in stack outputs."
  echo "⚠️ Getting distribution ID directly..."
  
  # Alternative way to get the distribution ID
  CF_DIST_ID=$(aws cloudfront list-distributions \
    --query "DistributionList.Items[?contains(Aliases.Items, '${DOMAIN_NAME}')].Id" \
    --output text)
    
  if [ -z "$CF_DIST_ID" ]; then
    echo "❌ Could not find CloudFront distribution ID. Skipping invalidation."
  else
    echo "✅ Found distribution ID: $CF_DIST_ID"
  fi
fi

if [ -n "$CF_DIST_ID" ]; then
  echo "🧹 Invalidating CloudFront cache..."
  aws cloudfront create-invalidation \
    --distribution-id "$CF_DIST_ID" \
    --paths "/*"
fi

echo "✅ Site is live at: ${CF_DOMAIN}"