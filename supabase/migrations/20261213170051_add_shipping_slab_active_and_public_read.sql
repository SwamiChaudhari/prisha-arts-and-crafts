/*
# Enable live weight-based shipping for the storefront cart

1. Modified tables
- `public.shipping_slabs` gains an `is_active` boolean column (default true) so shop owners can retire a delivery rule without deleting it.

2. Security
- Adds a public read policy so visitors (anon role) can read only ACTIVE shipping slabs — needed for the cart's delivery-zone selector and shipping fee calculator.
- Grants SELECT on `public.shipping_slabs` to `anon` (authenticated already had full access).
- Existing admin-only policies for viewing/creating/updating/deleting slabs are unchanged.

3. Seed data
- Seeds starter weight slabs for three delivery zones (Pune Local, Maharashtra, Rest of India), each with a light (0–1000 g) and heavy (1001–5000 g) rate, only if the table has no rows yet. Cart weights above the top slab gracefully fall back to "shipping confirmed on WhatsApp".
- The seed is skipped when any slab already exists, so shop-entered rules are never overwritten.

4. Notes
- The migration is idempotent and safe to re-run.
- No existing columns are dropped or retyped; no data is lost.
*/

ALTER TABLE public.shipping_slabs
  ADD COLUMN IF NOT EXISTS is_active boolean NOT NULL DEFAULT true;

GRANT SELECT ON public.shipping_slabs TO anon, authenticated;

DROP POLICY IF EXISTS "Public can view active shipping slabs" ON public.shipping_slabs;
CREATE POLICY "Public can view active shipping slabs" ON public.shipping_slabs
FOR SELECT TO anon, authenticated
USING (is_active = true);

INSERT INTO public.shipping_slabs (zone_name, min_weight_grams, max_weight_grams, shipping_cost, is_active)
SELECT v.zone_name, v.min_weight_grams, v.max_weight_grams, v.shipping_cost, true
FROM (
  VALUES
    ('Pune Local', 0, 1000, 30),
    ('Pune Local', 1001, 5000, 60),
    ('Maharashtra', 0, 1000, 60),
    ('Maharashtra', 1001, 5000, 110),
    ('Rest of India', 0, 1000, 90),
    ('Rest of India', 1001, 5000, 170)
) AS v(zone_name, min_weight_grams, max_weight_grams, shipping_cost)
WHERE NOT EXISTS (SELECT 1 FROM public.shipping_slabs);