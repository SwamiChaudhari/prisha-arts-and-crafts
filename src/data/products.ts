import type { CategoryRecord, Product, ProductRecord } from '@/types/product';

const DEFAULT_WHATSAPP_NUMBER = '918483881691';
const MAX_PRODUCT_IMAGES = 5;

export const categoryList: CategoryRecord[] = [];
export const products: Product[] = [];
export const featuredProducts: Product[] = [];

export type GalleryProduct = Pick<ProductRecord, 'image_url'> & {
  images?: string[] | null;
  coverImage?: string | null;
  cover_image?: string | null;
};

export interface ProductGallerySelection {
  images: string[];
  coverImage: string;
}

function sanitizeWhatsAppNumber(number?: string): string {
  const digitsOnly = (number ?? '').replace(/\D/g, '');
  return digitsOnly || DEFAULT_WHATSAPP_NUMBER;
}

function cleanImageUrl(url: unknown): string {
  if (typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';
  return trimmed;
}

function cleanColor(color?: string | null): string {
  if (typeof color !== 'string') return '';
  return color.trim().replace(/\s+/g, ' ');
}

export function normalizeProductImages(
  urls?: string[] | null,
  maxCount = MAX_PRODUCT_IMAGES,
): string[] {
  if (!Array.isArray(urls)) return [];
  const limit = Math.max(1, Math.min(MAX_PRODUCT_IMAGES, maxCount));
  const unique: string[] = [];
  const seen = new Set<string>();

  for (const raw of urls) {
    const cleaned = cleanImageUrl(raw);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    unique.push(cleaned);
    if (unique.length >= limit) break;
  }

  return unique;
}

/**
 * Resolves the ordered gallery for a product, honoring an explicit cover image
 * (if one is set and exists in the list, or promoting it to index 0).
 */
export function getProductImages(product: GalleryProduct): string[] {
  const gallery = normalizeProductImages(product.images);
  const explicitCover =
    cleanImageUrl(product.coverImage) || cleanImageUrl(product.cover_image);
  const fallback = cleanImageUrl(product.image_url);

  if (gallery.length > 0) {
    if (explicitCover) {
      const rest = gallery.filter((url) => url !== explicitCover);
      return [explicitCover, ...rest].slice(0, MAX_PRODUCT_IMAGES);
    }
    return gallery;
  }

  if (explicitCover) return [explicitCover];
  return fallback ? [fallback] : [];
}

export function getProductCoverImage(product: GalleryProduct): string {
  return getProductImages(product)[0] ?? '';
}

export function hasMultipleProductImages(product: GalleryProduct): boolean {
  return getProductImages(product).length > 1;
}

/**
 * Builds the exact payload for Admin save/update so:
 * - Only the selected images (e.g. 3 or 5) are stored
 * - The chosen cover is placed at index 0
 * - `image_url` stays in sync with the cover image
 */
export function buildProductImagePayload(params: {
  images?: string[] | null;
  coverImage?: string | null;
  fallbackImageUrl?: string | null;
}): ProductGallerySelection & { image_url: string } {
  const normalized = normalizeProductImages(params.images);
  const fallback = cleanImageUrl(params.fallbackImageUrl);
  const baseList = normalized.length > 0 ? normalized : fallback ? [fallback] : [];

  const requestedCover = cleanImageUrl(params.coverImage);
  const ordered = requestedCover
    ? [requestedCover, ...baseList.filter((url) => url !== requestedCover)].slice(
        0,
        MAX_PRODUCT_IMAGES,
      )
    : baseList;

  const coverImage = ordered[0] ?? '';

  return {
    images: ordered,
    coverImage,
    image_url: coverImage,
  };
}

/**
 * Reorders an existing gallery so `coverUrl` becomes index 0 (the cover photo),
 * while keeping all selected images intact.
 */
export function setProductCoverImage(
  urls?: string[] | null,
  coverUrl?: string | null,
): string[] {
  const normalized = normalizeProductImages(urls);
  const target = cleanImageUrl(coverUrl);
  if (!target) return normalized;

  const rest = normalized.filter((url) => url !== target);
  return [target, ...rest].slice(0, MAX_PRODUCT_IMAGES);
}

export function whatsappOrderUrl(
  product: Pick<Product, 'name' | 'price'>,
  whatsappNumber = DEFAULT_WHATSAPP_NUMBER,
  selectedColor?: string,
) {
  const phone = sanitizeWhatsAppNumber(whatsappNumber);
  const colorLabel = cleanColor(selectedColor);
  const colorPart = colorLabel ? ` (Color: ${colorLabel})` : '';
  const message = `Hi Happiness Store! I'd like to order: ${product.name}${colorPart} — ₹${product.price}. Please share the details.`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function whatsappCartOrderUrl(params: {
  whatsappNumber?: string;
  customerName: string;
  address: string;
  note?: string;
  zoneName?: string;
  totalWeightGrams: number;
  subtotal: number;
  shippingCost: number;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    selectedColor?: string;
  }>;
}) {
  const phone = sanitizeWhatsAppNumber(params.whatsappNumber);
  const lines = params.items.map((item) => {
    const colorLabel = cleanColor(item.selectedColor);
    const colorPart = colorLabel ? ` | Color: ${colorLabel}` : '';
    return `- ${item.name}${colorPart} × ${item.quantity} (₹${item.price * item.quantity})`;
  });
  const grandTotal = params.subtotal + params.shippingCost;

  const message = [
    'Hi Happiness Store! New order request:',
    '',
    ...lines,
    '',
    `Indicative weight: ${params.totalWeightGrams}g`,
    params.zoneName ? `Delivery zone: ${params.zoneName}` : null,
    `Subtotal: ₹${params.subtotal}`,
    `Shipping: ₹${params.shippingCost}`,
    `Grand Total: ₹${grandTotal}`,
    '',
    `Name: ${params.customerName.trim()}`,
    `Address: ${params.address.trim()}`,
    params.note?.trim() ? `Note: ${params.note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function whatsappGeneralUrl(whatsappNumber = DEFAULT_WHATSAPP_NUMBER) {
  const phone = sanitizeWhatsAppNumber(whatsappNumber);
  return `https://wa.me/${phone}?text=${encodeURIComponent(
    'Hi Happiness Store! I have a question about your products.',
  )}`;
}