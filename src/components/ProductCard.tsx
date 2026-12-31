import { useMemo } from 'react';
import { Images, Plus, Star } from 'lucide-react';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  onView: (product: Product) => void;
  onAdd: (product: Product, quantity?: number, selectedColor?: string) => void;
}

export function ProductCard({ product, onView, onAdd }: ProductCardProps) {
  const stock = product.stock ?? 0;
  const isInStock = stock > 0;

  const hasColors = useMemo(
    () =>
      Array.isArray(product.colors) &&
      product.colors.some((color) => typeof color === 'string' && color.trim().length > 0),
    [product.colors],
  );

  const gallery = useMemo(() => {
    const fromArray = Array.isArray(product.images)
      ? product.images.map((url) => url?.trim()).filter((url): url is string => Boolean(url))
      : [];
    if (fromArray.length > 0) return Array.from(new Set(fromArray)).slice(0, 5);
    const fallback = product.image?.trim();
    return fallback ? [fallback] : [];
  }, [product.image, product.images]);

  const coverImage = gallery[0] ?? product.image;
  const showGalleryCount = gallery.length > 1;

  const handleAddClick = () => {
    if (!isInStock) return;
    if (hasColors) {
      onView(product);
      return;
    }
    onAdd(product, 1, undefined);
  };

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#E8C98A] bg-white shadow-[0_8px_22px_rgba(139,30,30,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(139,30,30,0.16)]">
      <button
        type="button"
        onClick={() => onView(product)}
        className="relative aspect-square w-full overflow-hidden bg-[#FFF8EC] text-left"
      >
        <img
          src={coverImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2E1B16]/20 via-transparent to-transparent opacity-60" />
        <span
          className={`absolute right-2.5 top-2.5 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] backdrop-blur-sm ${
            isInStock ? 'bg-[#E9F5E9]/95 text-[#1B4D2E]' : 'bg-[#F3EFEA]/95 text-[#6B534A]'
          }`}
        >
          {isInStock ? 'In stock' : 'Out of stock'}
        </span>
        {showGalleryCount && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#2E1B16]/80 px-2 py-1 text-[9px] font-bold text-white backdrop-blur-sm">
            <Images className="h-3 w-3" /> {gallery.length}
          </span>
        )}
        {product.badge && (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#FFF3C4]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#8B5E00] backdrop-blur-sm">
            <Star className="h-3 w-3 fill-[#D49B27] text-[#D49B27]" /> {product.badge}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <button type="button" onClick={() => onView(product)} className="text-left">
          <h2 className="min-h-[40px] line-clamp-2 font-heading text-[13px] font-bold leading-5 text-[#2E1B16] transition hover:text-[#8B1E1E] sm:text-[15px]">
            {product.name}
          </h2>
        </button>

        <p className="mt-2 line-clamp-2 text-[11px] leading-4 text-[#6B534A] sm:text-xs sm:leading-5">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-body text-base font-bold text-[#2E1B16] sm:text-lg">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
        </div>

        {isInStock ? (
          <button
            type="button"
            onClick={handleAddClick}
            className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#8B1E1E] px-2 text-[11px] font-bold text-white transition hover:bg-[#6E1414] active:scale-[0.98] sm:text-xs"
          >
            <Plus className="h-4 w-4" /> Add to Cart
          </button>
        ) : (
          <button
            type="button"
            disabled
            className="mt-4 flex min-h-11 w-full cursor-not-allowed items-center justify-center rounded-xl bg-[#F3EFEA] px-2 text-[11px] font-bold text-[#6B534A] sm:text-xs"
          >
            Out of Stock
          </button>
        )}
      </div>
    </article>
  );
}