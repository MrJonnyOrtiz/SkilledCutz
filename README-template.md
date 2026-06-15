# Client Site Template — Setup Guide

## Quick Start (New Client in 3 Steps)

### 1. Copy the `site/` folder

```bash
cp -r site/ new-client-site/
```

### 2. Edit `config.js`

Open `config.js` and replace all values:

```js
const CONFIG = {
   brand: {
      name: "Client Name",             // Business name
      tagline: "Their Tagline Here.",   // Hero H1 text
      subtitle: "Neighborhood, City",   // Below tagline
      description: "SEO description.",  // Meta description
      url: "https://...",               // Canonical URL
      bookingUrl: "https://...",        // Booking link (Square, Booksy, etc.)
      logo: "./images/logo.webp",       // Swap file
      heroImage: "./images/hero.webp",  // Swap file
      favicon: "./images/favicon.ico",  // Swap file
   },
   fonts: {
      heading: "Playfair Display",      // Any Google Font
      body: "Inter",                    // Any Google Font
      googleUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600&display=swap",
   },
   colors: {
      primary: "#171415",    // Main dark color
      secondary: "#4a4547",  // Supporting color
      accent: "#d4af37",     // Highlight/CTA color
      bgMain: "#fafafa",     // Page background
      bgCard: "#fff",        // Card background
      textHeading: "#171415",
      textBody: "#2d2a2b",
   },
   services: [
      { title: "Service Name", description: "What it is.", price: "$XX", duration: "XX mins" },
      // ...add more
   ],
   location: { /* address, coordinates, phone, email, hours */ },
   social: { instagram: "https://..." },
   credibility: [
      { icon: "fa-solid fa-award", title: "Badge Title", subtitle: "Detail", url: null },
   ],
   gallery: [
      { alt: "Description", sm: "./images/gallery/name-sm.jpg", md: "./images/gallery/name-md.jpg", full: "./images/gallery/name-full.jpg", span: "tall" },
      // span: "tall" | "wide" | omit for normal
   ],
   about: [
      "First paragraph.",
      "Second paragraph. <strong>HTML allowed</strong>.",
   ],
   analytics: { fathomSiteId: "XXXXXXXX" },
   deploy: { stackName: "ClientNameSite", projectName: "client-name", region: "us-east-1" },
};
```

### 3. Replace Images

```
site/images/
├── logo.webp          ← Client logo (square, ~200px)
├── hero.webp          ← Hero background (≥1200px wide)
├── favicon.ico        ← Browser tab icon
└── gallery/
    ├── name-sm.jpg    ← 400px wide
    ├── name-md.jpg    ← 800px wide
    └── name-full.jpg  ← 1200px wide
```

**To generate gallery sizes from a source image (macOS):**

```bash
sips -Z 400 source.jpg --out name-sm.jpg
sips -Z 800 source.jpg --out name-md.jpg
sips -Z 1200 source.jpg --out name-full.jpg
```

## Update HTML (One-Time per Client)

In `index.html`, update these static elements that JS doesn't override (for SEO):

- `<title>` tag
- `<meta name="description">`
- `<meta property="og:*">` tags
- `<link rel="canonical">`
- JSON-LD `<script type="application/ld+json">` block
- Fathom `data-site` attribute
- Hero image `src` path
- Booking URLs in CTAs
- Instagram link in location section
- Footer social links

## Deploy

```bash
./deploy-demo.sh
```

Or update `deploy-demo.sh` with the new stack name from `config.js`:

```bash
STACK_NAME="ClientNameSite"
PROJECT_NAME="client-name"
```

## Local Preview

```bash
npx serve site
# Open http://localhost:3000
```

## Architecture

```
site/
├── config.js       ← ALL client data (edit this)
├── index.html      ← Template shell (rarely edit)
├── styles.css      ← Design system (never edit per client)
├── script.js       ← Rendering engine (never edit per client)
├── fonts/          ← Font Awesome (shared)
└── images/         ← Client-specific assets
    ├── logo.webp
    ├── hero.webp
    ├── favicon.ico
    └── gallery/
```

## Lighthouse Targets

| Category | Target |
|----------|--------|
| Performance | 90+ |
| Accessibility | 95+ |
| Best Practices | 100 |
| SEO | 100 |

## Customization Beyond Config

| Want to... | Edit... |
|------------|---------|
| Change fonts | `config.js` → `fonts.heading`, `fonts.body`, `fonts.googleUrl` |
| Add a section | `index.html` + `styles.css` |
| Change layout/grid | `styles.css` |
| Add booking widget | `index.html` (embed code in services section) |
| Add blog | Out of scope — this is a single-page template |
