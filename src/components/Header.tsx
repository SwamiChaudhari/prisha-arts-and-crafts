import { Menu, Search, X } from 'lucide-react';
import { LogoMark } from '@/components/LogoMark';
import { categoryList } from '@/data/products';
import type { Category } from '@/types/product';

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  isMenuOpen: boolean;
  onMenuToggle: () => void;
  onCategorySelect: (category: Category | 'All') => void;
}

export function Header({
  searchValue,
  onSearchChange,
  isMenuOpen,
  onMenuToggle,
  onCategorySelect,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE8E4] bg-[#FAF7F5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-w-0 shrink-0 items-center gap-2.5" aria-label="Happiness Store home">
          <LogoMark size="sm" />
          <div className="hidden min-[390px]:block">
            <p className="font-display text-[16px] leading-none text-[#3B2823]">Happiness</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.25em] text-[#D6636C]">Store</p>
          </div>
        </a>

        <div className="relative hidden min-w-0 flex-1 md:block md:max-w-md md:mx-auto">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a8882]" />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search little joys..."
            aria-label="Search products"
            className="h-11 w-full rounded-full border border-[#eadfda] bg-white pl-11 pr-11 text-sm text-[#3B2823] outline-none transition placeholder:text-[#a69690] focus:border-[#EA848A] focus:ring-4 focus:ring-[#EA848A]/10"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#7A6560] transition hover:bg-[#f8e8e5] hover:text-[#3B2823]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <nav aria-label="Main navigation" className="ml-auto hidden items-center gap-6 md:flex">
          {categoryList.slice(0, 4).map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => onCategorySelect(category.name)}
              className="text-sm font-semibold text-[#7A6560] transition hover:text-[#D6636C]"
            >
              {category.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onCategorySelect('All')}
            className="min-h-11 rounded-full bg-[#EA848A] px-4 text-sm font-bold text-white shadow-[0_5px_14px_rgba(214,99,108,0.2)] transition hover:bg-[#D6636C]"
          >
            Shop all
          </button>
        </nav>

        <button
          type="button"
          onClick={onMenuToggle}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#eadfda] text-[#3B2823] transition hover:border-[#EA848A] hover:bg-white md:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div className="border-t border-[#EFE8E4] px-4 py-3 md:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a8882]" />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search little joys..."
            aria-label="Search products"
            className="h-11 w-full rounded-full border border-[#eadfda] bg-white pl-11 pr-11 text-sm text-[#3B2823] outline-none placeholder:text-[#a69690] focus:border-[#EA848A] focus:ring-4 focus:ring-[#EA848A]/10"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#7A6560] hover:bg-[#f8e8e5]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {isMenuOpen && (
        <div className="animate-slide-down border-t border-[#EFE8E4] bg-white px-4 py-5 shadow-[0_12px_30px_rgba(59,40,35,0.08)] md:hidden">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9a8882]">Browse the good stuff</p>
          <div className="grid grid-cols-2 gap-2">
            {categoryList.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => onCategorySelect(category.name)}
                className="min-h-11 rounded-xl bg-[#FAF7F5] px-3 text-left text-sm font-semibold text-[#3B2823] transition hover:bg-[#f8e8e5]"
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
