import type { Product } from '@/types/product';

const WHATSAPP_NUMBER = '919999999999';

export const categoryList = [];
export const products: Product[] = [];
export const featuredProducts: Product[] = [];

export function whatsappOrderUrl(product: Pick<Product, 'name' | 'price'>, whatsappNumber = WHATSAPP_NUMBER) {
  const message = `Hi Happiness Store! I'd like to order: ${product.name} — ₹${product.price}. Please share the details.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappGeneralUrl(whatsappNumber = WHATSAPP_NUMBER) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hi Happiness Store! I have a question about your products.'
  )}`;
}