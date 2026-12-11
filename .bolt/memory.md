# Project memory

## Product intent & audience

- "Happiness Store" — boutique e-commerce storefront; tagline "Things That Bring Happiness". Mobile-first, React + TypeScript + Tailwind, Vite.
- Catalogue restructured into 7 fixed categories: Night lamps, Return gifts, Custom fridge magnet, Tiffins and bottles, Festive specials, Stationery, Kids corner — 20 products with exact names and INR prices (₹149–₹599) supplied by user.
- Indian audience, Pune dispatch, WhatsApp ordering is the primary conversion path (Quick Order button pre-fills product name + price).
- Milestone plan: M1 frontend UI/UX (rebuilt per new categories); M2 Supabase integration; M3 real cart/checkout with real WhatsApp group photos.

## Brand personality & voice

- Warm, festive, boutique gift-shop feel; friendly and personal, never corporate.
- Trust cues: Pune dispatch, fair shipping, easy WhatsApp ordering.

## Visual design & UX direction

- Palette: Coral Pink #EA848A (primary/CTA), Rich Rose #D6636C (hover/sale), Espresso Brown #3B2823 (text), Warm Taupe #7A6560 (muted), Soft Warm Cream #FAF7F5 (bg), #FFFFFF surfaces with #EFE8E4 border + soft shadow, Warm Gold #F4BC64 (bestseller badges), WhatsApp green #25D366 (order buttons).
- Fonts: Pacifico (script brand accent), Plus Jakarta Sans (headings/buttons), Inter (body/prices), loaded in index.html.
- Home page order: festive hero banner with "Shop Now" CTA (scrolls to products) → Shop by Category grid with 7 photo tiles → Special Offers banner (Festive Combo Week, free shipping over ₹999, WhatsApp offer link) → Featured/Bestselling grid (bestsellers first when unfiltered) with category filter tabs + search.
- Product cards: image, title, ₹ price, category badge, green "Quick Order on WhatsApp" button with prefilled name+price message.
- Header: sticky frosted (`bg-[#FAF7F5]/95 backdrop-blur-md`), search with clear, cart with live count, mobile menu drawer.
- Product detail: bottom sheet on mobile / centered card on desktop; cart is a slide-over drawer with thumbnails, removal, subtotal, g/kg weight formatting.
- Responsive/a11y: no horizontal scroll at 375px; touch targets ≥44px.

## Decisions, constraints & rationale

- Product data lives in `src/data/products.ts` (renamed from `mockProducts.ts`), structured for easy Supabase swap and replacement of stock photos with real WhatsApp group photos.
- Product images are Pexels stock URLs (not Unsplash) — chosen because Unsplash links risked breaking; one-for-one swap later with real photos.
- WhatsApp number is a placeholder awaiting the real number from the user.
- Special Offers content (Festive Combo Week, free shipping ≥ ₹999) is a designed placeholder, not a confirmed promotion.
- Global tooling rules (JSX, Tailwind, lucide-react, `@/` alias, no extra UI packages) are in `.bolt/prompt` — authoritative, not restated here.
- Cart state shared across header badge, modal, and drawer; cart remains a UI preview until M3.

## Open questions & assumptions

- Real WhatsApp number needed to make Quick Order links live.
- Real product photos (from WhatsApp groups) to replace Pexels stock — timing TBD.
- Offers banner content (free shipping threshold, promo name) needs user confirmation.
- Logo: user uploaded `public/logo.png`, will supply higher-quality version later — no action until then.