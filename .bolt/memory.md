# Project memory

## Product intent & audience

- "Happiness Store" — boutique e-commerce storefront; tagline "Things That Bring Happiness". Mobile-first, React + TypeScript + Tailwind, Vite.
- Catalogue: 7 fixed categories (Night lamps, Return gifts, Custom fridge magnet, Tiffins and bottles, Festive specials, Stationery, Kids corner), 20 products with INR prices (₹149–₹599).
- Indian audience, Pune dispatch, WhatsApp ordering is the primary conversion path (Quick Order button pre-fills product name + price).
- Milestone plan: M1 frontend UI/UX (done per ribbon redesign); M2 Supabase integration; M3 real cart/checkout with real WhatsApp group photos.

## Brand personality & voice

- Warm, playful, festive boutique gift-shop feel; friendly and personal, never corporate.
- Trust cues surfaced as compact hero pills: Pune dispatch, fair weight-based shipping, easy WhatsApp ordering.
- Playful script accents ("Seven Shelves of Smiles"), hand-drawn waves, starbursts, and heart illustrations reinforce the tone.

## Visual design & UX direction

- **Reference-driven ribbon style** ("Word/PowerPoint ribbon") per user-supplied image (image_11.png) — pastel-pink/peach/rose palette with deep brown-rose text.
- Palette: pastel backgrounds #FFF0F2 / #FFE4E6 / #FFEAEF; primary coral-pink #FF6F8E (CTAs, highlights); soft rose borders/dividers #FFD6DC; deep brown-rose #502A2E (text/borders) and #5A323A (nav text/icons); deep rose pink for "Festive specials" emphasis. (Supersedes earlier Coral/Rose/Espresso palette.)
- **Ribbon navigation** below header: full-width bar on #FFF0F2/#FFEAEF, thin bottom border, vertical dividers (#FFD6DC), tight compact row. Items: Home (Home icon, active = underline/deeper pink bg) + 7 categories with Lucide outline icons (Moon/lamp, Gift, Magnet, Bottle/Flask, Star/Sparkles, Pen/Clipboard, Smile/Bear). Mobile: `flex-nowrap overflow-x-auto scrollbar-none` with right fade-out indicator; clean row on desktop. Hover mimics a menu item.
- **Header**: circular logo left; centered pill search bar ("Search little joys…") with magnifier icon, soft gray/rose border; far-right rounded-full coral-pink "Shop all" pill with shopping-bag icon. Sticky frosted header retained.
- **Hero**: extra-large rounded corners (`rounded-3xl`), soft pink gradient with swirls, starburst, hearts; thick cursive brush font for tagline with small heart; Pune-dispatch description; row of tight compact pills (Shop Now → rose; white pills with map-pin, box, heart icons); right-side photo collage (moon lamp, kraft gift box with pink satin ribbon, "Spread Happiness ♥" paper card, baby's-breath vase); three-dot carousel indicators bottom-right (two pink, one white).
- **Shop by Category**: playful script eyebrow + large thick header with hand-drawn pink wave underlines and hearts; 7 card-pills, each ultra-soft rounded pastel gradient background with product mockup image (moon lamp, kraft gift box, "Good Vibes" magnet, insulated flask, clay diya, stationery, teddy bear), centered soft-dark-brown label, `hover:-translate-y-1 transition-transform duration-200` lift.
- Carried same rose-pink system through catalogue cards, offers block, footer, and page background for cohesion.
- Responsive/a11y: no horizontal scroll at 375px (ribbon scrolls intentionally); touch targets ≥44px.

## Decisions, constraints & rationale

- Product data lives in `src/data/products.ts`, structured for easy Supabase swap and replacement of stock photos with real WhatsApp group photos.
- Product images are Pexels stock URLs (Unsplash links risked breaking); one-for-one swap with real photos later.
- Global tooling rules (JSX, Tailwind, lucide-react, `@/` alias, no extra UI packages) live in `.bolt/prompt` — authoritative, not restated here.
- Redesign preserved all existing behavior: search, category filtering, product catalogue, WhatsApp ordering, offers, footer. Type-check, lint, and production build pass; visual validation was code-level only (no live browser preview available).
- WhatsApp number is a placeholder awaiting the real number from the user.
- Special Offers content (Festive Combo Week, free shipping ≥ ₹999) is a designed placeholder, not confirmed.
- Earlier palette (Coral #EA848A, Espresso, etc.) replaced by the pastel-ribbon palette; cart UI (slide-over drawer with thumbnails, weight formatting, live header badge) retained but unchanged this pass; cart stays a UI preview until M3.

## Open questions & assumptions

- Real WhatsApp number needed to make Quick Order links live.
- Real product photos (from WhatsApp groups) to replace Pexels stock — timing TBD.
- Offers banner content (free shipping threshold, promo name) needs user confirmation.
- Logo: user uploaded `public/logo.png`, will supply higher-quality version later — no action until then.
- Hero collage assets and category mockup images currently use stock placeholders; exact match to image_11.png not yet visually verified in a browser — user should confirm rendered result.
- Carousel indicators (3 dots) imply a hero slideshow; actual rotating slides not yet implemented/confirmed.