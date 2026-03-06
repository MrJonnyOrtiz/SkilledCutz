# Skilled Cutz Barbers Site

This is a site for the Skilled Cutz Barbers barber shop, built as a one-page responsive static site using HTML, CSS, and a serverless AWS architecture. It includes a custom favicon, social sharing metadata (`og:image`), and a mobile-first navigation design.

---

## 🌐 Project Structure

site/
├── index.html # Main landing page
├── styles.css # Centralized style definitions
├── favicon.ico # Custom site icon
├── sazon-og-image.jpg # Social preview image
├── _.jpg, _.webp # Menu and brand images

---

## 🚀 Deployment Workflow (Production Deployment)

### Prerequisites

Ensure the following tools are installed and configured:

- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html)
- [AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [`html-minifier-terser`](https://www.npmjs.com/package/html-minifier-terser) and [`csso-cli`](https://www.npmjs.com/package/csso-cli) via `npm`:
   ```bash
   npm install -g html-minifier-terser csso-cli
   ```

For website content changes, run `./update-content.sh`. NOT YET WORKING
This script will:
• Minify index.html and styles.css
• Copy all assets into a site-min folder
• Sync minified assets to the S3 bucket

For template.yaml changes, run `./deploy-site.sh`.
This script will:
• Minify index.html and styles.css
• Copy all assets into a site-min folder
• Deploy your SAM stack with template.yaml
• Sync minified assets to the S3 bucket
• Output the CloudFront distribution URL

After deployment, your site will be live at https://sazonmnm.com (and https://www.sazonmnm.com) using a fully managed CloudFront distribution, validated ACM certificate, and Route 53 DNS.

This deployment template provisions everything for a custom domain automatically, including the ACM certificate, Route 53 records, CloudFront distribution, and S3 bucket.

To delete this stack `sam delete --stack-name SazonSite`

Crafted by CloudRealm LLC for Skilled Cutz Barbers.
