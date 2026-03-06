#!/bin/bash

# === Configuration ===
BUCKET_NAME="sazon-site-assets"
SITE_DIR="./site"
MIN_DIR="./site-min"

# === Step 1: Clean/minify target directory ===
echo "🔄 Preparing minified site directory..."
rm -rf "$MIN_DIR"
mkdir -p "$MIN_DIR"

echo "🧼 Minifying styles.css..."
if command -v csso &> /dev/null; then
  csso "$SITE_DIR/styles.css" --output "$MIN_DIR/styles.css" || cp "$SITE_DIR/styles.css" "$MIN_DIR/styles.css"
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
    --output "$MIN_DIR/index.html" || cp "$SITE_DIR/index.html" "$MIN_DIR/index.html"
else
  echo "⚠️ html-minifier-terser not found. Copying original index.html instead."
  cp "$SITE_DIR/index.html" "$MIN_DIR/index.html"
fi

# Copy other static assets
echo "📁 Copying other assets..."
cp "$SITE_DIR"/*.{ico,jpg,webp,png,js} "$MIN_DIR" 2>/dev/null

# === Step 2: Sync to S3 ===
echo "☁️ Uploading site to S3..."
aws s3 sync "$MIN_DIR" "s3://$BUCKET_NAME" --delete

# === Step 3: Invalidate CloudFront cache ===
echo "🔄 Invalidating CloudFront cache..."
CF_DIST_ID="E17UEJ4NW3BVAL" # Replace with your actual CloudFront distribution ID
aws cloudfront create-invalidation \
  --distribution-id "$CF_DIST_ID" \
  --paths "/*"

echo "✅ Content updated and cache invalidated."