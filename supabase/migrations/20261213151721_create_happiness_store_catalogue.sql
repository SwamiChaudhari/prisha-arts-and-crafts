/*
# Create Prisha Crafts & Arts catalogue and protected admin workspace

1. New Tables
- `public.categories` stores the seven storefront categories, display ordering, active visibility, descriptions, and image URLs.
- `public.products` stores public catalogue products, pricing, indicative weights, stock quantities, badges, images, and category relationships.
- `public.shipping_slabs` stores weight-based shipping rules for each delivery zone.
- `public.store_settings` stores the single store profile row used by the storefront and admin settings form.
- `public.admin_users` stores the authenticated user IDs allowed to manage catalogue data.

2. Authentication and authorization
- Auth uses Supabase email/password sessions from the frontend.
- The first authenticated account may claim the empty admin workspace once through `claim_initial_admin()`.
- All catalogue writes, shipping changes, settings changes, and image uploads require an authenticated admin user.
- Public visitors can read only active categories and products, plus the public store settings row.

3. Storage
- Creates the public `product-images` bucket for storefront product images.
- Image uploads are limited to common image formats and 5 MB by the storage bucket configuration.
- Anonymous users can view product images but cannot insert, update, or delete them.

4. Seed data
- Seeds the seven existing Prisha Crafts & Arts categories, twenty catalogue products, and the initial store settings row.
- Seed writes are keyed by stable slugs so this migration can be safely replayed.

5. Important security notes
- Row level security is enabled on every application table.
- Admin authorization is enforced by database policies, not only by the interface.
- The authorization helper functions use the current authenticated session and a fixed public search path.
*/

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  blurb text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  display_order integer NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  weight_grams integer NOT NULL DEFAULT 0 CHECK (weight_grams >= 0),
  stock_quantity integer NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  image_url text NOT NULL DEFAULT '',
  badge text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.shipping_slabs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  zone_name text NOT NULL,
  min_weight_grams integer NOT NULL CHECK (min_weight_grams >= 0),
  max_weight_grams integer NOT NULL CHECK (max_weight_grams >= min_weight_grams),
  shipping_cost numeric(10,2) NOT NULL CHECK (shipping_cost >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.store_settings (
  id integer PRIMARY KEY CHECK (id = 1),
  whatsapp_number text NOT NULL DEFAULT '',
  store_name text NOT NULL DEFAULT 'Prisha Crafts & Arts',
  origin_city text NOT NULL DEFAULT 'Pune',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS products_category_id_idx ON public.products(category_id);
CREATE INDEX IF NOT EXISTS products_active_idx ON public.products(is_active);
CREATE INDEX IF NOT EXISTS categories_active_order_idx ON public.categories(is_active, display_order);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users
    WHERE user_id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION public.claim_initial_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_user_id uuid := auth.uid();
BEGIN
  IF current_user_id IS NULL THEN
    RETURN false;
  END IF;

  PERFORM pg_advisory_xact_lock(782145);

  IF EXISTS (SELECT 1 FROM public.admin_users) THEN
    RETURN false;
  END IF;

  INSERT INTO public.admin_users (user_id)
  VALUES (current_user_id)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN true;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.is_admin() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.claim_initial_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.claim_initial_admin() TO authenticated;

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipping_slabs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.store_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.categories, public.products TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categories, public.products TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.shipping_slabs TO authenticated;
GRANT SELECT ON public.store_settings TO anon, authenticated;
GRANT UPDATE ON public.store_settings TO authenticated;
GRANT SELECT ON public.admin_users TO authenticated;

DROP POLICY IF EXISTS "Public can view active categories" ON public.categories;
CREATE POLICY "Public can view active categories" ON public.categories
FOR SELECT TO anon
USING (is_active = true);

DROP POLICY IF EXISTS "Signed-in visitors can view active categories" ON public.categories;
CREATE POLICY "Signed-in visitors can view active categories" ON public.categories
FOR SELECT TO authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Admins can view all categories" ON public.categories;
CREATE POLICY "Admins can view all categories" ON public.categories
FOR SELECT TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert categories" ON public.categories;
CREATE POLICY "Admins can insert categories" ON public.categories
FOR INSERT TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update categories" ON public.categories;
CREATE POLICY "Admins can update categories" ON public.categories
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete categories" ON public.categories;
CREATE POLICY "Admins can delete categories" ON public.categories
FOR DELETE TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Public can view active products" ON public.products;
CREATE POLICY "Public can view active products" ON public.products
FOR SELECT TO anon
USING (is_active = true);

DROP POLICY IF EXISTS "Signed-in visitors can view active products" ON public.products;
CREATE POLICY "Signed-in visitors can view active products" ON public.products
FOR SELECT TO authenticated
USING (is_active = true);

DROP POLICY IF EXISTS "Admins can view all products" ON public.products;
CREATE POLICY "Admins can view all products" ON public.products
FOR SELECT TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert products" ON public.products;
CREATE POLICY "Admins can insert products" ON public.products
FOR INSERT TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update products" ON public.products;
CREATE POLICY "Admins can update products" ON public.products
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete products" ON public.products;
CREATE POLICY "Admins can delete products" ON public.products
FOR DELETE TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can view shipping slabs" ON public.shipping_slabs;
CREATE POLICY "Admins can view shipping slabs" ON public.shipping_slabs
FOR SELECT TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can insert shipping slabs" ON public.shipping_slabs;
CREATE POLICY "Admins can insert shipping slabs" ON public.shipping_slabs
FOR INSERT TO authenticated
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can update shipping slabs" ON public.shipping_slabs;
CREATE POLICY "Admins can update shipping slabs" ON public.shipping_slabs
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete shipping slabs" ON public.shipping_slabs;
CREATE POLICY "Admins can delete shipping slabs" ON public.shipping_slabs
FOR DELETE TO authenticated
USING (public.is_admin());

DROP POLICY IF EXISTS "Public can view store settings" ON public.store_settings;
CREATE POLICY "Public can view store settings" ON public.store_settings
FOR SELECT TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Admins can update store settings" ON public.store_settings;
CREATE POLICY "Admins can update store settings" ON public.store_settings
FOR UPDATE TO authenticated
USING (public.is_admin())
WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Users can view their admin record" ON public.admin_users;
CREATE POLICY "Users can view their admin record" ON public.admin_users
FOR SELECT TO authenticated
USING (user_id = auth.uid());

INSERT INTO public.categories (name, slug, blurb, image_url, display_order, is_active)
VALUES
  ('Night lamps', 'night-lamps', 'Soft glows for sweet dreams', 'https://images.pexels.com/photos/4101864/pexels-photo-4101864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 0, true),
  ('Return gifts', 'return-gifts', 'Little thank-yous, ready to give', 'https://images.pexels.com/photos/4918022/pexels-photo-4918022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 1, true),
  ('Custom fridge magnet', 'custom-fridge-magnet', 'Your memories, on display', 'https://images.pexels.com/photos/17951094/pexels-photo-17951094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 2, true),
  ('Tiffins and bottles', 'tiffins-and-bottles', 'Everyday carry, made joyful', 'https://images.pexels.com/photos/35916884/pexels-photo-35916884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 3, true),
  ('Festive specials', 'festive-specials', 'Seasons, celebrated brightly', 'https://images.pexels.com/photos/36652869/pexels-photo-36652869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 4, true),
  ('Stationery', 'stationery', 'Pretty tools for big ideas', 'https://images.pexels.com/photos/5712485/pexels-photo-5712485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 5, true),
  ('Kids corner', 'kids-corner', 'Little joys for little people', 'https://images.pexels.com/photos/38727877/pexels-photo-38727877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 6, true)
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  blurb = EXCLUDED.blurb,
  image_url = EXCLUDED.image_url,
  display_order = EXCLUDED.display_order,
  updated_at = now();

INSERT INTO public.products (category_id, name, slug, description, price, weight_grams, stock_quantity, image_url, badge, is_active)
VALUES
  ((SELECT id FROM public.categories WHERE slug = 'night-lamps'), '3D Moon Crystal Ball LED Night Lamp', '3d-moon-crystal-ball-led', 'A crystal-clear sphere with an etched 3D moon that throws a dreamy glow across bedside tables and study desks.', 349, 420, 12, 'https://images.pexels.com/photos/4101864/pexels-photo-4101864.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Bestseller', true),
  ((SELECT id FROM public.categories WHERE slug = 'night-lamps'), 'Cute Silicone Panda Touch Night Light', 'panda-touch-night-light', 'A squishy, tap-to-glow panda made of soft food-grade silicone — a gentle bedside companion for little hands.', 449, 380, 8, 'https://images.pexels.com/photos/754195/pexels-photo-754195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'night-lamps'), 'Warm Wooden Base Galaxy Lamp', 'wooden-base-galaxy-lamp', 'A warm-toned lamp on a natural wooden base that brings cosy, galaxy-evening calm to any corner of the room.', 399, 500, 0, 'https://images.pexels.com/photos/32688531/pexels-photo-32688531.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'New', true),
  ((SELECT id FROM public.categories WHERE slug = 'return-gifts'), 'Mini Jute Gift Hamper Bag (Set of 10)', 'mini-jute-hamper-bag-set-of-10', 'Ten eco-friendly mini jute bags with drawstring ties — perfect for filling with sweets, favours, and small surprises.', 499, 450, 20, 'https://images.pexels.com/photos/4918022/pexels-photo-4918022.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'return-gifts'), 'Customized Name Keychain & Badge Pack', 'customized-name-keychain-badge-pack', 'Personalised name keychains and matching badges, made to order for birthdays, school farewells, and party bags.', 299, 160, 15, 'https://images.pexels.com/photos/1194036/pexels-photo-1194036.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'return-gifts'), 'Mini Metal Diya & Tealight Set', 'mini-metal-diya-tealight-set', 'A set of polish-finished mini diyas with tealights — a traditional, ready-to-glow favour for guests of every age.', 349, 320, 12, 'https://images.pexels.com/photos/10182772/pexels-photo-10182772.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'custom-fridge-magnet'), 'Personalized Photo Acrylic Fridge Magnet', 'personalized-photo-acrylic-magnet', 'Your favourite photo printed on a glossy acrylic magnet — a daily smile every time someone reaches for the fridge.', 199, 80, 25, 'https://images.pexels.com/photos/8015524/pexels-photo-8015524.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Bestseller', true),
  ((SELECT id FROM public.categories WHERE slug = 'custom-fridge-magnet'), 'Custom Quote & Name Wooden Magnet', 'custom-quote-wooden-magnet', 'A neatly engraved wooden magnet carrying your chosen quote and name — warm, personal, and made to last.', 179, 70, 18, 'https://images.pexels.com/photos/30396858/pexels-photo-30396858.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'custom-fridge-magnet'), 'Family Polaroid Style Magnet Set (Set of 4)', 'family-polaroid-magnet-set-of-4', 'Four polaroid-style photo magnets from your own pictures — a little family gallery for the kitchen door.', 399, 180, 0, 'https://images.pexels.com/photos/17951094/pexels-photo-17951094.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'tiffins-and-bottles'), 'Insulated Stainless Steel Kids Lunch Box', 'insulated-steel-kids-lunch-box', 'A double-walled steel lunch box that keeps rotis and rice warm till lunch break, with a child-friendly clasp lid.', 499, 620, 10, 'https://images.pexels.com/photos/5905690/pexels-photo-5905690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Everyday pick', true),
  ((SELECT id FROM public.categories WHERE slug = 'tiffins-and-bottles'), 'Pastel Leak-Proof Sipper Water Bottle (750ml)', 'pastel-leak-proof-sipper-750ml', 'A soft pastel sipper with a secure flip cap that never leaks — sized for school bags, gym totes, and desk sides.', 329, 300, 16, 'https://images.pexels.com/photos/36717700/pexels-photo-36717700.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'tiffins-and-bottles'), '3-Compartment Bento Tiffin with Spoon', '3-compartment-bento-tiffin', 'A tidy three-section bento with a built-in spoon holder — dal, sabzi, and rice stay exactly where they should.', 449, 560, 7, 'https://images.pexels.com/photos/35916884/pexels-photo-35916884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'festive-specials'), 'Handcrafted Floral Toran & Door Hanging', 'handcrafted-floral-toran', 'A hand-strung floral toran that welcomes guests with festive colour above doorways and pooja rooms.', 399, 280, 14, 'https://images.pexels.com/photos/36652869/pexels-photo-36652869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Festive pick', true),
  ((SELECT id FROM public.categories WHERE slug = 'festive-specials'), 'Festive Gift Box Hamper with Scented Candles', 'festive-gift-box-scented-candles', 'A ready-to-gift box of scented candles in warm festive fragrances — thoughtful for hosts, teachers, and family.', 599, 700, 9, 'https://images.pexels.com/photos/10924502/pexels-photo-10924502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Bestseller', true),
  ((SELECT id FROM public.categories WHERE slug = 'festive-specials'), 'Designer Pearl & Beads Rakhi Combo Set', 'designer-pearl-beads-rakhi-combo', 'A combo of pearl-and-bead designer rakhis with roli-chawal, packed pretty for Raksha Bandhan day.', 249, 120, 20, 'https://images.pexels.com/photos/13182150/pexels-photo-13182150.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'stationery'), 'Pastel Aesthetic Journal & Pen Gift Set', 'pastel-journal-pen-gift-set', 'A soft-pastel journal paired with a matching pen — a lovely little set for diaries, doodles, and daily plans.', 299, 280, 18, 'https://images.pexels.com/photos/5712485/pexels-photo-5712485.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'stationery'), '6-in-1 Multicolor Kawaii Highlighter Pack', '6-in-1-kawaii-highlighter-pack', 'Six cute pastel highlighters in one pack — gentle shades that make notes, planners, and margins happy.', 149, 120, 30, 'https://images.pexels.com/photos/6192514/pexels-photo-6192514.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'stationery'), 'Hardcover Spiral Planner & Sticky Notes Kit', 'hardcover-spiral-planner-sticky-notes', 'A sturdy spiral planner with a sticky-notes kit — everything needed to turn big plans into checked-off lists.', 249, 360, 11, 'https://images.pexels.com/photos/8386681/pexels-photo-8386681.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'New', true),
  ((SELECT id FROM public.categories WHERE slug = 'kids-corner'), '3D Unicorn Hardtop Pencil Pouch', '3d-unicorn-hardtop-pencil-pouch', 'A hardtop unicorn pouch with a 3D design that keeps crayons and pencils safe from bumps and squishes.', 279, 180, 13, 'https://images.pexels.com/photos/37187501/pexels-photo-37187501.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'kids-corner'), 'DIY Magic Water Coloring Book & Pen Set', 'diy-magic-water-coloring-book-pen-set', 'Just add water — colours appear, then fade for endless repainting. Mess-free magic for car rides and quiet time.', 199, 220, 17, 'https://images.pexels.com/photos/18447036/pexels-photo-18447036.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true),
  ((SELECT id FROM public.categories WHERE slug = 'kids-corner'), 'Cartoon Character Mini Backpack', 'cartoon-character-mini-backpack', 'A bright, character-style mini backpack sized for little shoulders — snacks, toys, and treasures all fit inside.', 549, 480, 6, 'https://images.pexels.com/photos/38727877/pexels-photo-38727877.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, true)
ON CONFLICT (slug) DO UPDATE SET
  category_id = EXCLUDED.category_id,
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price = EXCLUDED.price,
  weight_grams = EXCLUDED.weight_grams,
  stock_quantity = EXCLUDED.stock_quantity,
  image_url = EXCLUDED.image_url,
  badge = EXCLUDED.badge,
  is_active = EXCLUDED.is_active,
  updated_at = now();

INSERT INTO public.store_settings (id, whatsapp_number, store_name, origin_city)
VALUES (1, '919999999999', 'Prisha Crafts & Arts', 'Pune')
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']::text[]
)
ON CONFLICT (id) DO UPDATE SET
  public = true,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']::text[];

REVOKE INSERT, UPDATE, DELETE ON storage.objects FROM anon;
REVOKE INSERT, UPDATE, DELETE ON storage.buckets FROM anon;

DROP POLICY IF EXISTS "Public can view product images" ON storage.objects;
CREATE POLICY "Public can view product images" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "Admins can upload product images" ON storage.objects;
CREATE POLICY "Admins can upload product images" ON storage.objects
FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can update product images" ON storage.objects;
CREATE POLICY "Admins can update product images" ON storage.objects
FOR UPDATE TO authenticated
USING (bucket_id = 'product-images' AND public.is_admin())
WITH CHECK (bucket_id = 'product-images' AND public.is_admin());

DROP POLICY IF EXISTS "Admins can delete product images" ON storage.objects;
CREATE POLICY "Admins can delete product images" ON storage.objects
FOR DELETE TO authenticated
USING (bucket_id = 'product-images' AND public.is_admin());
