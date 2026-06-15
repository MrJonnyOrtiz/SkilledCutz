# Skilled Cutz Barbers — 2026 Update Design Spec

## Page Structure (Top → Bottom)

```
Nav (sticky, unchanged)
├── Hero (enhanced 3-second pattern)
├── Credibility Bar (new)
├── Services (with pricing)
├── Gallery (new, asymmetric grid)
├── Location & Hours (existing)
├── About (existing, trimmed)
└── Footer (existing + sticky mobile CTA)
```

## 1. Hero Section

**Layout:** Full-viewport dark background with subtle CSS parallax/scale animation on the hero image to simulate a video loop. Text left-aligned on desktop, centered on mobile.

**Content:**
- H1: "Sharp Cuts. Clean Fades. Classic Style."
- H2: "Chelsea, NYC's neighborhood barbershop" (adds local SEO keyword)
- Primary CTA: "Book Your Cut" → Square link (gold background, high contrast)
- Secondary CTA: "View Services" → anchor scroll

**Effects:**
- Hero image uses `transform: scale(1.05)` with slow CSS animation for subtle motion
- Dark overlay gradient on image for text legibility

## 2. Credibility Bar (New Section)

**Layout:** Horizontal strip with 2 badges/callouts, centered. Dark background differentiates from hero.

**Content:**
- Badge 1: Hair We Share logo/icon + "Official Partner" + link
- Badge 2: NBC Today Show logo/icon + "As Seen On" + "Upcoming 2026"

**Effects:** Animate-on-scroll fade-up when section enters viewport.

## 3. Services (Updated)

**Layout:** Keep existing card grid but add price display.

**Data changes:**
| Service | Price | Duration |
|---------|-------|----------|
| Haircut | $40 | 20 min |
| Shape Up | $20 | 20 min |
| Shave | $35 | 20 min |
| Haircut & Beard Trim | $55 | 40 min |
| Buzz Cut | $30 | 20 min |
| Beard Trim | $25 | 20 min |

*Prices are placeholders — confirm with Danny.*

**Card footer:** Shows both price and duration (e.g., "$40 · 20 min")

**Below services:** CTA button "Book Your Appointment" (existing, keep)

## 4. Gallery (New Section)

**Layout:** Asymmetric CSS grid with varying row/column spans. 6–8 images in a masonry-like stagger.

**Effects:**
- Parallax: Images translate at 0.5× scroll speed via JS `transform: translateY()`
- Subtle hover zoom on individual items

**Content:** Placeholder images initially (can be replaced with real photos). Alt text describes cut type.

**Below gallery:** CTA "Like What You See? Book Now"

## 5. Local SEO Schema Updates

Expand existing JSON-LD:
```json
{
  "geo": { "@type": "GeoCoordinates", "latitude": 40.7376696, "longitude": -74.0001045 },
  "areaServed": { "@type": "City", "name": "New York" },
  "sameAs": ["https://www.instagram.com/skilledcutzbarbers/", "https://skilled-cutz-barbers.square.site/"]
}
```

## 6. Sticky Mobile CTA

**Behavior:** Fixed-position "Book Now" button at bottom of viewport, visible only on screens ≤767px. Uses `position: fixed; bottom: 0;` with slight top shadow. Hidden when user is at the very top of the page (hero has its own CTA).

## Color & Typography (Unchanged)

- Primary: #171415 (black)
- Accent: #d4af37 (gold)
- Secondary: #4a4547 (charcoal)
- Background: #fafafa (light) / #171415 (dark)
- Headings: Playfair Display 700
- Body: Quicksand 400/600

## Responsive Breakpoints (Unchanged)

- Mobile: < 768px
- Tablet: 768px–1023px
- Desktop: ≥ 1024px
