import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Heart, PackageOpen } from 'lucide-react';
import { CartDrawer } from '@/components/CartDrawer';
import { CategoryBar } from '@/components/CategoryBar';
import { CategoryGrid } from '@/components/CategoryGrid';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailModal } from '@/components/ProductDetailModal';
import { SpecialOffers } from '@/components/SpecialOffers';
import { categoryList, products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { fetchShippingSlabs, fetchStorefrontData } from '@/lib/storeApi';
import type { Category, CategoryInfo, Product, ShippingSlab, StoreSettings } from '@/types/product';
import AdminPage from '@/components/AdminPage';

const fallbackSettings: StoreSettings = {
  id: 1,
  whatsapp_number: '919999999999',
  store_name: 'Happiness Store',
  origin_city: 'Pune',
};

function Storefront() {
  const [searchValue, setSearchValue] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [scrollTick, setScrollTick] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<CategoryInfo[]>(categoryList);
  const [storeProducts, setStoreProducts] = useState<Product[]>(products);
  const [settings, setSettings] = useState<StoreSettings>(fallbackSettings);
  const [storeError, setStoreError] = useState('');
  const [slabs, setSlabs] = useState<ShippingSlab[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { items: cartItems, addItem, setQuantity, removeItem, reconcile } = useCart();

  const cartCount = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);

  useEffect(() => {
    let mounted = true;
    void fetchStorefrontData()
      .then((data) => {
        if (!mounted) return;
        setCategories(data.categories);
        setStoreProducts(data.products);
        if (data.settings) setSettings(data.settings);
      })
      .catch((error: unknown) => {
        console.error('Storefront sync failed', error);
        if (mounted) {
          setStoreError('We could not sync the live catalogue right now. Showing the saved storefront preview.');
        }
      });
    void fetchShippingSlabs()
      .then((rules) => {
        if (mounted) setSlabs(rules);
      })
      .catch((error: unknown) => console.error('Shipping rules sync failed', error));
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (storeProducts !== products) reconcile(storeProducts);
  }, [storeProducts, reconcile]);

  const categoryNames = useMemo(() => categories.map((category) => category.name), [categories]);
  const filterCategories: Array<Category | 'All'> = ['All', ...categoryNames];

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase();
    return storeProducts.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        [product.name, product.category, product.description].some((value) =>
          value.toLowerCase().includes(normalizedSearch),
        );
      return matchesCategory && matchesSearch;
    });
  }, [searchValue, selectedCategory, storeProducts]);

  const activeQuery = (submittedQuery || searchValue).trim();
  const hasBestsellers =
    selectedCategory === 'All' &&
    !activeQuery &&
    storeProducts.some((product) => product.badge === 'Bestseller');

  const scrollToCatalog = () =>
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    if (!value.trim()) setSubmittedQuery('');
  };

  const handleSearchSubmit = () => {
    const trimmed = searchValue.trim();
    setSubmittedQuery(trimmed);
    setScrollTick((tick) => tick + 1);
    setIsMenuOpen(false);
    window.requestAnimationFrame(scrollToCatalog);
  };

  const selectCategory = (category: Category | 'All') => {
    setSelectedCategory(category);
    setScrollTick((tick) => tick + 1);
    setIsMenuOpen(false);
    window.requestAnimationFrame(scrollToCatalog);
  };

  const resetFilters = () => {
    setSearchValue('');
    setSubmittedQuery('');
    setSelectedCategory('All');
    setScrollTick((tick) => tick + 1);
  };

  const catalogResultKey = `${selectedCategory}::${submittedQuery.toLowerCase()}::${scrollTick}`;

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-[#FFF8F9] text-[#502A2E]">
      <style>{`
        @keyframes catalogReveal {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.99);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .catalog-reveal {
          animation: catalogReveal 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>
      <Header
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        isMenuOpen={isMenuOpen}
        onMenuToggle={() => setIsMenuOpen((isOpen) => !isOpen)}
        selectedCategory={selectedCategory}
        categories={categories}
        onCategorySelect={selectCategory}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <main className="space-y-10 sm:space-y-14">
        <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-8 lg:px-8">
          <Hero onShopNow={scrollToCatalog} categories={categories} />
          {storeError && (
            <p className="mt-3 rounded-xl border border-[#FFD6DC] bg-white px-4 py-3 text-center text-xs font-semibold text-[#805961]">
              {storeError}
            </p>
          )}
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CategoryGrid categories={categories} onCategorySelect={selectCategory} />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SpecialOffers whatsappNumber={settings.whatsapp_number} />
        </div>
        <section id="catalog" className="scroll-mt-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF5278]">
                  {submittedQuery
                    ? `Search results for "${submittedQuery}"`
                    : hasBestsellers
                      ? 'Loved by many'
                      : 'A little something for everyone'}
                </p>
                <h2 className="font-heading text-2xl font-bold text-[#502A2E] sm:text-3xl">
                  {submittedQuery ? 'Matching little joys' : hasBestsellers ? 'Featured & Bestselling' : 'Find your happy'}
                </h2>
              </div>
              <p className="hidden text-right text-xs leading-5 text-[#9b737b] sm:block">
                {filteredProducts.length} little joys
                <br />
                to explore
              </p>
            </div>
            <CategoryBar
              selectedCategory={selectedCategory}
              onCategoryChange={selectCategory}
              categories={filterCategories}
            />
            {filteredProducts.length > 0 && (
              <div
                key={catalogResultKey}
                className="catalog-reveal mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onView={setSelectedProduct}
                    onAdd={(product, quantity, selectedColor) => addItem(product, quantity, selectedColor)}
                  />
                ))}
              </div>
            )}
            {filteredProducts.length === 0 && (
              <div className="catalog-reveal mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#f0c5ce] bg-white px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#FF6F8E]">
                  <PackageOpen className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold text-[#502A2E]">No little joys found</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#805961]">
                  Try a softer search or take a look at the whole happy collection.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 min-h-11 rounded-xl bg-[#FF6F8E] px-5 text-sm font-bold text-white transition hover:bg-[#e95376]"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>
      <section className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <p className="flex items-center gap-2 text-xs font-semibold text-[#9a6f79]">
          <Heart className="h-4 w-4 fill-[#FF6F8E] text-[#FF6F8E]" /> Made for gifting, keeping, and little celebrations.
        </p>
        <a
          href="#top"
          className="hidden items-center gap-1 text-xs font-bold text-[#FF5278] transition hover:text-[#502A2E] sm:flex"
        >
          Back to top <ArrowUpRight className="h-4 w-4" />
        </a>
      </section>
      <Footer
        categories={categories}
        whatsappNumber={settings.whatsapp_number}
        onCategorySelect={selectCategory}
      />
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          whatsappNumber={settings.whatsapp_number}
          onClose={() => setSelectedProduct(null)}
          onAdd={(product, quantity, selectedColor) => {
            addItem(product, quantity, selectedColor);
            setSelectedProduct(null);
            setIsCartOpen(true);
          }}
        />
      )}
      <CartDrawer
        open={isCartOpen}
        items={cartItems}
        slabs={slabs}
        settings={settings}
        onClose={() => setIsCartOpen(false)}
        onQuantity={(productId, quantity, selectedColor) => setQuantity(productId, quantity, selectedColor)}
        onRemove={(productId, selectedColor) => removeItem(productId, selectedColor)}
      />
    </div>
  );
}

export default function App() {
  return window.location.pathname === '/admin' ? <AdminPage /> : <Storefront />;
}