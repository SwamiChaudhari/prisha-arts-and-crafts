import { supabase } from '@/lib/supabase';
import type { CategoryInfo, CategoryRecord, Product, ProductRecord, ShippingSlab, StoreSettings } from '@/types/product';

const MAX_PRODUCT_IMAGES = 5;

const categoryColumns = 'id, name, slug, blurb, image_url, display_order, is_active';
const productColumns =
  'id, category_id, name, slug, description, price, weight_grams, stock_quantity, image_url, images, colors, badge, is_active';
const shippingColumns = 'id, zone_name, min_weight_grams, max_weight_grams, shipping_cost, is_active';
const settingsColumns = 'id, whatsapp_number, store_name, origin_city';

type ProductWriteInput = Partial<Omit<ProductRecord, 'id'>> & {
  images?: string[] | null;
  cover_image?: string | null;
  display_image_count?: number | null;
  colors?: string[] | null;
};

function cleanUrl(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function normalizeColors(colors?: string[] | null): string[] {
  if (!Array.isArray(colors)) return [];
  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const raw of colors) {
    if (typeof raw !== 'string') continue;
    const cleaned = raw.trim().replace(/\s+/g, ' ');
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    normalized.push(cleaned);
  }

  return normalized;
}

function normalizeImages(images?: string[] | null, fallbackUrl?: string | null): string[] {
  const raw = Array.isArray(images) ? images : [];
  const cleanedList = raw.map(cleanUrl).filter(Boolean);
  const fallback = cleanUrl(fallbackUrl);

  const combined =
    cleanedList.length > 0
      ? fallback && cleanedList.includes(fallback)
        ? [fallback, ...cleanedList.filter((url) => url !== fallback)]
        : cleanedList
      : fallback
        ? [fallback]
        : [];

  return Array.from(new Set(combined)).slice(0, MAX_PRODUCT_IMAGES);
}

function sanitizeProductPayload(input: ProductWriteInput) {
  const normalizedImages = normalizeImages(input.images, input.cover_image ?? input.image_url);
  const coverUrl = cleanUrl(input.cover_image) || cleanUrl(input.image_url) || normalizedImages[0] || '';
  const orderedImages =
    coverUrl && normalizedImages.length > 0
      ? [coverUrl, ...normalizedImages.filter((url) => url !== coverUrl)].slice(0, MAX_PRODUCT_IMAGES)
      : normalizedImages;

  const payload: Record<string, unknown> = { ...input };
  delete payload.cover_image;
  delete payload.display_image_count;

  if ('images' in input || 'image_url' in input || 'cover_image' in input) {
    payload.images = orderedImages;
    payload.image_url = orderedImages[0] ?? coverUrl;
  }

  if ('colors' in input) {
    payload.colors = normalizeColors(input.colors);
  }

  return payload;
}

function reportFailure(context: string, error: unknown): never {
  console.error(context, error);
  throw new Error(context);
}

function toCategoryInfo(row: CategoryRecord): CategoryInfo {
  return {
    id: row.id,
    name: row.name ?? '',
    slug: row.slug ?? '',
    blurb: row.blurb ?? '',
    image: row.image_url ?? '',
    displayOrder: row.display_order ?? 0,
    isActive: Boolean(row.is_active),
  };
}

function toProduct(row: ProductRecord, categoryMap: Map<string, string>): Product {
  const gallery = normalizeImages(row.images, row.image_url);
  return {
    id: row.id,
    categoryId: row.category_id,
    slug: row.slug ?? '',
    name: row.name ?? '',
    category: categoryMap.get(row.category_id) ?? 'Other little joys',
    description: row.description ?? '',
    price: Number(row.price ?? 0),
    weight: Number(row.weight_grams ?? 0),
    stock: Number(row.stock_quantity ?? 0),
    image: gallery[0] ?? row.image_url ?? '',
    images: gallery,
    colors: normalizeColors(row.colors),
    badge: row.badge ?? null,
    isActive: Boolean(row.is_active),
  };
}

export async function fetchStorefrontData() {
  const { data: categoryRows, error: categoryError } = await supabase
    .from('categories')
    .select(categoryColumns)
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (categoryError) reportFailure('Could not load store categories.', categoryError);

  const categories = (categoryRows ?? []) as CategoryRecord[];
  const categoryMap = new Map(categories.map((category) => [category.id, category.name]));

  const { data: productRows, error: productError } = await supabase
    .from('products')
    .select(productColumns)
    .eq('is_active', true)
    .order('created_at', { ascending: false });

  if (productError) reportFailure('Could not load store products.', productError);

  const { data: settingsRow, error: settingsError } = await supabase
    .from('store_settings')
    .select(settingsColumns)
    .eq('id', 1)
    .maybeSingle();

  if (settingsError) reportFailure('Could not load store settings.', settingsError);

  return {
    categories: categories.map(toCategoryInfo),
    products: ((productRows ?? []) as ProductRecord[]).map((product) => toProduct(product, categoryMap)),
    settings: settingsRow as StoreSettings | null,
  };
}

