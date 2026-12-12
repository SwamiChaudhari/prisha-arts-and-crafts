import { useMemo, useState } from 'react';
import { ArrowUpRight, Heart, PackageOpen } from 'lucide-react';
import { CategoryBar } from '@/components/CategoryBar';
import { CategoryGrid } from '@/components/CategoryGrid';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { SpecialOffers } from '@/components/SpecialOffers';
import { categoryList, products } from '@/data/products';
import type { Category } from '@/types/product';

const categoryNames: Category[] = categoryList.map((category) => category.name);
const filterCategories: Array<Category | 'All'> = ['All', ...categoryNames];

function App() {
  const [searchValue, setSearchValue] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = !normalizedSearch || [product.name, product.category, product.description].some((value) => value.toLowerCase().includes(normalizedSearch));
      return matchesCategory && matchesSearch;
    });
  }, [searchValue, selectedCategory]);

  const selectCategory = (category: Category | 'All') => {
    setSelectedCategory(category);
    setIsMenuOpen(false);
    window.requestAnimationFrame(() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const resetFilters = () => {
    setSearchValue('');
    setSelectedCategory('All');
  };

  const scrollToCatalog = () => {
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const featured = selectedCategory === 'All' && !searchValue
    ? products.filter((product) => product.badge === 'Bestseller')
    : [];
  const catalogProducts = filteredProducts.filter((product) => !featured.some((item) => item.id === product.id));

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#FFF8F9] text-[#502A2E]">
      <Header
        searchValue={searchValue}
        onSearchChange={setSearchValue}
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen((isOpen) => !isOpen)}
        selectedCategory={selectedCategory}
        onCategorySelect={selectCategory}
      />

      <main className="space-y-10 sm:space-y-14">
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-8 lg:px-8">
          <Hero onShopNow={scrollToCatalog} />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryGrid categories={categoryList} onCategorySelect={selectCategory} />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpecialOffers />
        </div>

        <section id="catalog" className="scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#D6636C]">
                  {featured.length > 0 ? 'Loved by many' : 'A little something for everyone'}
                </p>
                <h2 className="font-heading text-2xl font-bold text-[#3B2823] sm:text-3xl">
                  {featured.length > 0 ? 'Featured & Bestselling' : 'Find your happy'}
                </h2>
              </div>
              <p className="hidden text-right text-xs leading-5 text-[#9a8882] sm:block">{filteredProducts.length} little joys<br />to explore</p>
            </div>
            <div className="mx-auto max-w-7xl"><CategoryBar selectedCategory={selectedCategory} onCategoryChange={selectCategory} categories={filterCategories} /></div>

            {featured.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
                {featured.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}

            {catalogProducts.length > 0 && (
              <div className={`grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 ${featured.length > 0 ? 'mt-3 sm:mt-5' : 'mt-6'}`}>
                {catalogProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#e6d8d2] bg-white px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1ef] text-[#EA848A]"><PackageOpen className="h-7 w-7" strokeWidth={1.5} /></div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#3B2823]">No little joys found</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#7A6560]">Try a softer search or take a look at the whole happy collection.</p>
                <button type="button" onClick={resetFilters} className="mt-5 min-h-11 rounded-xl bg-[#EA848A] px-5 text-sm font-bold text-white transition hover:bg-[#D6636C]">Reset filters</button>
              </div>
            )}
          </div>
        </section>
      </main>

      <section className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-semibold text-[#9a8882]"><Heart className="h-4 w-4 fill-[#EA848A] text-[#EA848A]" /> Made for gifting, keeping, and little celebrations.</p>
        <a href="#top" className="hidden items-center gap-1 text-xs font-bold text-[#D6636C] transition hover:text-[#3B2823] sm:flex">Back to top <ArrowUpRight className="h-4 w-4" /></a>
      </section>

      <Footer onCategorySelect={selectCategory} />
    </div>
  );
}

export default App;
