import { ChevronRight } from 'lucide-react';
import type { Category } from '@/types/product';

interface CategoryBarProps {
  selectedCategory: Category | 'All';
  onCategoryChange: (category: Category | 'All') => void;
  categories: Array<Category | 'All'>;
}

export function CategoryBar({ selectedCategory, onCategoryChange, categories }: CategoryBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button key={category} type="button" onClick={() => onCategoryChange(category)} className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-bold transition-all duration-200 ${isSelected ? 'bg-[#FF6F8E] text-white shadow-[0_5px_14px_rgba(255,111,142,0.2)]' : 'border border-[#FFD0D8] bg-white text-[#7d555e] hover:border-[#FF6F8E] hover:text-[#FF5278]'}`}>
            {category}
          </button>
        );
      })}
      <ChevronRight className="ml-auto hidden h-4 w-4 shrink-0 text-[#d38d9a] sm:block" />
    </div>
  );
}
