import { useCallback, useEffect, useState } from 'react';
import type { Product } from '@/types/product';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  weight: number;
  image: string;
  stock: number;
  quantity: number;
  selectedColor?: string;
}

const STORAGE_KEY = 'happiness-store-cart-v1';

const normalizeColor = (color?: string) => (color ?? '').trim();

const cartItemKey = (productId: string, selectedColor?: string) =>
  `${productId}__${normalizeColor(selectedColor).toLowerCase() || 'default'}`;

function sanitizeItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const items: CartItem[] = [];
  for (const raw of value) {
    if (typeof raw !== 'object' || raw === null) continue;
    const record = raw as Record<string, unknown>;
    const productId = typeof record.productId === 'string' ? record.productId : '';
    const quantity = Number(record.quantity);
    if (!productId || !Number.isFinite(quantity) || quantity < 1) continue;
    const selectedColor =
      typeof record.selectedColor === 'string' && record.selectedColor.trim()
        ? record.selectedColor.trim()
        : undefined;
    items.push({
      productId,
      name: typeof record.name === 'string' ? record.name : 'Little joy',
      price: Number(record.price) || 0,
      weight: Number(record.weight) || 0,
      image: typeof record.image === 'string' ? record.image : '',
      stock: Number.isFinite(Number(record.stock)) && Number(record.stock) > 0 ? Number(record.stock) : 99,
      quantity: Math.floor(quantity),
      selectedColor,
    });
  }
  return items;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? sanitizeItems(JSON.parse(saved)) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable (private mode); cart stays in memory
    }
  }, [items]);

  const addItem = useCallback(
    (product: Product, quantity = 1, selectedColor?: string) => {
      const stock = product.stock ?? 0;
      if (stock <= 0) return;
      const normalizedColor = normalizeColor(selectedColor) || undefined;
      const targetKey = cartItemKey(product.id, normalizedColor);

      setItems((current) => {
        const existing = current.find(
          (item) => cartItemKey(item.productId, item.selectedColor) === targetKey
        );
        if (existing) {
          return current.map((item) =>
            cartItemKey(item.productId, item.selectedColor) === targetKey
              ? {
                  ...item,
                  price: product.price,
                  weight: product.weight ?? item.weight,
                  stock,
                  quantity: Math.min(item.quantity + quantity, stock),
                }
              : item
          );
        }
        return [
          ...current,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            weight: product.weight ?? 0,
            image: product.image,
            stock,
            quantity: Math.min(quantity, stock),
            selectedColor: normalizedColor,
          },
        ];
      });
    },
    []
  );

  const setQuantity = useCallback(
    (productId: string, quantity: number, selectedColor?: string) => {
      const targetKey = cartItemKey(productId, selectedColor);
      setItems((current) =>
        current.map((item) =>
          cartItemKey(item.productId, item.selectedColor) === targetKey
            ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
            : item
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, selectedColor?: string) => {
    const targetKey = cartItemKey(productId, selectedColor);
    setItems((current) =>
      current.filter((item) => cartItemKey(item.productId, item.selectedColor) !== targetKey)
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const reconcile = useCallback((products: Product[]) => {
    setItems((current) => {
      const next: CartItem[] = [];
      for (const item of current) {
        const product = products.find((candidate) => candidate.id === item.productId);
        if (!product || product.isActive === false) continue;
        const stock = product.stock ?? 0;
        if (stock <= 0) continue;
        const availableColors = Array.isArray(product.colors) ? product.colors : [];
        const validColor =
          item.selectedColor &&
          (availableColors.length === 0 ||
            availableColors.some((c) => c.toLowerCase() === item.selectedColor!.toLowerCase()))
            ? item.selectedColor
            : undefined;

        next.push({
          ...item,
          name: product.name,
          price: product.price,
          weight: product.weight ?? item.weight,
          image: product.image || item.image,
          stock,
          quantity: Math.min(item.quantity, stock),
          selectedColor: validColor,
        });
      }
      return next;
    });
  }, []);

  return { items, addItem, setQuantity, removeItem, clearCart, reconcile };
}