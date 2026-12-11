import { ChevronRight } from 'lucide-react';
import type { Category } from '@/types/product';

interface CategoryBarProps {
  selectedCategory: Category | 'All';
  onCategoryChange: (category: Category | 'All') => void;
  categories: Array<Category | 'All'>;
}

export function CategoryBar({ selectedCategory, onCategoryChange, categories }: CategoryBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-all duration-200 ${
              isSelected
                ? 'bg-[#EA848A] text-white shadow-[0_5px_14px_rgba(234,132,138,0.24)]'
                : 'border border-[#eadfda] bg-white text-[#7A6560] hover:border-[#EA848A] hover:text-[#D6636C]'
            }`}
          >
            {category}
          </button>
        );
      })}
      <ChevronRight className="ml-auto hidden h-4 w-4 shrink-0 text-[#b5a29b] sm:block" />
    </div>
  );
}
