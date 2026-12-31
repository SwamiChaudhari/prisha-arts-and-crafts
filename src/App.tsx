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
import type {
  Category,
  CategoryInfo,
  Product,
  ShippingSlab,
  StoreSettings,
  SubcategoryRecord,
} from '@/types/product';
import AdminPage from '@/components/AdminPage';

const fallbackSettings: StoreSettings = {
  id: 1,
  whatsapp_number: '919999999999',
  store_name: 'Prisha Crafts & Arts',
  origin_city: 'Pune',
};

const FESTIVE_CATEGORY_NAME = 'Festive specials';
const FESTIVE_FILTERS = ['Festive Special', 'Diwali', 'Rakhi'] as const;

type ProductWithSubcategory = Product & { subcategory?: string | null };

function isFestiveCategory(category: string): boolean {
  const normalized = category.trim().toLowerCase();
  return normalized === 'festive specials' || normalized === 'festive special';
}

function Storefront() {
  const [searchValue, setSearchValue] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [scrollTick, setScrollTick] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<CategoryInfo[]>(categoryList);
  const [subcategories, setSubcategories] = useState<SubcategoryRecord[]>([]);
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
        const maybeSubs = (data as { subcategories?: SubcategoryRecord[] }).subcategories;
        if (Array.isArray(maybeSubs)) setSubcategories(maybeSubs);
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

  const activeCategoryInfo = useMemo(
    () =>
      selectedCategory === 'All'
        ? null
        : categories.find((c) => c.name.trim().toLowerCase() === selectedCategory.trim().toLowerCase()) ?? null,
    [categories, selectedCategory],
  );

  const festiveCategoryLabel = useMemo(() => {
    const match = categoryNames.find((name) => isFestiveCategory(name));
    return match ?? FESTIVE_CATEGORY_NAME;
  }, [categoryNames]);

  const isFestiveSelected = selectedCategory !== 'All' && isFestiveCategory(selectedCategory);

  const activeCategorySubcategories = useMemo(() => {
    if (selectedCategory === 'All') return [];

    const seen = new Set<string>();
    const list: string[] = [];

    const pushUnique = (value: string | null | undefined) => {
      const cleaned = value?.trim();
      if (!cleaned) return;
      const key = cleaned.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      list.push(cleaned);
    };

    if (isFestiveSelected) {
      for (const preset of FESTIVE_FILTERS) pushUnique(preset);
    }

    if (activeCategoryInfo?.id) {
      for (const row of subcategories) {
        if (row.category_id === activeCategoryInfo.id && row.is_active) {
          pushUnique(row.name);
        }
      }
    }

    for (const rawProduct of storeProducts) {
      const product = rawProduct as ProductWithSubcategory;
      if (product.category.trim().toLowerCase() !== selectedCategory.trim().toLowerCase()) continue;
      pushUnique(product.subcategory);
    }

    return list;
  }, [selectedCategory, isFestiveSelected, activeCategoryInfo, subcategories, storeProducts]);

  const showSubcategories = selectedCategory !== 'All' && activeCategorySubcategories.length > 0;

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase();
    return storeProducts.filter((rawProduct) => {
      const product = rawProduct as ProductWithSubcategory;
      const subcategory = product.subcategory?.trim() ?? '';

      const matchesCategory =
        selectedCategory === 'All' ||
        product.category.trim().toLowerCase() === selectedCategory.trim().toLowerCase();

      const subFilter = selectedSubcategory?.trim().toLowerCase() ?? '';
      const isBroadFestivePreset =
        subFilter === 'festive special' || subFilter === 'festive specials';

      const matchesSubcategory =
        !subFilter ||
        isBroadFestivePreset ||
        [subcategory, product.badge ?? '', product.name]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(subFilter));

      const matchesSearch =
        !normalizedSearch ||
        [product.name, product.category, subcategory, product.description].some((value) =>
          value.toLowerCase().includes(normalizedSearch),
        );

      return matchesCategory && matchesSubcategory && matchesSearch;
    });
  }, [searchValue, selectedCategory, selectedSubcategory, storeProducts]);

  const activeQuery = (submittedQuery || searchValue).trim();
  const hasBestsellers =
    selectedCategory === 'All' &&
    !selectedSubcategory &&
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
    setSelectedSubcategory(null);
    setScrollTick((tick) => tick + 1);
    setIsMenuOpen(false);
    window.requestAnimationFrame(scrollToCatalog);
  };

  const selectSubcategory = (sub: string | null) => {
    if (selectedCategory === 'All') {
      setSelectedCategory(festiveCategoryLabel);
    }
    setSelectedSubcategory(sub);
    setScrollTick((tick) => tick + 1);
    setIsMenuOpen(false);
    window.requestAnimationFrame(scrollToCatalog);
  };

  const resetFilters = () => {
    setSearchValue('');
    setSubmittedQuery('');
    setSelectedCategory('All');
    setSelectedSubcategory(null);
    setScrollTick((tick) => tick + 1);
  };

  const catalogResultKey = `${selectedCategory}::${selectedSubcategory ?? ''}::${submittedQuery.toLowerCase()}::${scrollTick}`;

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
                    : selectedSubcategory
                      ? `${selectedCategory} · ${selectedSubcategory}`
                      : hasBestsellers
                        ? 'Loved by many'
                        : 'A little something for everyone'}
                </p>
                <h2 className="font-heading text-2xl font-bold text-[#502A2E] sm:text-3xl">
                  {submittedQuery
                    ? 'Matching little joys'
                    : selectedSubcategory
                      ? `${selectedCategory} · ${selectedSubcategory}`
                      : hasBestsellers
                        ? 'Featured & Bestselling'
                        : 'Find your happy'}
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
            {showSubcategories && (
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-[#FFD6DC] bg-white px-4 py-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#9b737b]">
                  Subcategories:
                </span>
                {activeCategorySubcategories.map((label) => {
                  const isActive = selectedSubcategory?.toLowerCase() === label.toLowerCase();
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => selectSubcategory(isActive ? null : label)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                        isActive
                          ? 'border-[#FF6F8E] bg-[#FF6F8E] text-white'
                          : 'border-[#FFD6DC] bg-[#FFF8F9] text-[#502A2E] hover:border-[#FF6F8E]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
                {selectedSubcategory && (
                  <button
                    type="button"
                    onClick={() => selectSubcategory(null)}
                    className="ml-1 text-xs font-bold text-[#FF5278] underline underline-offset-2"
                  >
                    All {selectedCategory}
                  </button>
                )}
              </div>
            )}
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