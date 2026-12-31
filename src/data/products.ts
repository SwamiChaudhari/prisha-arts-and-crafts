import type {
  CategoryInfo,
  Product,
  ProductRecord,
  StoreSettings,
} from '@/types/product';

const STORE_NAME = 'Prisha Crafts & Arts';
const DEFAULT_WHATSAPP_NUMBER = '917709191609';
const MAX_PRODUCT_IMAGES = 5;

export const fallbackSettings: StoreSettings = {
  id: 1,
  store_name: 'Prisha Crafts & Arts',
  whatsapp_number: '7709191609',
  origin_city: 'Talegaon, Pune',
};

export const fallbackCategories: CategoryInfo[] = [
  {
    id: 'cat-stool-covers',
    name: 'Stool Covers',
    slug: 'stool-covers',
    blurb:
      'Handwoven woollen and velvet chowki & stool covers for pooja and festive seating.',
    image:
      'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=1000&q=85',
    displayOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-wall-hangings',
    name: 'Wall Hangings',
    slug: 'wall-hangings',
    blurb:
      'Traditional swastik, lotus, and festive woollen wall hangings to brighten your entrance.',
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=85',
    displayOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-rangoli-mats',
    name: 'Rangoli Mats',
    slug: 'rangoli-mats',
    blurb:
      'Reusable handcrafted rangoli mats in vibrant marigold, kumkum, and emerald shades.',
    image:
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=85',
    displayOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-torans',
    name: 'Torans & Door Decor',
    slug: 'torans-door-decor',
    blurb:
      'Handmade bandhanwars and floral garlands crafted for auspicious beginnings.',
    image:
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=85',
    displayOrder: 4,
    isActive: true,
  },
  {
    id: 'cat-pooja-essentials',
    name: 'Pooja Essentials',
    slug: 'pooja-essentials',
    blurb:
      'Hand-decorated aasans, thalposh, and festive pooja mat sets for your home temple.',
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85',
    displayOrder: 5,
    isActive: true,
  },
];

export const fallbackProducts: Product[] = [
  {
    id: 'prod-swastik-stool-cover',
    categoryId: 'cat-stool-covers',
    subcategory: 'Diwali',
    slug: 'handcrafted-swastik-stool-cover',
    name: 'Handcrafted Swastik Stool Cover',
    category: 'Stool Covers',
    description:
      'Vibrant woollen handcrafted stool/chowki cover featuring a traditional red swastik center with layered marigold yellow, saffron, and emerald green fringed borders.',
    price: 799,
    weight: 450,
    stock: 10,
    image:
      'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1605647540924-852290f6b0d5?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: ['Marigold & Kumkum'],
    badge: 'Bestseller',
    isActive: true,
  },
  {
    id: 'prod-festive-wall-hanging',
    categoryId: 'cat-wall-hangings',
    subcategory: 'Festive Decor',
    slug: 'traditional-woollen-swastik-wall-hanging',
    name: 'Traditional Woollen Swastik Wall Hanging',
    category: 'Wall Hangings',
    description:
      'Round hand-tufted festive wall hanging in bright saffron, maroon, white, and green yarn — ideal for living rooms, pooja rooms, and auspicious gifting.',
    price: 649,
    weight: 320,
    stock: 12,
    image:
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: ['Yellow & Maroon'],
    badge: 'Handmade',
    isActive: true,
  },
  {
    id: 'prod-marigold-rangoli-mat',
    categoryId: 'cat-rangoli-mats',
    subcategory: 'Diwali',
    slug: 'reusable-marigold-rangoli-mat',
    name: 'Reusable Marigold Rangoli Mat',
    category: 'Rangoli Mats',
    description:
      'Easy-to-place, reusable handcrafted rangoli mat crafted with plush festive yarn in traditional temple hues. Washable, durable, and zero mess.',
    price: 549,
    weight: 300,
    stock: 15,
    image:
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: ['Saffron & Green'],
    badge: 'New',
    isActive: true,
  },
  {
    id: 'prod-festive-door-toran',
    categoryId: 'cat-torans',
    subcategory: 'Housewarming',
    slug: 'handmade-festive-door-toran',
    name: 'Handmade Festive Door Toran',
    category: 'Torans & Door Decor',
    description:
      'Richly layered handcrafted bandhanwar with bright festive accents designed to welcome warmth and positivity at your main entrance.',
    price: 499,
    weight: 220,
    stock: 14,
    image:
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: ['Red & Gold'],
    badge: 'Festive',
    isActive: true,
  },
  {
    id: 'prod-pooja-thalposh-set',
    categoryId: 'cat-pooja-essentials',
    subcategory: 'Pooja',
    slug: 'handcrafted-pooja-mat-set',
    name: 'Handcrafted Pooja Mat & Thalposh Set',
    category: 'Pooja Essentials',
    description:
      'Complete handcrafted pooja aasan and thalposh set finished with neat fringed edges and vibrant traditional colors for daily worship and festivals.',
    price: 899,
    weight: 500,
    stock: 8,
    image:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85',
    images: [
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=1000&q=85',
    ],
    colors: ['Kumkum & Ivory'],
    badge: 'Limited',
    isActive: true,
  },
];

export const categoryList = fallbackCategories;
export const products = fallbackProducts;
export const featuredProducts = fallbackProducts.slice(0, 3);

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
  const message = `Hi ${STORE_NAME}! I'd like to order: ${product.name}${colorPart} — ₹${product.price}. Please share the details.`;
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
    `Hi ${STORE_NAME}! New order request:`,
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
    `Hi ${STORE_NAME}! I have a question about your products.`,
  )}`;
}