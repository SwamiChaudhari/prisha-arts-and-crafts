import { Heart, MapPin, PackageCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  return (
    <section className="relative overflow-hidden rounded-[26px] border border-[#efc5c1] bg-gradient-to-br from-[#f8d1cc] via-[#fff4ed] to-[#fffaf2] px-5 py-8 shadow-[0_14px_36px_rgba(214,99,108,0.1)] sm:px-9 sm:py-11">
      <div className="absolute -right-5 -top-7 text-[#EA848A]/30">
        <Sparkles className="h-28 w-28" strokeWidth={1} />
      </div>
      <Heart className="absolute right-10 top-9 h-7 w-7 rotate-12 fill-[#EA848A]/20 text-[#D6636C]/40" strokeWidth={1.4} />
      <Heart className="absolute bottom-5 right-24 h-4 w-4 -rotate-12 fill-[#F4BC64]/30 text-[#D9a54d]/60" strokeWidth={1.6} />
      <div className="relative max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.17em] text-[#D6636C]">
          <Sparkles className="h-3.5 w-3.5" /> Curated with care
        </div>
        <h1 className="max-w-lg font-display text-[34px] leading-[1.08] text-[#3B2823] sm:text-[48px]">
          Things That Bring <span className="text-[#D6636C]">Happiness</span>
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-6 text-[#7A6560] sm:text-[15px]">
          Night lamps, return gifts, festive specials and everyday delights for every age — packed with care and dispatched from Pune.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onShopNow}
            className="min-h-12 rounded-xl bg-[#EA848A] px-7 text-sm font-bold text-white shadow-[0_8px_20px_rgba(214,99,108,0.25)] transition hover:bg-[#D6636C] active:scale-[0.98]"
          >
            Shop Now
          </button>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-2 text-[11px] font-semibold text-[#6c5751] shadow-sm">
            <MapPin className="h-3.5 w-3.5 text-[#D6636C]" /> Dispatched from Pune
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-2 text-[11px] font-semibold text-[#6c5751] shadow-sm">
            <PackageCheck className="h-3.5 w-3.5 text-[#D6636C]" /> Fair, weight-based shipping
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-2 text-[11px] font-semibold text-[#6c5751] shadow-sm">
            <Heart className="h-3.5 w-3.5 fill-[#D6636C] text-[#D6636C]" /> Easy WhatsApp ordering
          </span>
        </div>
      </div>
    </section>
  );
}
