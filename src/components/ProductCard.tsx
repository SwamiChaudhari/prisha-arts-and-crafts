import { MessageCircle, Star } from 'lucide-react';
import { whatsappOrderUrl } from '@/data/products';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#EFE8E4] bg-white shadow-[0_6px_22px_rgba(59,40,35,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(59,40,35,0.1)]">
      <div className="relative aspect-square w-full overflow-hidden bg-[#f8f1ed]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3B2823]/15 via-transparent to-transparent opacity-60" />
        <span className="absolute left-2.5 top-2.5 max-w-[calc(100%-24px)] truncate rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#6d5750] backdrop-blur-sm">
          {product.category}
        </span>
        {product.badge && (
          <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#fff7e7]/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#a67425] backdrop-blur-sm">
            <Star className="h-3 w-3 fill-[#F4BC64] text-[#F4BC64]" /> {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <h2 className="min-h-[40px] line-clamp-2 font-heading text-[13px] font-bold leading-5 text-[#3B2823] sm:text-[15px]">
          {product.name}
        </h2>
        <p className="mt-2 line-clamp-2 text-[11px] leading-4 text-[#9a8882] sm:text-xs sm:leading-5">{product.description}</p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-body text-base font-bold text-[#3B2823] sm:text-lg">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="shrink-0 rounded-full bg-[#FAF7F5] px-2 py-1 text-[10px] font-semibold text-[#7A6560]">In stock</span>
        </div>
        <a
          href={whatsappOrderUrl(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-2 text-[11px] font-bold text-white transition hover:brightness-95 active:scale-[0.98] sm:text-xs"
        >
          <MessageCircle className="h-4 w-4" /> Quick Order on WhatsApp
        </a>
      </div>
    </article>
  );
}
