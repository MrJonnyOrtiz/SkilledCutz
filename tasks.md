# Skilled Cutz Barbers — 2026 Update Tasks

## Task 1: Update HTML Structure
- [ ] Enhance hero: add neighborhood subtitle, swap CTA to "Book Your Cut" with Square link, add secondary "View Services" CTA
- [ ] Add credibility bar section after hero with Hair We Share partner badge, NBC Today show badge, and Google rating badge
- [ ] Add prices to service data in script.js and update card footer format to "$XX · XX min"
- [ ] Add gallery section with asymmetric grid container and placeholder images
- [ ] Add sticky mobile "Book Now" button markup (fixed to bottom of viewport)
- [ ] Update JSON-LD schema: add `geo`, `areaServed`, `sameAs`
- [ ] Add local SEO keywords to headings (e.g., "Chelsea, NYC" in hero subtitle)
- [ ] Add conversion CTAs after gallery section

## Task 2: Update CSS
- [ ] Hero: add dark overlay gradient, CSS scale animation on hero image for motion effect
- [ ] Credibility bar: horizontal flex/grid, badge styling, dark background strip
- [ ] Services: update `.card-footer` to display price + duration
- [ ] Gallery: asymmetric grid with `grid-row` / `grid-column` spans, hover zoom
- [ ] Sticky mobile CTA: `position: fixed; bottom: 0;` for ≤767px, shadow, hide at top
- [ ] Animate-on-scroll base class (`.reveal` with opacity/translateY transition)
- [ ] Parallax image offset utility class
- [ ] Section dividers / visual hierarchy improvements between sections

## Task 3: Update JavaScript
- [ ] Parallax scroll handler: translate gallery images at 0.5× rate on scroll
- [ ] Animate-on-scroll: IntersectionObserver adds `.visible` class to `.reveal` elements
- [ ] Sticky mobile CTA: show/hide based on scroll position (hidden when hero is visible)
- [ ] Update menu data with prices

## Task 4: Deploy & Verify
- [ ] Run `./deploy-demo.sh` to build and deploy
- [ ] Verify CloudFront URL renders correctly
- [ ] Check mobile responsiveness
- [ ] Validate JSON-LD with Google Rich Results Test
- [ ] Confirm WCAG contrast compliance on new elements
