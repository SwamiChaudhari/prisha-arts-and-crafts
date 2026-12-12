import { ArrowRight, Box, Heart, MapPin, Sparkles } from 'lucide-react';
import { categoryList } from '@/data/products';

interface HeroProps {
  onShopNow: () => void;
}

export function Hero({ onShopNow }: HeroProps) {
  const lampImage = categoryList[0].image;
  const giftImage = 'https://images.pexels.com/photos/4841374/pexels-photo-4841374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
  const stationeryImage = categoryList[5].image;
  const vaseImage = 'https://images.pexels.com/photos/29904622/pexels-photo-29904622.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

  return (
    <section className="relative isolate grid min-h-[520px] overflow-hidden rounded-3xl border border-[#ffcbd4] bg-gradient-to-br from-[#FFE4E6] via-[#ffdfe4] to-[#fff4ed] px-6 py-7 shadow-[0_16px_36px_rgba(255,111,142,0.12)] sm:px-10 sm:py-9 lg:grid-cols-[1.04fr_.96fr] lg:px-10 lg:py-11">
      <div className="absolute -left-16 -top-20 -z-10 h-64 w-64 rounded-full border-[20px] border-white/25 bg-[#ffb4c3]/20" />
      <div className="absolute bottom-[-80px] left-[36%] -z-10 h-72 w-72 rounded-full bg-white/25" />
      <div className="absolute right-[-60px] top-[-70px] -z-10 h-72 w-72 rounded-full bg-[#ff9db3]/25" />

      <div className="relative z-10 flex flex-col justify-center">
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#ff5278] shadow-sm">
          <Sparkles className="h-4 w-4" /> Curated with care
        </div>
        <h1 className="max-w-xl font-display text-[42px] leading-[1.12] text-[#502A2E] sm:text-[56px] lg:text-[62px]">
          Things That Bring <span className="text-[#FF5278]">Happiness</span> <Heart className="mb-1 inline-block h-9 w-9 fill-[#FF6F8E] text-[#FF6F8E] sm:h-11 sm:w-11" strokeWidth={1.5} />
        </h1>
        <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#6f4d53] sm:text-base">
          Night lamps, return gifts, festive specials and everyday delights for every age — packed with care and dispatched from Pune.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <button type="button" onClick={onShopNow} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FF6F8E] px-5 text-sm font-bold text-white shadow-[0_8px_18px_rgba(255,111,142,0.26)] transition hover:bg-[#e95376] active:scale-[0.98]">Shop Now <ArrowRight className="h-4 w-4" /></button>
          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-[11px] font-semibold text-[#6d4c53] shadow-sm"><MapPin className="h-4 w-4 text-[#ff5278]" /> Dispatched from Pune</span>
          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-[11px] font-semibold text-[#6d4c53] shadow-sm"><Box className="h-4 w-4 text-[#ff5278]" /> Fair, weight-based shipping</span>
          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white/90 px-3.5 text-[11px] font-semibold text-[#6d4c53] shadow-sm"><Heart className="h-4 w-4 fill-[#ff5278] text-[#ff5278]" /> Easy WhatsApp ordering</span>
        </div>
      </div>

      <div className="relative mt-8 min-h-[280px] lg:mt-0 lg:min-h-0">
        <div className="absolute right-[29%] top-[4%] h-[68%] w-[48%] overflow-hidden rounded-[50%] border-8 border-white/35 bg-[#fff2bf] shadow-[0_16px_30px_rgba(154,85,72,0.18)] sm:right-[28%] sm:w-[44%]">
          <img src={lampImage} alt="Glowing moon lamp" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#ffe7a4]/20 mix-blend-screen" />
        </div>
        <div className="absolute bottom-[10%] right-[1%] h-[49%] w-[43%] rotate-2 overflow-hidden rounded-2xl border-8 border-white/70 bg-[#d69468] shadow-[0_15px_28px_rgba(154,85,72,0.2)] sm:right-[3%]">
          <img src={giftImage} alt="Gift box ready to give" className="h-full w-full object-cover" />
        </div>
        <div className="absolute bottom-[4%] left-[9%] z-10 flex h-[31%] w-[39%] rotate-[-5deg] items-center justify-center overflow-hidden rounded-xl border-[6px] border-white bg-[#fffaf0] px-3 text-center shadow-[0_10px_18px_rgba(154,85,72,0.18)] sm:left-[4%]">
          <p className="font-display text-lg leading-tight text-[#8d4f4f] sm:text-xl">Spread<br />Happiness <Heart className="inline h-4 w-4 fill-[#ff5278] text-[#ff5278]" /></p>
        </div>
        <div className="absolute left-[3%] top-[21%] h-[27%] w-[20%] rotate-[-8deg] overflow-hidden rounded-full border-4 border-white/80 bg-white shadow-[0_9px_17px_rgba(154,85,72,0.15)] sm:left-[7%]">
          <img src={vaseImage} alt="Small vase with flowers" className="h-full w-full object-cover" />
        </div>
        <img src={stationeryImage} alt="Happy stationery card" className="absolute left-[33%] top-[65%] hidden h-[17%] w-[16%] rotate-12 rounded-lg object-cover opacity-80 shadow-md sm:block" />
        <Sparkles className="absolute left-[17%] top-[6%] h-12 w-12 text-[#ff5278]" strokeWidth={1.5} />
        <Heart className="absolute right-[3%] top-[3%] h-10 w-10 rotate-12 text-[#ff5278]" strokeWidth={1.8} />
        <div className="absolute bottom-0 right-2 flex gap-2"><span className="h-2.5 w-2.5 rounded-full bg-[#ff5278]" /><span className="h-2.5 w-2.5 rounded-full bg-[#ff98ab]" /><span className="h-2.5 w-2.5 rounded-full bg-white" /></div>
      </div>
    </section>
  );
}
