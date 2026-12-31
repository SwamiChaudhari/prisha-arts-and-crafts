import { ArrowRight, Box, Heart, MapPin, Sparkles } from 'lucide-react';
import type { CategoryInfo } from '@/types/product';

interface HeroProps {
  onShopNow: () => void;
  categories: CategoryInfo[];
}

const BOUQUET_IMAGE =
  'https://www.grandmashousediy.com/wp-content/uploads/fabric-diy-craft-flowers-bouqet.jpg';
const CRAFT_DECOR_IMAGE =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRELS7L_gFS5pvZIcITVtKrZu0OlWdQ3ah_9XH9znRzqmafrIykXVguLZIG&s=10';
const RECTANGLE_CRAFT_IMAGE =
  'https://thumbs.dreamstime.com/b/handmade-souvenirs-lake-titicaca-peru-handmade-souvenirs-uros-islands-lake-titicaca-peru-192956165.jpg';

export function Hero({ onShopNow, categories }: HeroProps) {
  const accentImage = categories[0]?.image ?? CRAFT_DECOR_IMAGE;
  const badgeLogo = '/logo.png';

  return (
    <section className="relative isolate grid min-h-[520px] overflow-hidden rounded-3xl border border-[#E8C98A] bg-gradient-to-br from-[#FDF6E9] via-[#FFF3DC] to-[#F9E7D2] px-6 py-7 shadow-[0_16px_36px_rgba(139,30,30,0.12)] sm:px-10 sm:py-9 lg:grid-cols-[1.04fr_.96fr] lg:px-10 lg:py-11">
      <div className="absolute -left-16 -top-20 -z-10 h-64 w-64 rounded-full border-[20px] border-[#E8C98A]/35 bg-[#E89B14]/15" />
      <div className="absolute bottom-[-80px] left-[36%] -z-10 h-72 w-72 rounded-full bg-[#8B1E1E]/5" />
      <div className="absolute right-[-60px] top-[-70px] -z-10 h-72 w-72 rounded-full bg-[#1B5E20]/10" />

      <div className="relative z-10 flex flex-col justify-center">
        <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[#E8C98A] bg-white/90 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8B1E1E] shadow-sm">
          <Sparkles className="h-4 w-4 text-[#E89B14]" /> Handmade with Love
        </div>

        <h1 className="max-w-xl font-display text-[40px] leading-[1.12] text-[#2E1B16] sm:text-[54px] lg:text-[60px]">
          Crafted by Hand,{' '}
          <span className="text-[#8B1E1E]">Welcomed Home</span>{' '}
          <Heart className="mb-1 inline-block h-9 w-9 fill-[#E89B14] text-[#E89B14] sm:h-11 sm:w-11" strokeWidth={1.5} />
        </h1>

        <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#6B534A] sm:text-base">
          Stool covers, wall hangings, rangoli mats, torans, and pooja essentials — crafted with care and dispatched from Talegaon, Pune.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onShopNow}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#8B1E1E] px-5 text-sm font-bold text-[#FDF6E9] shadow-[0_8px_18px_rgba(139,30,30,0.26)] transition hover:bg-[#6E1414] active:scale-[0.98]"
          >
            Shop Handcrafts <ArrowRight className="h-4 w-4" />
          </button>

          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E8C98A]/70 bg-white/90 px-3.5 text-[11px] font-semibold text-[#2E1B16] shadow-sm">
            <MapPin className="h-4 w-4 text-[#1B5E20]" /> Dispatched from Talegaon, Pune
          </span>

          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E8C98A]/70 bg-white/90 px-3.5 text-[11px] font-semibold text-[#2E1B16] shadow-sm">
            <Box className="h-4 w-4 text-[#E89B14]" /> Fair, weight-based shipping
          </span>

          <span className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#E8C98A]/70 bg-white/90 px-3.5 text-[11px] font-semibold text-[#2E1B16] shadow-sm">
            <Heart className="h-4 w-4 fill-[#8B1E1E] text-[#8B1E1E]" /> Easy WhatsApp ordering
          </span>
        </div>
      </div>

      <div className="relative mt-8 min-h-[280px] lg:mt-0 lg:min-h-0">
        <div className="absolute right-[29%] top-[4%] h-[68%] w-[48%] overflow-hidden rounded-[50%] border-8 border-[#FDF6E9] bg-[#FFF8EC] shadow-[0_16px_30px_rgba(139,30,30,0.18)] sm:right-[28%] sm:w-[44%]">
          <img src={BOUQUET_IMAGE} alt="Handmade fabric craft flower bouquet" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[#E89B14]/10 mix-blend-multiply" />
        </div>

        <div className="absolute bottom-[10%] right-[1%] h-[49%] w-[43%] rotate-2 overflow-hidden rounded-2xl border-8 border-[#FDF6E9] bg-[#8B1E1E]/10 shadow-[0_15px_28px_rgba(139,30,30,0.2)] sm:right-[3%]">
          <img src={CRAFT_DECOR_IMAGE} alt="Handcrafted home decor piece" className="h-full w-full object-cover" />
        </div>

        <div className="absolute bottom-[4%] left-[9%] z-10 h-[31%] w-[39%] rotate-[-5deg] overflow-hidden rounded-xl border-[6px] border-[#FDF6E9] bg-[#FFF8EC] shadow-[0_10px_18px_rgba(139,30,30,0.22)] sm:left-[4%]">
          <img
            src={RECTANGLE_CRAFT_IMAGE}
            alt="Handmade woven crafts and textiles"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="absolute left-[3%] top-[21%] h-[27%] w-[20%] rotate-[-8deg] overflow-hidden rounded-full border-4 border-[#E8C98A] bg-[#FDF6E9] shadow-[0_9px_17px_rgba(139,30,30,0.16)] sm:left-[7%]">
          <img src={badgeLogo} alt="Prisha Crafts and Arts badge" className="h-full w-full object-cover" />
        </div>

        <img
          src={accentImage}
          alt="Handmade festive craft detail"
          className="absolute left-[33%] top-[65%] hidden h-[17%] w-[16%] rotate-12 rounded-lg border-2 border-[#E8C98A] object-cover opacity-90 shadow-md sm:block"
        />

        <Sparkles className="absolute left-[17%] top-[6%] h-12 w-12 text-[#E89B14]" strokeWidth={1.5} />
        <Heart className="absolute right-[3%] top-[3%] h-10 w-10 rotate-12 text-[#8B1E1E]" strokeWidth={1.8} />

        <div className="absolute bottom-0 right-2 flex gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#8B1E1E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E89B14]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#1B5E20]" />
        </div>
      </div>
    </section>
  );
}