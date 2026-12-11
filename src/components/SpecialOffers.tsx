import { Gift, Sparkles, Truck } from 'lucide-react';
import { whatsappGeneralUrl } from '@/data/products';

export function SpecialOffers() {
  return (
    <section className="relative overflow-hidden rounded-[26px] border border-[#e9d3ae] bg-gradient-to-r from-[#fdf0d9] via-[#fff8ec] to-[#fdeee4] px-5 py-7 shadow-[0_10px_30px_rgba(244,188,100,0.14)] sm:px-9 sm:py-8">
      <Sparkles className="absolute -left-4 -top-5 h-20 w-20 text-[#F4BC64]/25" strokeWidth={1} />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#a67425]">
            <Gift className="h-4 w-4" /> Special Offers
          </p>
          <h2 className="font-heading text-xl font-bold text-[#3B2823] sm:text-2xl">Festive Combo Week — up to 20% off</h2>
          <p className="mt-2 text-sm leading-6 text-[#7A6560]">
            Order any night lamp with a return-gift pack, or two custom magnets together, and we’ll tuck a free handwritten note into your parcel. Free shipping above ₹999.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:items-end">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#3B2823] px-4 py-2 text-xs font-bold text-white">
            <Truck className="h-4 w-4 text-[#F4BC64]" /> Free shipping over ₹999
          </span>
          <a
            href={whatsappGeneralUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#EA848A] px-5 text-sm font-bold text-white transition hover:bg-[#D6636C]"
          >
            Ask about this offer
          </a>
        </div>
      </div>
    </section>
  );
}
