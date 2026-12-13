import { Heart, MapPin, Package, X } from 'lucide-react';
import { whatsappOrderUrl } from '@/data/products';
import type { Product } from '@/types/product';

interface ProductDetailModalProps {
  product: Product;
  whatsappNumber?: string;
  onClose: () => void;
}

export function ProductDetailModal({ product, whatsappNumber, onClose }: ProductDetailModalProps) {
  const stock = product.stock ?? 0;
  const isInStock = stock > 0;

  return <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#502A2E]/35 p-0 backdrop-blur-sm sm:items-center sm:p-5" role="presentation" onMouseDown={onClose}><div role="dialog" aria-modal="true" aria-labelledby="product-detail-title" onMouseDown={(event) => event.stopPropagation()} className="animate-sheet relative max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-[0_20px_70px_rgba(80,42,46,0.2)] sm:max-w-3xl sm:rounded-3xl"><button type="button" onClick={onClose} aria-label="Close product details" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#502A2E] shadow-sm transition hover:bg-[#FFE4E6]"><X className="h-5 w-5" /></button><div className="grid sm:grid-cols-[.9fr_1.1fr]"><div className="aspect-square overflow-hidden bg-[#FFF0F2] sm:aspect-auto sm:min-h-[430px]"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /></div><div className="p-6 sm:p-9"><span className="rounded-full bg-[#FFF0F2] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#FF5278]">{product.category}</span><h2 id="product-detail-title" className="mt-5 font-display text-3xl leading-tight text-[#502A2E] sm:text-4xl">{product.name}</h2><p className="mt-4 text-sm leading-7 text-[#805961]">{product.description}</p><div className="mt-6 grid gap-2 text-xs font-semibold text-[#805961]"><span className="inline-flex items-center gap-2"><Package className="h-4 w-4 text-[#FF5278]" /> {product.weight ?? 0}g indicative weight</span><span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#FF5278]" /> Packed with care in Pune</span><span className="inline-flex items-center gap-2"><Heart className={`h-4 w-4 ${isInStock ? 'fill-[#FF5278] text-[#FF5278]' : 'text-[#a79097]'}`} /> {isInStock ? `${stock} pieces available` : 'Currently out of stock'}</span></div><div className="mt-7 flex items-center justify-between border-t border-[#FFD6DC] pt-6"><span className="font-body text-2xl font-bold text-[#502A2E]">₹{product.price.toLocaleString('en-IN')}</span>{isInStock ? <a href={whatsappOrderUrl(product, whatsappNumber)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#25D366] px-5 text-sm font-bold text-white transition hover:brightness-95">Quick Order</a> : <span className="rounded-xl bg-[#F1EDEE] px-4 py-3 text-xs font-bold text-[#805961]">Out of stock</span>}</div></div></div></div></div>;
}
