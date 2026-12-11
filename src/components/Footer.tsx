import { Heart, MapPin, MessageCircle } from 'lucide-react';
import { LogoMark } from '@/components/LogoMark';
import { categoryList, whatsappGeneralUrl } from '@/data/products';
import type { Category } from '@/types/product';

interface FooterProps {
  onCategorySelect: (category: Category | 'All') => void;
}

export function Footer({ onCategorySelect }: FooterProps) {
  return (
    <footer className="mt-16 bg-[#F4ECE8]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr] md:py-16 lg:px-8">
        <div>
          <div className="flex items-center gap-3"><LogoMark size="md" /><div><p className="font-display text-xl text-[#3B2823]">Happiness Store</p><p className="mt-1 text-xs font-medium text-[#7A6560]">Things That Bring Happiness</p></div></div>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#7A6560]">Small, thoughtful things for gifting, keeping, and making an ordinary day feel a little more lovely.</p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-2 text-xs font-semibold text-[#6e5b54]"><MapPin className="h-4 w-4 text-[#D6636C]" /> Dispatched from Pune, Maharashtra</span>
        </div>
        <div>
          <h2 className="font-heading text-sm font-bold text-[#3B2823]">Shop the good stuff</h2>
          <div className="mt-4 grid grid-cols-1 gap-2.5">
            {categoryList.map((category) => <button key={category.name} type="button" onClick={() => onCategorySelect(category.name)} className="w-fit text-sm text-[#7A6560] transition hover:text-[#D6636C]">{category.name}</button>)}
          </div>
        </div>
        <div>
          <h2 className="font-heading text-sm font-bold text-[#3B2823]">Need a little help?</h2>
          <p className="mt-4 text-sm leading-6 text-[#7A6560]">Tell us who you’re gifting for and we’ll help you find something just right.</p>
          <a href={whatsappGeneralUrl()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white transition hover:brightness-95"><MessageCircle className="h-5 w-5" /> Chat on WhatsApp</a>
        </div>
      </div>
      <div className="border-t border-[#e7dcd6] px-4 py-5 text-center text-xs text-[#9a8882]"><span className="inline-flex items-center gap-1">Made with <Heart className="h-3.5 w-3.5 fill-[#D6636C] text-[#D6636C]" /> for happier days</span></div>
    </footer>
  );
}
