import { ArrowUpRight } from 'lucide-react';
import type { CategoryInfo } from '@/types/product';

interface CategoryGridProps {
  categories: CategoryInfo[];
  onCategorySelect: (name: CategoryInfo['name']) => void;
}

export function CategoryGrid({ categories, onCategorySelect }: CategoryGridProps) {
  return (
    <section id="categories" className="scroll-mt-28">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6636C]">Seven shelves of smiles</p>
          <h2 className="font-heading text-2xl font-bold text-[#3B2823] sm:text-3xl">Shop by Category</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {categories.map((category, index) => (
          <button
            key={category.name}
            type="button"
            onClick={() => onCategorySelect(category.name)}
            className={`group relative overflow-hidden rounded-2xl border border-[#EFE8E4] bg-white text-left shadow-[0_6px_22px_rgba(59,40,35,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(59,40,35,0.12)] ${
              index === 0 ? 'sm:col-span-2 sm:row-span-2 aspect-square sm:aspect-auto sm:min-h-[420px]' : 'aspect-[4/3]'
            }`}
          >
            <img src={category.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B2823]/70 via-[#3B2823]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
              <div>
                <h3 className={`font-heading font-bold text-white ${index === 0 ? 'text-lg sm:text-2xl' : 'text-sm sm:text-base'}`}>{category.name}</h3>
                <p className="mt-0.5 text-[11px] font-medium text-white/85 sm:text-xs">{category.blurb}</p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#D6636C] transition group-hover:bg-[#EA848A] group-hover:text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        ))}
        <div className="col-span-2 flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-dashed border-[#e6d8d2] bg-[#fff8ed] p-4 text-center sm:col-span-1 sm:aspect-auto">
          <p className="font-display text-xl text-[#3B2823] sm:text-2xl">Can’t decide?</p>
          <p className="mt-1.5 text-xs leading-5 text-[#7A6560]">Tell us who you’re gifting for on WhatsApp and we’ll help you pick.</p>
        </div>
      </div>
    </section>
  );
}
