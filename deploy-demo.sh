#!/bin/bash

STACK_NAME="SkilledCutzDemo"
PROJECT_NAME="skilled-cutz"
REGION="us-east-1"
SITE_DIR="./site"
MIN_DIR="./site-min"

echo "🔄 Preparing minified site..."
rm -rf "$MIN_DIR"
mkdir -p "$MIN_DIR"

echo "🧼 Minifying files..."
if command -v csso &> /dev/null; then
  csso "$SITE_DIR/styles.css" --output "$MIN_DIR/styles.css" || cp "$SITE_DIR/styles.css" "$MIN_DIR/styles.css"
else
  cp "$SITE_DIR/styles.css" "$MIN_DIR/styles.css"
fi

if command -v html-minifier-terser &> /dev/null; then
  html-minifier-terser "$SITE_DIR/index.html" \
    --collapse-whitespace \
    --remove-comments \
    --minify-css true \
    --minify-js true \
    --output "$MIN_DIR/index.html" || cp "$SITE_DIR/index.html" "$MIN_DIR/index.html"
else
  cp "$SITE_DIR/index.html" "$MIN_DIR/index.html"
fi

if command -v terser &> /dev/null; then
  terser "$SITE_DIR/script.js" --compress --mangle --output "$MIN_DIR/script.js" || cp "$SITE_DIR/script.js" "$MIN_DIR/script.js"
  terser "$SITE_DIR/config.js" --compress --output "$MIN_DIR/config.js" || cp "$SITE_DIR/config.js" "$MIN_DIR/config.js"
else
  cp "$SITE_DIR/script.js" "$MIN_DIR/script.js"
  cp "$SITE_DIR/config.js" "$MIN_DIR/config.js"
fi

echo "📁 Copying assets..."
for dir in "$SITE_DIR"/*/; do
  if [ -d "$dir" ]; then
    dirname=$(basename "$dir")
    mkdir -p "$MIN_DIR/$dirname"
    cp -r "$dir"/* "$MIN_DIR/$dirname/"
  fi
done

echo "🚀 Deploying stack..."
aws cloudformation deploy \
  --template-file template-demo.yaml \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --parameter-overrides ProjectName="$PROJECT_NAME" \
  --no-fail-on-empty-changeset

echo "☁️ Getting bucket name..."
BUCKET_NAME=$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='BucketName'].OutputValue" \
  --output text)

echo "📤 Uploading to S3: $BUCKET_NAME"
aws s3 sync "$MIN_DIR" "s3://$BUCKET_NAME" --delete

echo "🔄 Invalidating CloudFront cache..."
CF_DIST_ID=$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='CloudFrontDistributionId'].OutputValue" \
  --output text)

aws cloudfront create-invalidation \
  --distribution-id "$CF_DIST_ID" \
  --paths "/*"

echo "🌐 Getting CloudFront URL..."
CF_URL=$(aws cloudformation describe-stacks \
  --stack-name "$STACK_NAME" \
  --region "$REGION" \
  --query "Stacks[0].Outputs[?OutputKey=='WebsiteURL'].OutputValue" \
  --output text)

echo ""
echo "✅ Demo site live at: https://$CF_URL"
