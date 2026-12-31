import { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import type { Product } from '@/types/product';
import { getColorHex } from '@/utils/colors';

interface ProductDetailModalProps {
  product: Product;
  whatsappNumber?: string;
  onClose: () => void;
  onAdd: (product: Product, quantity: number, selectedColor?: string) => void;
}

export function ProductDetailModal({ product, whatsappNumber, onClose, onAdd }: ProductDetailModalProps) {
  const stock = product.stock ?? 0;
  const isInStock = stock > 0;
  const [quantity, setQuantity] = useState(1);

  const colors = useMemo(() => {
    if (!Array.isArray(product.colors)) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const raw of product.colors) {
      if (typeof raw !== 'string') continue;
      const cleaned = raw.trim().replace(/\s+/g, ' ');
      if (!cleaned) continue;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(cleaned);
    }
    return list;
  }, [product.colors]);

  const [selectedColor, setSelectedColor] = useState<string>(() => colors[0] ?? '');

  const gallery = useMemo(() => {
    const fromArray = Array.isArray(product.images)
      ? product.images.map((url) => url?.trim()).filter((url): url is string => Boolean(url))
      : [];
    if (fromArray.length > 0) return Array.from(new Set(fromArray)).slice(0, 5);
    const fallback = product.image?.trim();
    return fallback ? [fallback] : [];
  }, [product.image, product.images]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    setQuantity(1);
    setSelectedColor(colors[0] ?? '');
  }, [product.id, colors]);

  const activeImage = gallery[activeIndex] ?? gallery[0] ?? product.image;
  const hasGallery = gallery.length > 1;
  const hasColors = colors.length > 0;

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleAdd = () => {
    if (!isInStock) return;
    if (hasColors && !selectedColor) return;
    onAdd(product, quantity, hasColors ? selectedColor : undefined);
  };

  const whatsappInquiryText =
    hasColors && selectedColor
      ? `Hi Prisha Crafts & Arts! I have a question about: ${product.name} (Color: ${selectedColor}) — ₹${product.price}.`
      : `Hi Prisha Crafts & Arts! I have a question about: ${product.name} — ₹${product.price}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#502A2E]/35 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        onMouseDown={(event) => event.stopPropagation()}
        className="animate-sheet relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-[0_20px_70px_rgba(80,42,46,0.2)] sm:max-w-3xl sm:rounded-3xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#502A2E] shadow-sm transition hover:bg-[#FFE4E6]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid sm:grid-cols-[.9fr_1.1fr]">
          <div className="flex flex-col bg-[#FFF0F2]">
            <div className="relative aspect-square overflow-hidden sm:min-h-[380px]">
              {activeImage && (
                <img
                  src={activeImage}
                  alt={`${product.name} - image ${activeIndex + 1}`}
                  className="h-full w-full object-cover"
                />
              )}

              {hasGallery && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#502A2E] shadow-sm transition hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#502A2E] shadow-sm transition hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                  <span className="absolute bottom-3 right-3 rounded-full bg-[#502A2E]/75 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                    {activeIndex + 1} / {gallery.length}
                  </span>
                </>
              )}
            </div>

            {hasGallery && (
              <div className="flex gap-2 overflow-x-auto p-3 scrollbar-none">
                {gallery.map((src, index) => (
                  <button
                    key={`${src}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View image ${index + 1} of ${gallery.length}`}
                    className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      index === activeIndex
                        ? 'border-[#FF6F8E] opacity-100 shadow-sm'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={src}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-9">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFF0F2] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#FF5278]">
                {product.category}
              </span>
              {product.subcategory && (
                <span className="rounded-full border border-[#FFD6DC] bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-[#805961]">
                  {product.subcategory}
                </span>
              )}
            </div>
            <h2
              id="product-detail-title"
              className="mt-5 font-display text-3xl leading-tight text-[#502A2E] sm:text-4xl"
            >
              {product.name}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#805961]">{product.description}</p>

            {hasColors && (
              <div className="mt-5 space-y-2">
                <p className="text-xs font-semibold text-[#805961]">
                  Color: <span className="font-bold text-[#502A2E]">{selectedColor || 'Select a color'}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {colors.map((colorName) => {
                    const isSelected = selectedColor === colorName;
                    return (
                      <button
                        key={colorName}
                        type="button"
                        onClick={() => setSelectedColor(colorName)}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? 'border-[#FF6F8E] bg-[#FFF0F2] text-[#502A2E] ring-2 ring-[#FF6F8E]/25'
                            : 'border-[#FFD6DC] bg-white text-[#805961] hover:border-[#FF6F8E]/60'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                          style={{ background: getColorHex(colorName) }}
                        />
                        {colorName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-6 grid gap-2 text-xs font-semibold text-[#805961]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FF5278]" /> Packed with care in Pune
              </span>
              <span className="inline-flex items-center gap-2">
                <Heart
                  className={`h-4 w-4 ${isInStock ? 'fill-[#FF5278] text-[#FF5278]' : 'text-[#a79097]'}`}
                />{' '}
                {isInStock ? `${stock} pieces available` : 'Currently out of stock'}
              </span>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-[#FFD6DC] pt-6">
              <span className="font-body text-2xl font-bold text-[#502A2E]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {isInStock ? (
                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-full border border-[#FFD6DC] bg-white">
                    <button
                      type="button"
                      aria-label="Reduce quantity"
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      disabled={quantity <= 1}
                      className="flex h-11 w-10 items-center justify-center rounded-full text-[#502A2E] disabled:opacity-30"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((value) => Math.min(stock, value + 1))}
                      disabled={quantity >= stock}
                      className="flex h-11 w-10 items-center justify-center rounded-full text-[#502A2E] disabled:opacity-30"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleAdd}
                    disabled={hasColors && !selectedColor}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white transition hover:bg-[#e95376] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to Cart
                  </button>
                </div>
              ) : (
                <span className="rounded-xl bg-[#F1EDEE] px-4 py-3 text-xs font-bold text-[#805961]">
                  Out of stock
                </span>
              )}
            </div>

            {isInStock && (
              <a
                href={`https://wa.me/${(whatsappNumber ?? '').replace(/\D/g, '')}?text=${encodeURIComponent(
                  whatsappInquiryText,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex min-h-10 items-center justify-center gap-2 text-xs font-bold text-[#638064] transition hover:text-[#25D366]"
              >
                <MessageCircle className="h-4 w-4" /> Quick WhatsApp inquiry
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}