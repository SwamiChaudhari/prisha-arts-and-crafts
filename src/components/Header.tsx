import type { LucideIcon } from 'lucide-react';
import { FlaskConical, Gift, Home, Magnet, Menu, Moon, Pencil, Search, ShoppingBag, Smile, Sparkles, X } from 'lucide-react';
import { LogoMark } from '@/components/LogoMark';
import type { Category, CategoryInfo } from '@/types/product';

interface HeaderProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: () => void;
  isMenuOpen: boolean;
  onMenuToggle: () => void;
  selectedCategory: Category | 'All';
  categories: CategoryInfo[];
  onCategorySelect: (category: Category | 'All') => void;
  cartCount: number;
  onCartClick: () => void;
}

const categoryIcons: Record<string, LucideIcon> = {
  'Night lamps': Moon,
  'Return gifts': Gift,
  'Custom fridge magnet': Magnet,
  'Tiffins and bottles': FlaskConical,
  'Festive specials': Sparkles,
  Stationery: Pencil,
  'Kids corner': Smile,
};

export function Header({
  searchValue,
  onSearchChange,
  onSearchSubmit,
  isMenuOpen,
  onMenuToggle,
  selectedCategory,
  categories,
  onCategorySelect,
  cartCount,
  onCartClick,
}: HeaderProps) {
  const ribbonItems = [
    { label: 'Home', category: 'All' as const, icon: Home },
    ...categories.map((category) => ({
      label: category.name,
      category: category.name,
      icon: categoryIcons[category.name] ?? Sparkles,
    })),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#FFD6DC] bg-[#FFF8F9]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[82px] max-w-[1480px] items-center gap-4 px-4 py-3 sm:px-7 lg:gap-8 lg:px-10">
        <a href="#top" className="flex min-w-0 shrink-0 items-center gap-3" aria-label="Prisha Crafts & Arts home">
          <LogoMark size="md" />
          <div className="hidden min-[420px]:block">
            <p className="font-display text-[19px] leading-none text-[#502A2E]">Prisha</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.32em] text-[#FF6F8E]">Crafts & Arts</p>
          </div>
        </a>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSearchSubmit?.();
          }}
          className="relative mx-auto min-w-0 flex-1 lg:max-w-2xl"
        >
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#926b72]" />
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search Handmade Crafts..."
            aria-label="Search products"
            className="h-12 w-full rounded-full border border-[#F6D0D7] bg-white/85 pl-12 pr-12 text-sm text-[#502A2E] shadow-[0_4px_14px_rgba(255,111,142,0.05)] outline-none transition placeholder:text-[#9b7c82] focus:border-[#FF6F8E] focus:ring-4 focus:ring-[#FF6F8E]/10"
          />
          {searchValue && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[#805961] transition hover:bg-[#FFE4E6]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </form>

        <button
          type="button"
          onClick={onCartClick}
          aria-label={`Open cart, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
          className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#F6D0D7] bg-white text-[#502A2E] transition hover:bg-[#FFE4E6] active:scale-[0.98]"
        >
          <ShoppingBag className="h-5 w-5" strokeWidth={1.9} />
          {cartCount > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF6F8E] px-1 text-[10px] font-bold text-white shadow-sm">
              {cartCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => onCategorySelect('All')}
          className="hidden min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#FF6F8E] px-5 text-sm font-bold text-white shadow-[0_7px_16px_rgba(255,111,142,0.24)] transition hover:bg-[#e95376] active:scale-[0.98] sm:flex"
        >
          <ShoppingBag className="h-5 w-5" strokeWidth={1.9} /> Shop all
        </button>
        <button
          type="button"
          onClick={onMenuToggle}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F6D0D7] text-[#502A2E] transition hover:bg-[#FFE4E6] sm:hidden"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <nav aria-label="Store categories" className="relative border-t border-[#FFD6DC] bg-[#FFF0F2]">
        <div className="ribbon-fade mx-auto max-w-[1480px] overflow-x-auto px-4 scrollbar-none sm:px-7 lg:px-10">
          <div className="flex min-w-max items-stretch">
            {ribbonItems.map(({ label, category, icon: Icon }, index) => {
              const isActive = selectedCategory === category;
              const isFestive = category === 'Festive specials';
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => onCategorySelect(category)}
                  className={`group relative flex min-h-[61px] shrink-0 items-center gap-2 border-r border-[#FFD6DC] px-4 text-[13px] font-semibold transition sm:px-5 lg:px-6 ${
                    index === 0 ? 'border-l' : ''
                  } ${
                    isActive
                      ? 'bg-[#FFE4E6] text-[#FF4F76]'
                      : isFestive
                        ? 'text-[#D94768] hover:bg-[#FFE4E6]'
                        : 'text-[#502A2E] hover:bg-[#FFE4E6]'
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 shrink-0 ${
                      isActive || isFestive ? 'text-[#FF5278]' : 'text-[#7b4a55]'
                    } transition-transform group-hover:-translate-y-0.5`}
                    strokeWidth={1.8}
                  />
                  <span>{label}</span>
                  {isActive && <span className="absolute inset-x-3 bottom-0 h-1 rounded-t-full bg-[#FF6F8E]" />}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="animate-slide-down border-t border-[#FFD6DC] bg-white px-4 py-5 shadow-[0_12px_30px_rgba(80,42,46,0.1)] sm:hidden">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onCategorySelect('All')}
              className="min-h-11 rounded-xl bg-[#FFF0F2] px-3 text-left text-sm font-semibold text-[#502A2E]"
            >
              Home
            </button>
            {categories.map((category) => (
              <button
                key={category.id ?? category.name}
                type="button"
                onClick={() => onCategorySelect(category.name)}
                className="min-h-11 rounded-xl bg-[#FFF8F9] px-3 text-left text-sm font-semibold text-[#502A2E] transition hover:bg-[#FFE4E6]"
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