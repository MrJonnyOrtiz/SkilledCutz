# Skilled Cutz Barbers Website

A modern, responsive barbershop website built with vanilla HTML, CSS, and JavaScript. Features a Leaflet map integration, scroll spy navigation, and serverless AWS deployment.

## 🌐 Live Demo

https://d1p5qhdf1e76qm.cloudfront.net

## ✨ Features

- **Responsive Design** - Mobile-first approach with dark/light mode toggle
- **Interactive Map** - Leaflet integration with clickable marker for directions
- **Scroll Spy Navigation** - Active nav links highlight based on scroll position
- **Service Listings** - 6 barber services with durations
- **Location & Hours** - Complete contact info and business hours
- **Social Integration** - Instagram and Square booking links
- **Accessibility** - WCAG-compliant color contrast and semantic HTML

## 🛠️ Tech Stack

- HTML5, CSS3, JavaScript (ES6+)
- [Leaflet.js](https://leafletjs.com/) for maps
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) (Playfair Display, Quicksand)
- AWS CloudFront + S3 for hosting

## 🚀 Deployment

### Prerequisites

- [AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/install-cliv2.html)
- [html-minifier-terser](https://www.npmjs.com/package/html-minifier-terser)
- [csso-cli](https://www.npmjs.com/package/csso-cli)
- [terser](https://www.npmjs.com/package/terser)

```bash
npm install -g html-minifier-terser csso-cli terser
```

### Deploy to CloudFront

```bash
./deploy-demo.sh
```

This script:
1. Minifies HTML, CSS, and JavaScript
2. Deploys CloudFormation stack (S3 + CloudFront)
3. Syncs assets to S3
4. Invalidates CloudFront cache
5. Outputs the live URL

### Clean Up

```bash
aws cloudformation delete-stack --stack-name SkilledCutzDemo
```

## 📁 Project Structure

```
.
├── site/
│   ├── fonts/fontawesome/     # Icon fonts
│   ├── images/                # Logo, favicon, photos
│   ├── index.html             # Main HTML
│   ├── styles.css             # Styles with CSS variables
│   └── script.js              # Vanilla JS (no frameworks)
├── deploy-demo.sh             # Deployment script
├── template-demo.yaml         # CloudFormation template
├── template.yaml              # Custom domain template
└── .env.example               # Environment variables template
```

## 🎨 Design

- **Colors**: Black (#171415), White (#FAFAFA), Gold (#d4af37)
- **Fonts**: Playfair Display (headings), Quicksand (body)
- **Dark nav bar** in both light and dark modes
- **Gold accents** for links and highlights (WCAG AAA compliant)

## 📝 License

Crafted by [CloudRealm LLC](https://cloudrealmllc.com) for Skilled Cutz Barbers.
