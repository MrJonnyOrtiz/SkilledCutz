# Skilled Cutz Barbers Website

A modern, responsive barbershop website built with vanilla HTML, CSS, and JavaScript. Config-driven architecture for easy reuse across clients. Features a cinematic hero, asymmetric gallery, Leaflet map, scroll spy navigation, and serverless AWS deployment.

## 🌐 Live Demo

https://d1fgrvsr3enhcy.cloudfront.net

## ✨ Features

- **Config-Driven** - All client data in a single `config.js` file
- **Responsive Design** - Mobile-first with dark/light mode toggle
- **Cinematic Hero** - Full-bleed background with CSS zoom animation
- **Credibility Bar** - Partner badges and press mentions above the fold
- **Transparent Pricing** - Services with prices and durations
- **Asymmetric Gallery** - Responsive srcset images with parallax scroll
- **Interactive Map** - Leaflet integration with clickable marker for directions
- **Scroll Spy Navigation** - Active nav links highlight based on scroll position
- **Sticky Mobile CTA** - Fixed "Book Now" button on mobile after scrolling past hero
- **Local SEO** - Schema.org JSON-LD, geo coordinates, area served
- **Accessibility** - WCAG-compliant color contrast and semantic HTML

## 🛠️ Tech Stack

- HTML5, CSS3, JavaScript (ES6+)
- [Leaflet.js](https://leafletjs.com/) for maps
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/) (Playfair Display, Inter)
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
1. Minifies HTML, CSS, JavaScript, and config
2. Deploys CloudFormation stack (S3 + CloudFront)
3. Syncs assets to S3
4. Invalidates CloudFront cache
5. Outputs the live URL

### Local Preview

```bash
npx serve site
# Open http://localhost:3000
```

### Clean Up

```bash
aws cloudformation delete-stack --stack-name SkilledCutzDemo
```

## 📁 Project Structure

```
.
├── site/
│   ├── config.js              # Client data (services, hours, colors, fonts, etc.)
│   ├── index.html             # Template shell
│   ├── styles.css             # Design system (CSS variables)
│   ├── script.js              # Rendering engine (reads config.js)
│   ├── fonts/fontawesome/     # Icon fonts
│   └── images/
│       ├── logo.webp          # Brand logo
│       ├── danny.webp         # Hero background
│       ├── favicon.ico        # Browser icon
│       └── gallery/           # Responsive images (sm/md/full)
├── deploy-demo.sh             # Deployment script
├── template-demo.yaml         # CloudFormation template
├── README-template.md         # New client setup guide
├── requirements.md            # Project requirements
├── design.md                  # Design spec
└── tasks.md                   # Implementation checklist
```

## 🎨 Design

- **Colors**: Black (#171415), White (#FAFAFA), Gold (#d4af37)
- **Fonts**: Playfair Display (headings), Inter (body)
- **Dark nav/footer** in both light and dark modes
- **Gold accents** for CTAs and highlights (WCAG AAA compliant)

## 🔄 Reuse for New Clients

See [README-template.md](README-template.md) for the full guide. TL;DR:

1. Copy `site/` folder
2. Edit `config.js` (brand, colors, fonts, services, location, gallery, about)
3. Drop in images
4. Update HTML meta/schema
5. Deploy

## 📝 License

Crafted by [CloudRealm LLC](https://cloudrealmllc.com) for Skilled Cutz Barbers.