export async function fetchAdminData() {
  const [categoriesResult, productsResult, shippingResult, settingsResult] = await Promise.all([
    supabase.from('categories').select(categoryColumns).order('display_order', { ascending: true }),
    supabase.from('products').select(productColumns).order('created_at', { ascending: false }),
    supabase.from('shipping_slabs').select(shippingColumns).order('min_weight_grams', { ascending: true }),
    supabase.from('store_settings').select(settingsColumns).eq('id', 1).maybeSingle(),
  ]);

  if (categoriesResult.error) reportFailure('Could not load admin categories.', categoriesResult.error);
  if (productsResult.error) reportFailure('Could not load admin products.', productsResult.error);
  if (shippingResult.error) reportFailure('Could not load shipping slabs.', shippingResult.error);
  if (settingsResult.error) reportFailure('Could not load store settings.', settingsResult.error);

  const products = ((productsResult.data ?? []) as ProductRecord[]).map((row) => {
    const gallery = normalizeImages(row.images, row.image_url);
    return {
      ...row,
      images: gallery,
      image_url: gallery[0] ?? row.image_url ?? '',
      colors: normalizeColors(row.colors),
    };
  });

  return {
    categories: (categoriesResult.data ?? []) as CategoryRecord[],
    products,
    shippingSlabs: (shippingResult.data ?? []) as ShippingSlab[],
    settings: settingsResult.data as StoreSettings | null,
  };
}

export async function fetchShippingSlabs() {
  const { data, error } = await supabase
    .from('shipping_slabs')
    .select(shippingColumns)
    .eq('is_active', true)
    .order('min_weight_grams', { ascending: true });

  if (error) reportFailure('Could not load delivery zones.', error);
  return (data ?? []) as ShippingSlab[];
}

export async function checkIsAdmin() {
  const { data, error } = await supabase.rpc('is_admin');
  if (error) reportFailure('Could not verify admin access.', error);
  return data === true;
}

export async function claimInitialAdmin() {
  const { data, error } = await supabase.rpc('claim_initial_admin');
  if (error) reportFailure('Could not set up admin access.', error);
  return data === true;
}

export async function createCategory(input: Omit<CategoryRecord, 'id'>) {
  const { data, error } = await supabase.from('categories').insert(input).select(categoryColumns).maybeSingle();
  if (error || !data) reportFailure('Could not create the category.', error);
  return data as CategoryRecord;
}

export async function updateCategory(id: string, input: Partial<Omit<CategoryRecord, 'id'>>) {
  const { data, error } = await supabase
    .from('categories')
    .update(input)
    .eq('id', id)
    .select(categoryColumns)
    .maybeSingle();
  if (error || !data) reportFailure('Could not update the category.', error);
  return data as CategoryRecord;
}

export async function deleteCategory(id: string) {
  const { error } = await supabase.from('categories').delete().eq('id', id);
  if (error) reportFailure('Could not delete the category.', error);
}

export async function createProduct(input: Omit<ProductRecord, 'id'> & ProductWriteInput) {
  const payload = sanitizeProductPayload(input);
  const { data, error } = await supabase.from('products').insert(payload).select(productColumns).maybeSingle();
  if (error || !data) reportFailure('Could not create the product.', error);
  return data as ProductRecord;
}

export async function updateProduct(id: string, input: ProductWriteInput) {
  const payload = sanitizeProductPayload(input);
  const { data, error } = await supabase
    .from('products')
    .update(payload)
    .eq('id', id)
    .select(productColumns)
    .maybeSingle();
  if (error || !data) reportFailure('Could not update the product.', error);
  return data as ProductRecord;
}

export async function deleteProduct(id: string) {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) reportFailure('Could not delete the product.', error);
}

export async function createShippingSlab(input: Omit<ShippingSlab, 'id'>) {
  const { data, error } = await supabase.from('shipping_slabs').insert(input).select(shippingColumns).maybeSingle();
  if (error || !data) reportFailure('Could not create the shipping slab.', error);
  return data as ShippingSlab;
}

export async function updateShippingSlab(id: string, input: Omit<ShippingSlab, 'id'>) {
  const { data, error } = await supabase
    .from('shipping_slabs')
    .update(input)
    .eq('id', id)
    .select(shippingColumns)
    .maybeSingle();
  if (error || !data) reportFailure('Could not update the shipping slab.', error);
  return data as ShippingSlab;
}

export async function deleteShippingSlab(id: string) {
  const { error } = await supabase.from('shipping_slabs').delete().eq('id', id);
  if (error) reportFailure('Could not delete the shipping slab.', error);
}

export async function updateStoreSettings(input: Omit<StoreSettings, 'id'>) {
  const { data, error } = await supabase
    .from('store_settings')
    .update(input)
    .eq('id', 1)
    .select(settingsColumns)
    .maybeSingle();
  if (error || !data) reportFailure('Could not update store settings.', error);
  return data as StoreSettings;
}

export async function uploadProductImage(file: File) {
  if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
    throw new Error('Choose an image smaller than 5 MB.');
  }

  const safeName = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
  const path = `products/${crypto.randomUUID()}-${safeName}`;
  const { error } = await supabase.storage.from('product-images').upload(path, file, { contentType: file.type, upsert: false });

  if (error) reportFailure('Could not upload the product image.', error);
  return supabase.storage.from('product-images').getPublicUrl(path).data.publicUrl;
}