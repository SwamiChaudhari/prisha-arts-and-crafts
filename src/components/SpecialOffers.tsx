import { Gift, Sparkles, Truck } from 'lucide-react';
import { whatsappGeneralUrl } from '@/data/products';

export function SpecialOffers() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-[#ffcbd4] bg-gradient-to-r from-[#FFE4E6] via-[#fff0f2] to-[#fff5e8] px-5 py-7 shadow-[0_10px_28px_rgba(255,111,142,0.08)] sm:px-9 sm:py-8">
      <Sparkles className="absolute -left-4 -top-5 h-24 w-24 text-[#ff6f8e]/20" strokeWidth={1} />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ff5278]"><Gift className="h-4 w-4" /> Special Offers</p>
          <h2 className="font-heading text-xl font-bold text-[#502A2E] sm:text-2xl">Festive Combo Week — up to 20% off</h2>
          <p className="mt-2 text-sm leading-6 text-[#805961]">Order any night lamp with a return-gift pack, or two custom magnets together, and we’ll tuck a free handwritten note into your parcel. Free shipping above ₹999.</p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#502A2E] px-4 py-2 text-xs font-bold text-white"><Truck className="h-4 w-4 text-[#ff9db3]" /> Free shipping over ₹999</span>
          <a href={whatsappGeneralUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#FF6F8E] px-5 text-sm font-bold text-white transition hover:bg-[#e95376]">Ask about this offer</a>
        </div>
      </div>
    </section>
  );
}
