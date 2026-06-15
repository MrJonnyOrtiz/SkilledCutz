# Skilled Cutz Barbers — 2026 Website Update Requirements

## Goal

Modernize the Skilled Cutz Barbers website to align with 2026 barbershop web design trends, emphasizing social proof/credibility, visual storytelling, transparent pricing, and conversion-focused design.

## In Scope

1. **Social Proof / Credibility Section**
   - Highlight partnership with [Hair We Share](https://www.hairweshare.org/) (listed as official partner on their site)
   - Feature upcoming appearance on NBC's *Today* show

2. **Enhanced Hero Section (3-Second Hero Pattern)**
   - Immediately communicate: Who (Skilled Cutz), Where (Chelsea, NYC), How to join (Book Now CTA)
   - Dark, cinematic background with subtle parallax or video-loop-style motion effect
   - High-contrast booking CTA that never leaves view

3. **Transparent Pricing on Services**
   - Add prices to every service item
   - Include "best for" or maintenance notes where relevant

4. **Asymmetric Gallery Section**
   - Staggered, non-uniform photo grid showcasing real haircut work
   - Parallax scroll effect (background images move slower than foreground)

5. **Local SEO Enhancements**
   - Expand JSON-LD schema (add `areaServed`, `geo`, `sameAs`, `aggregateRating`)
   - Add neighborhood/city keywords naturally in headings and content
   - Ensure NAP consistency across all visible sections

6. **Conversion-Focused CTAs**
   - Sticky mobile "Book Now" button (persistent at bottom of viewport)
   - Repeated CTAs after services, gallery, and reviews sections
   - Benefit-driven language ("Get Your Fresh Cut", "See Our Work")

7. **Visual & Aesthetic Updates**
   - Maintain dark + gold editorial aesthetic (already on-brand)
   - Add animate-on-scroll reveals for sections and credibility badges
   - Improve visual hierarchy with bolder section differentiation

## Out of Scope

- On-site/embedded booking flow (continue linking to Square)
- Individual barber bios/profiles
- E-commerce / product sales
- Blog section

## Constraints

- Vanilla HTML/CSS/JS only (no frameworks)
- Must remain a single-page scroll site
- Must maintain current deployment pipeline (deploy-demo.sh → S3 + CloudFront)
- Mobile-first, WCAG-compliant
- Fast load times (no heavy video files; use CSS effects to simulate motion)
