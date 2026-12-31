# Project memory

## Product intent & audience

- "Prisha Crafts & Arts" — boutique e-commerce storefront; tagline "Things That Bring Happiness". Mobile-first, React + TypeScript + Tailwind, Vite.
- Catalogue: 7 categories (Night lamps, Return gifts, Custom fridge magnet, Tiffins and bottles, Festive specials, Stationery, Kids corner), ~20 products with INR prices.
- Indian audience, Pune dispatch; WhatsApp is the ordering path. M1 frontend UI/UX done; M2 Supabase integration done (Parts 1 & 2); M3 real WhatsApp group photos pending.
- **M2 Part 2 shipped**: multi-item cart with persistent drawer, live weight-based shipping calculator, validated WhatsApp checkout.

## Brand personality & voice

- Warm, playful, festive boutique gift-shop feel; friendly and personal, never corporate.
- Trust cues as compact hero pills: Pune dispatch, fair weight-based shipping, easy WhatsApp ordering.
- Playful script accents ("Seven Shelves of Smiles"), hand-drawn waves, starbursts, hearts.

## Visual design & UX direction

- **Reference-driven ribbon style** ("Word/PowerPoint ribbon") per user-supplied image — pastel-pink/peach/rose palette with deep brown-rose text.
- Palette: pastel backgrounds #FFF0F2 / #FFE4E6 / #FFEAEF; primary coral-pink #FF6F8E (CTAs, highlights); soft rose borders #FFD6DC; deep brown-rose #502A2E and #5A323A; deep rose pink for "Festive specials" emphasis.
- **Ribbon navigation** below header: full-width bar, thin bottom border, vertical dividers, compact row. Home (active = underline/deeper pink bg) + 7 categories with Lucide outline icons. Mobile: `flex-nowrap overflow-x-auto scrollbar-none` with right fade-out indicator.
- **Header**: circular logo left; centered pill search bar ("Search little joys…"); rounded-full coral-pink "Shop all" pill; **new cart basket button with live total-quantity badge**. Sticky frosted header.
- **Hero**: `rounded-3xl`, soft pink gradient with swirls/starbursts/hearts; cursive brush tagline; pill row; photo collage; three-dot carousel indicators.
- **Cart Drawer**: pastel-styled slide-over (matching modal animations); items show thumbnail, name, ₹ unit price, g unit weight; −/+ steppers capped at stock; remove buttons; customer fields (name, address+pincode, note); zone dropdown and live totals.
- Same rose-pink system across catalogue cards, offers block, footer, page background, admin login/workspace for cohesion.
- Out-of-stock: grey "Out of Stock" badge + disabled Add to Cart. **Add to Cart (coral) is now the primary CTA** on cards and detail modal; WhatsApp demoted to secondary inquiry link in the modal (modal also has quantity picker).
- Responsive/a11y: no horizontal scroll at 375px (ribbon scrolls intentionally); touch targets ≥44px.

## Decisions, constraints & rationale

- **Supabase** external project (`@supabase/supabase-js`); shared client `src/lib/supabase.ts`; `.env` vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) — values kept out of memory, live in `.env` (untouched per user instruction). No Bolt Database.
- Storefront fetches active `categories` (by `display_order`), `products`, and now public **active `shipping_slabs`** (`is_active = true`). Graceful fallback to saved catalogue if connection fails.
- **Admin panel at `/admin`**, Supabase Email/Password auth (`signInWithPassword` + `onAuthStateChange`); pastel login form with "Create account" toggle; first registered account becomes administrator. Email confirmation off. Logout included.
- Admin tabs: Products (inline edit stock/price; CRUD modal with image upload to `product-images` bucket, 5 MB limit), Categories (reorder, toggle active, delete), Shipping Slabs (CRUD incl. **new `is_active` checkbox** so zones can be retired without deletion), Store Settings (`whatsapp_number`, `store_name`, `origin_city`).
- **Shipping slabs schema update**: `is_active` column exposed publicly for shoppers; seeded starter zones (Pune Local, Maharashtra, Rest of India) with light/heavy weight rates.
- **Cart implementation**: `localStorage` persistence; saved items reconciled against live Supabase prices/stock on load (removed/out-of-stock items dropped). Cart state + shipping rules fetched via hooks; drawer animations reuse modal config.
- **Shipping calculator**: total weight = Σ(weight_grams × qty); zone selector from distinct `zone_name` of active slabs; matched slab → exact Shipping ₹ / Total Weight / Subtotal / Grand Total. Overweight or empty slabs → "Shipping confirmed on WhatsApp" message instead of a fee.
- **WhatsApp checkout**: required Name + Address/Pincode, optional Note; `whatsapp_number` from `store_settings` sanitized to digits; opens `wa.me` with line-by-line summary (store name, customer details, itemized qty/subtotals, total weight, zone & shipping fee, grand total ₹, note).
- Global tooling rules (JSX, Tailwind, lucide-react, `@/` alias, no extra UI packages) live in `.bolt/prompt` — authoritative, not restated.
- Type-check, lint, and production build all pass after M2 Part 2. Validation is code-level only — no live browser preview available.
- Offers content (Festive Combo Week, free shipping ≥ ₹999) remains a designed placeholder, not confirmed.
- Logo: `public/logo.png` uploaded; higher-quality version to come later — no action until then.

## Open questions & assumptions

- Admin account still not registered — user must create the first account via `/admin` sign-up.
- Real product photos (from WhatsApp groups) to replace Pexels stock — timing TBD.
- Offers banner content needs user confirmation.
- Cart flow (steppers, shipping calc, WhatsApp message format) not visually verified in a browser — user should test end to end, including a real wa.me order.
- Hero carousel indicators (3 dots) imply a slideshow; rotating slides not yet implemented/confirmed.
- Seeded shipping slab rates are starter values — user should review actual zone rates and weights in the admin tab.