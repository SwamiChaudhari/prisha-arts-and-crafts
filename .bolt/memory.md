# Project memory

## Product intent & audience

- "Happiness Store" — boutique e-commerce storefront; tagline "Things That Bring Happiness". Mobile-first, React + TypeScript + Tailwind, Vite.
- Catalogue: 7 categories (Night lamps, Return gifts, Custom fridge magnet, Tiffins and bottles, Festive specials, Stationery, Kids corner), ~20 products with INR prices.
- Indian audience, Pune dispatch; WhatsApp ordering is the primary conversion path (Quick Order button pre-fills product name + price).
- Milestones: M1 frontend UI/UX (done); M2 Supabase integration (done — see Decisions); M3 real cart/checkout with real WhatsApp group photos (pending).

## Brand personality & voice

- Warm, playful, festive boutique gift-shop feel; friendly and personal, never corporate.
- Trust cues as compact hero pills: Pune dispatch, fair weight-based shipping, easy WhatsApp ordering.
- Playful script accents ("Seven Shelves of Smiles"), hand-drawn waves, starbursts, hearts.

## Visual design & UX direction

- **Reference-driven ribbon style** ("Word/PowerPoint ribbon") per user-supplied image (image_11.png) — pastel-pink/peach/rose palette with deep brown-rose text.
- Palette: pastel backgrounds #FFF0F2 / #FFE4E6 / #FFEAEF; primary coral-pink #FF6F8E (CTAs, highlights); soft rose borders/dividers #FFD6DC; deep brown-rose #502A2E (text/borders) and #5A323A (nav text/icons); deep rose pink for "Festive specials" emphasis.
- **Ribbon navigation** below header: full-width bar, thin bottom border, vertical dividers, tight compact row. Home (active = underline/deeper pink bg) + 7 categories with Lucide outline icons. Mobile: `flex-nowrap overflow-x-auto scrollbar-none` with right fade-out indicator; clean row on desktop.
- **Header**: circular logo left; centered pill search bar ("Search little joys…"); far-right rounded-full coral-pink "Shop all" pill with shopping-bag icon. Sticky frosted header.
- **Hero**: `rounded-3xl`, soft pink gradient with swirls/starbursts/hearts; thick cursive brush tagline; compact pill row (Shop Now → rose; map-pin/box/heart pills); right-side photo collage; three-dot carousel indicators.
- **Shop by Category**: script eyebrow + large header with hand-drawn pink wave underlines; 7 card-pills with pastel gradient backgrounds, product mockup images, `hover:-translate-y-1` lift.
- Same rose-pink system carried through catalogue cards, offers block, footer, page background, admin login, and admin workspace for cohesion.
- Out-of-stock products: "Out of Stock" badge + disabled Add to Cart / Quick Order.
- Product detail card shows price, weight, stock info.
- Responsive/a11y: no horizontal scroll at 375px (ribbon scrolls intentionally); touch targets ≥44px.

## Decisions, constraints & rationale

- **M2 done via external Supabase project** (`@supabase/supabase-js`); no Bolt Database. Connection via `.env` vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) — key values kept out of memory; live in `.env`. Shared client at `src/lib/supabase.ts`.
- Storefront fetches active `categories` (ordered by `display_order`) for ribbon + category grid; `products` for listings, search, detail. Graceful fallback: friendly notice with saved catalogue if connection fails.
- **Admin panel at `/admin`**, protected by Supabase Email/Password auth (`signInWithPassword` + `onAuthStateChange`); unauthenticated visitors see a pastel-styled login form with a "Create account" toggle. First registered account becomes store administrator; subsequent sign-ins must be granted database-side. Email confirmation is off. Logout button included.
- Admin tabs: **Products** (thumbnail, name, category, price ₹, weight g, stock; inline edit stock/price; create/edit/delete modal with image upload to `product-images` Storage bucket, 5 MB limit), **Categories** (add, edit, reorder, toggle `is_active`, delete), **Shipping Slabs** (`zone_name`, `min_weight_grams`, `max_weight_grams`, `shipping_cost` CRUD), **Store Settings** (`whatsapp_number`, `store_name`, `origin_city` in `store_settings`, id = 1).
- Storefront WhatsApp number now sourced from `store_settings` rather than hardcoded.
- Global tooling rules (JSX, Tailwind, lucide-react, `@/` alias, no extra UI packages) live in `.bolt/prompt` — authoritative, not restated.
- Product data structured for Supabase swap; existing Pexels stock URLs remain as fallback/seed until real photos land.
- Redesign preserved all behavior (search, filtering, cart, offers, footer); type-check, lint, and production build pass; visual validation was code-level only (no live browser preview available).
- Cart remains a UI slide-over preview (thumbnails, weight formatting, live header badge) until M3.
- Special Offers content (Festive Combo Week, free shipping ≥ ₹999) is a designed placeholder, not confirmed.
- Logo: user uploaded `public/logo.png`; higher-quality version to come later — no action until then.

## Open questions & assumptions

- Admin account not yet registered — user must create the first account via `/admin` sign-up.
- Real product photos (from WhatsApp groups) to replace Pexels stock — timing TBD.
- Offers banner content (free shipping threshold, promo name) needs user confirmation.
- Hero collage assets and category mockups still use stock placeholders; rendered result vs. image_11.png not yet visually verified in a browser — user should confirm.
- Carousel indicators (3 dots) imply a hero slideshow; rotating slides not yet implemented/confirmed.
- Rendered storefront/admin should be user-checked for layout issues since no live preview was available.