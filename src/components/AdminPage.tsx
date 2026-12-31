import { useEffect, useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Boxes, LogOut, Package, Pencil, Plus, Save, Settings, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import {
  checkIsAdmin,
  claimInitialAdmin,
  createCategory,
  createProduct,
  createShippingSlab,
  createSubcategory,
  deleteCategory,
  deleteProduct,
  deleteShippingSlab,
  deleteSubcategory,
  fetchAdminData,
  updateCategory,
  updateProduct,
  updateShippingSlab,
  updateStoreSettings,
  updateSubcategory,
  uploadProductImage,
} from '@/lib/storeApi';
import type { CategoryRecord, ProductRecord, ShippingSlab, StoreSettings, SubcategoryRecord } from '@/types/product';
import { ECOMMERCE_COLORS, getColorHex } from '@/utils/colors';

type AdminTab = 'products' | 'categories' | 'shipping' | 'settings';
type AuthMode = 'login' | 'signup';

const MAX_PRODUCT_IMAGES = 5;

const inputClass =
  'h-11 w-full rounded-xl border border-[#f0c5ce] bg-white px-3 text-sm text-[#502A2E] outline-none transition focus:border-[#FF6F8E] focus:ring-4 focus:ring-[#FF6F8E]/10';
const labelClass = 'block text-xs font-bold text-[#502A2E]';
const emptySettings: StoreSettings = { id: 1, whatsapp_number: '', store_name: 'Prisha Crafts & Arts', origin_city: 'Pune' };

type ProductWithGallery = ProductRecord & {
  images?: string[] | null;
  cover_image?: string | null;
  display_image_count?: number | null;
  colors?: string[] | null;
  subcategory?: string | null;
};

function safeTrim(value: string | null | undefined): string {
  return (value ?? '').trim();
}

function slugify(value: string | null | undefined) {
  return safeTrim(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function normalizeCategories(items: CategoryRecord[]): CategoryRecord[] {
  return items.map((item) => ({
    ...item,
    name: item.name ?? '',
    slug: item.slug ?? '',
    blurb: item.blurb ?? '',
    image_url: item.image_url ?? '',
    is_active: Boolean(item.is_active),
  }));
}

function normalizeSubcategories(items: SubcategoryRecord[]): SubcategoryRecord[] {
  return items.map((item) => ({
    ...item,
    category_id: item.category_id,
    name: item.name ?? '',
    slug: item.slug ?? '',
    display_order: Number(item.display_order ?? 0),
    is_active: Boolean(item.is_active),
  }));
}

function normalizeColorsList(colors: unknown): string[] {
  if (!Array.isArray(colors)) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of colors) {
    if (typeof raw !== 'string') continue;
    const cleaned = raw.trim().replace(/\s+/g, ' ');
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
  }
  return result;
}

function genericError() {
  return 'Something went wrong. Please try again.';
}

function getProductImagesList(product: ProductRecord | null): string[] {
  if (!product) return [];
  const extended = product as ProductWithGallery;
  const raw = Array.isArray(extended.images)
    ? extended.images
    : product.image_url
      ? [product.image_url]
      : [];
  const unique = Array.from(new Set(raw.map((url) => safeTrim(url)).filter(Boolean))).slice(0, MAX_PRODUCT_IMAGES);
  const cover = safeTrim(extended.cover_image) || safeTrim(product.image_url);
  if (cover && unique.includes(cover)) {
    return [cover, ...unique.filter((url) => url !== cover)];
  }
  return unique;
}

function getProductDisplayCount(product: ProductRecord | null, galleryLength: number): number {
  if (galleryLength <= 0) return 0;
  const extended = product as ProductWithGallery | null;
  const rawCount = extended?.display_image_count;
  if (typeof rawCount === 'number' && Number.isFinite(rawCount)) {
    return Math.max(1, Math.min(galleryLength, Math.trunc(rawCount)));
  }
  return galleryLength;
}

function AuthScreen({
  mode,
  setMode,
  email,
  setEmail,
  password,
  setPassword,
  error,
  notice,
  busy,
  onSubmit,
}: {
  mode: AuthMode;
  setMode: (mode: AuthMode) => void;
  email: string;
  setEmail: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  error: string;
  notice: string;
  busy: boolean;
  onSubmit: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#FFF0F2] px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-[#FFD6DC] bg-white p-6 shadow-[0_20px_60px_rgba(255,111,142,0.14)] sm:p-9">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE4E6] text-[#FF5278]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <p className="mt-5 font-display text-3xl text-[#502A2E]">Prisha Crafts & Arts</p>
          <h1 className="mt-2 font-heading text-xl font-bold text-[#502A2E]">
            {mode === 'login' ? 'Welcome back' : 'Create admin access'}
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#805961]">
            Manage your catalogue, shipping rules, and store details from one calm little workspace.
          </p>
        </div>
        <div className="mt-7 flex rounded-xl bg-[#FFF0F2] p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`flex-1 rounded-lg py-2 text-sm font-bold ${mode === 'login' ? 'bg-white text-[#FF5278] shadow-sm' : 'text-[#805961]'}`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 rounded-lg py-2 text-sm font-bold ${mode === 'signup' ? 'bg-white text-[#FF5278] shadow-sm' : 'text-[#805961]'}`}
          >
            Create account
          </button>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit();
          }}
          className="mt-6 space-y-4"
        >
          <label className="block text-sm font-bold text-[#502A2E]">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="block text-sm font-bold text-[#502A2E]">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          {error && <p className="rounded-xl bg-[#fff0f2] px-3 py-2 text-sm font-semibold text-[#b6425e]">{error}</p>}
          {notice && <p className="rounded-xl bg-[#f1faef] px-3 py-2 text-sm font-semibold text-[#638064]">{notice}</p>}
          <button
            type="submit"
            disabled={busy}
            className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#FF6F8E] text-sm font-bold text-white transition hover:bg-[#e95376] disabled:cursor-wait disabled:opacity-60"
          >
            {busy ? 'Please wait...' : mode === 'login' ? 'Sign in to admin' : 'Create account'}
          </button>
        </form>
      </div>
    </main>
  );
}

function AdminHeader({ email, onLogout }: { email?: string; onLogout: () => void }) {
  return (
    <header className="border-b border-[#FFD6DC] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE4E6] text-[#FF5278]">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-xl text-[#502A2E]">Prisha Crafts & Arts</p>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#FF5278]">Admin studio</p>
          </div>
        </a>
        <div className="flex items-center gap-3">
          <span className="hidden text-xs font-semibold text-[#805961] sm:block">{email}</span>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#FFD6DC] px-3 text-sm font-bold text-[#805961] transition hover:bg-[#FFF0F2]"
          >
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </div>
    </header>
  );
}

function AdminTabs({ activeTab, onChange }: { activeTab: AdminTab; onChange: (tab: AdminTab) => void }) {
  const tabs: Array<{ id: AdminTab; label: string; icon: typeof Package }> = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'categories', label: 'Categories', icon: Boxes },
    { id: 'shipping', label: 'Shipping slabs', icon: Truck },
    { id: 'settings', label: 'Store settings', icon: Settings },
  ];
  return (
    <nav className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-bold transition ${
            activeTab === id
              ? 'bg-[#FF6F8E] text-white shadow-[0_6px_14px_rgba(255,111,142,0.2)]'
              : 'border border-[#FFD6DC] bg-white text-[#805961] hover:bg-[#FFF0F2]'
          }`}
        >
          <Icon className="h-4 w-4" /> {label}
        </button>
      ))}
    </nav>
  );
}

function ProductModal({
  editing,
  categories,
  subcategories,
  onClose,
  onSaved,
}: {
  editing: ProductRecord | null;
  categories: CategoryRecord[];
  subcategories: SubcategoryRecord[];
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const initialImages = useMemo(() => getProductImagesList(editing), [editing]);
  const initialColors = useMemo(
    () => normalizeColorsList((editing as ProductWithGallery | null)?.colors),
    [editing],
  );

  const [name, setName] = useState(editing?.name ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [categoryId, setCategoryId] = useState(editing?.category_id ?? categories[0]?.id ?? '');
  const [subcategory, setSubcategory] = useState((editing as ProductWithGallery | null)?.subcategory ?? '');
  const [price, setPrice] = useState(editing ? String(editing.price ?? '') : '');
  const [weight, setWeight] = useState(editing ? String(editing.weight_grams ?? '') : '');
  const [stock, setStock] = useState(editing ? String(editing.stock_quantity ?? '') : '');
  const [badge, setBadge] = useState(editing?.badge ?? '');
  const [colors, setColors] = useState<string[]>(initialColors);
  const [customColor, setCustomColor] = useState('');
  const [images, setImages] = useState<string[]>(initialImages);
  const [displayCount, setDisplayCount] = useState<number>(() =>
    getProductDisplayCount(editing, initialImages.length) || MAX_PRODUCT_IMAGES,
  );
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [isActive, setIsActive] = useState(editing?.is_active ?? true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const categorySubcategories = useMemo(
    () => subcategories.filter((sub) => sub.category_id === categoryId && sub.is_active),
    [subcategories, categoryId],
  );

  const pendingPreviews = useMemo(
    () => pendingFiles.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [pendingFiles],
  );

  useEffect(() => {
    return () => {
      pendingPreviews.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [pendingPreviews]);

  const totalSlotsUsed = images.length + pendingFiles.length;

  useEffect(() => {
    if (totalSlotsUsed > 0 && displayCount > totalSlotsUsed) {
      setDisplayCount(totalSlotsUsed);
    }
  }, [totalSlotsUsed, displayCount]);

  const toggleColor = (colorName: string) => {
    const key = colorName.trim().toLowerCase();
    setColors((prev) =>
      prev.some((c) => c.toLowerCase() === key)
        ? prev.filter((c) => c.toLowerCase() !== key)
        : [...prev, colorName.trim()],
    );
  };

  const addCustomColor = () => {
    const cleaned = customColor.trim().replace(/\s+/g, ' ');
    if (!cleaned) return;
    const key = cleaned.toLowerCase();
    if (!colors.some((c) => c.toLowerCase() === key)) {
      setColors((prev) => [...prev, cleaned]);
    }
    setCustomColor('');
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const incoming = Array.from(files);
    const remaining = MAX_PRODUCT_IMAGES - totalSlotsUsed;
    if (remaining <= 0) {
      setError(`Maximum ${MAX_PRODUCT_IMAGES} images allowed per product.`);
      return;
    }
    if (incoming.length > remaining) {
      setError(`Only ${remaining} more image(s) can be added (max ${MAX_PRODUCT_IMAGES}).`);
    } else {
      setError('');
    }
    const accepted = incoming.slice(0, remaining);
    setPendingFiles((prev) => {
      const next = [...prev, ...accepted];
      setDisplayCount((current) => Math.max(current, Math.min(MAX_PRODUCT_IMAGES, images.length + next.length)));
      return next;
    });
  };

  const addImageUrl = () => {
    const trimmed = safeTrim(urlInput);
    if (!trimmed) return;
    if (totalSlotsUsed >= MAX_PRODUCT_IMAGES) {
      setError(`Maximum ${MAX_PRODUCT_IMAGES} images allowed per product.`);
      return;
    }
    if (images.includes(trimmed)) {
      setError('That image URL is already in the gallery.');
      return;
    }
    setError('');
    setImages((prev) => {
      const next = [...prev, trimmed];
      setDisplayCount((current) => Math.max(current, Math.min(MAX_PRODUCT_IMAGES, next.length + pendingFiles.length)));
      return next;
    });
    setUrlInput('');
  };

  const removeSavedImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removePendingFile = (index: number) => {
    setPendingFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const promoteSavedImageToCover = (index: number) => {
    if (index <= 0 || index >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.unshift(item);
      return next;
    });
  };

  const promotePendingFileToCover = async (index: number) => {
    const file = pendingFiles[index];
    if (!file) return;
    setSaving(true);
    setError('');
    try {
      const uploadedUrl = await uploadProductImage(file);
      setPendingFiles((prev) => prev.filter((_, i) => i !== index));
      setImages((prev) =>
        Array.from(new Set([uploadedUrl, ...prev.map((u) => safeTrim(u)).filter(Boolean)])).slice(
          0,
          MAX_PRODUCT_IMAGES,
        ),
      );
    } catch (cause) {
      console.error('Cover upload failed', cause);
      setError(cause instanceof Error ? cause.message : 'Could not upload selected cover image.');
    } finally {
      setSaving(false);
    }
  };

  const save = async () => {
    const trimmedName = safeTrim(name);
    const numericPrice = Number(price);
    const numericWeight = Number(weight);
    const numericStock = Number(stock);

    if (!trimmedName) {
      setError('Product name is required.');
      return;
    }
    if (!categoryId) {
      setError('Please select a category.');
      return;
    }
    if (price.trim() === '' || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setError('Please enter a price greater than ₹0.');
      return;
    }
    if (weight.trim() === '' || !Number.isFinite(numericWeight) || numericWeight <= 0) {
      setError('Please enter a weight greater than 0g.');
      return;
    }
    if (stock.trim() === '' || !Number.isFinite(numericStock) || numericStock < 0) {
      setError('Please enter a valid stock quantity.');
      return;
    }
    if (totalSlotsUsed === 0) {
      setError('Please upload or add at least 1 product image.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      const uploadedUrls: string[] = [];
      for (const file of pendingFiles) {
        const uploadedUrl = await uploadProductImage(file);
        uploadedUrls.push(uploadedUrl);
      }

      const allImages = Array.from(
        new Set([...images, ...uploadedUrls].map((url) => safeTrim(url)).filter(Boolean)),
      ).slice(0, MAX_PRODUCT_IMAGES);

      if (allImages.length === 0) {
        setError('Please upload or add at least 1 product image.');
        return;
      }

      const effectiveCount = Math.max(1, Math.min(allImages.length, displayCount));
      const activeGallery = allImages.slice(0, effectiveCount);
      const coverUrl = activeGallery[0];
      const normalizedColors = normalizeColorsList(colors);

      const payload = {
        category_id: categoryId,
        subcategory: safeTrim(subcategory) || null,
        name: trimmedName,
        slug: slugify(trimmedName),
        description: safeTrim(description),
        price: numericPrice,
        weight_grams: numericWeight,
        stock_quantity: numericStock,
        image_url: coverUrl,
        cover_image: coverUrl,
        images: activeGallery,
        colors: normalizedColors,
        display_image_count: effectiveCount,
        badge: safeTrim(badge) || null,
        is_active: isActive,
      } as Partial<ProductRecord> & Record<string, unknown>;

      if (editing) await updateProduct(editing.id, payload as Partial<ProductRecord>);
      else await createProduct(payload as Omit<ProductRecord, 'id'>);
      await onSaved();
      onClose();
    } catch (cause) {
      console.error('Product save failed', cause);
      setError(cause instanceof Error && cause.message.includes('image') ? cause.message : genericError());
    } finally {
      setSaving(false);
    }
  };

  const previewCount = Math.max(1, Math.min(totalSlotsUsed || 1, displayCount));
  const selectedSubcategoryInList = categorySubcategories.some(
    (item) => item.name.toLowerCase() === safeTrim(subcategory).toLowerCase(),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#502A2E]/35 p-0 backdrop-blur-sm sm:items-center sm:p-5">
      <div className="max-h-[94vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-[0_20px_70px_rgba(80,42,46,.2)] sm:max-w-2xl sm:rounded-3xl sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#FF5278]">Catalogue item</p>
            <h2 className="mt-1 font-heading text-xl font-bold text-[#502A2E]">
              {editing ? 'Edit product' : 'Add product'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#FFF0F2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold text-[#502A2E] sm:col-span-2">
            Name *
            <input
              value={name}
              required
              onChange={(event) => setName(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E] sm:col-span-2">
            Description <span className="font-normal text-[#9b737b]">(optional)</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="mt-2 min-h-24 w-full rounded-xl border border-[#f0c5ce] px-3 py-3 text-sm text-[#502A2E] outline-none focus:border-[#FF6F8E]"
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Category *
            <select
              value={categoryId}
              required
              onChange={(event) => {
                setCategoryId(event.target.value);
                setSubcategory('');
              }}
              className={`${inputClass} mt-2`}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <div className="space-y-2">
            <label className="block text-sm font-bold text-[#502A2E]">
              Subcategory <span className="font-normal text-[#9b737b]">(optional)</span>
              {categorySubcategories.length > 0 && (
                <select
                  value={selectedSubcategoryInList ? subcategory : ''}
                  onChange={(event) => setSubcategory(event.target.value)}
                  className={`${inputClass} mt-2`}
                >
                  <option value="">Select from category subcategories</option>
                  {categorySubcategories.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              )}
              <input
                value={subcategory}
                onChange={(event) => setSubcategory(event.target.value)}
                placeholder="Or type custom e.g. Diwali, Rakhi"
                className={`${inputClass} ${categorySubcategories.length > 0 ? 'mt-2' : 'mt-2'}`}
              />
            </label>
          </div>
          <label className="text-sm font-bold text-[#502A2E]">
            Badge <span className="font-normal text-[#9b737b]">(optional)</span>
            <input
              value={badge}
              onChange={(event) => setBadge(event.target.value)}
              placeholder="Bestseller"
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Price (₹) *
            <input
              type="number"
              min="1"
              required
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Weight (g) *
            <input
              type="number"
              min="1"
              required
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Stock *
            <input
              type="number"
              min="0"
              required
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Images shown on website
            <select
              value={displayCount}
              onChange={(event) => setDisplayCount(Number(event.target.value))}
              className={`${inputClass} mt-2`}
            >
              {[1, 2, 3, 4, 5].map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? 'image (cover only)' : 'images (cover + gallery)'}
                </option>
              ))}
            </select>
          </label>

          <div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF8F9] p-4 sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#502A2E]">
                Product gallery ({totalSlotsUsed}/{MAX_PRODUCT_IMAGES}) *
              </p>
              <span className="text-[11px] text-[#9b737b]">
                Showing first {totalSlotsUsed === 0 ? 0 : Math.min(previewCount, totalSlotsUsed)} on website. Cover shows on card; all selected show on click.
              </span>
            </div>

            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif"
              disabled={totalSlotsUsed >= MAX_PRODUCT_IMAGES || saving}
              onChange={(event) => {
                handleFilesSelected(event.target.files);
                event.currentTarget.value = '';
              }}
              className="mt-3 block w-full text-xs text-[#805961]"
            />

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={urlInput}
                disabled={totalSlotsUsed >= MAX_PRODUCT_IMAGES || saving}
                onChange={(event) => setUrlInput(event.target.value)}
                placeholder="Or paste an image URL and click Add"
                className={inputClass}
              />
              <button
                type="button"
                disabled={totalSlotsUsed >= MAX_PRODUCT_IMAGES || saving}
                onClick={addImageUrl}
                className="shrink-0 rounded-xl border border-[#FF6F8E] px-4 text-xs font-bold text-[#FF5278] transition hover:bg-[#FFF0F2] disabled:opacity-50"
              >
                Add URL
              </button>
            </div>

            {(images.length > 0 || pendingPreviews.length > 0) && (
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {images.map((url, index) => {
                  const includedInSite = index < displayCount;
                  return (
                    <div
                      key={url}
                      className={`relative rounded-xl border bg-white p-1.5 ${
                        includedInSite ? 'border-[#FF6F8E]' : 'border-[#FFD6DC] opacity-60'
                      }`}
                    >
                      <img src={url} alt={`Gallery ${index + 1}`} className="h-20 w-full rounded-lg object-cover" />
                      <div className="mt-1 flex items-center justify-between gap-1 text-[10px] font-bold">
                        <span className="text-[#805961]">{index === 0 ? 'Cover' : `#${index + 1}`}</span>
                        <span className={includedInSite ? 'text-[#638064]' : 'text-[#9b737b]'}>
                          {includedInSite ? 'On site' : 'Hidden'}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between gap-1">
                        {index > 0 ? (
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => promoteSavedImageToCover(index)}
                            className="rounded bg-[#FFF0F2] px-1.5 py-0.5 text-[10px] font-bold text-[#FF5278]"
                          >
                            Cover
                          </button>
                        ) : (
                          <span />
                        )}
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => removeSavedImage(index)}
                          className="rounded bg-[#FFF0F2] px-1.5 py-0.5 text-[10px] font-bold text-[#b6425e]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
                {pendingPreviews.map(({ file, url }, index) => {
                  const slotIndex = images.length + index;
                  const includedInSite = slotIndex < displayCount;
                  return (
                    <div
                      key={`${file.name}-${index}`}
                      className={`flex flex-col justify-between rounded-xl border border-dashed bg-white p-1.5 text-[10px] ${
                        includedInSite ? 'border-[#FF6F8E]' : 'border-[#FFD6DC] opacity-60'
                      }`}
                    >
                      <img src={url} alt={file.name} className="h-20 w-full rounded-lg object-cover" />
                      <span className="mt-1 line-clamp-1 font-semibold text-[#502A2E]">{file.name}</span>
                      <div className="mt-1 flex items-center justify-between gap-1">
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => void promotePendingFileToCover(index)}
                          className="rounded bg-[#FFF0F2] px-1.5 py-0.5 font-bold text-[#FF5278]"
                        >
                          Cover
                        </button>
                        <button
                          type="button"
                          disabled={saving}
                          onClick={() => removePendingFile(index)}
                          className="rounded bg-[#FFF0F2] px-1.5 py-0.5 font-bold text-[#b6425e]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF8F9] p-4 sm:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-bold text-[#502A2E]">
                  Available colors ({colors.length}) <span className="font-normal text-[#9b737b]">(optional)</span>
                </p>
                <p className="text-[11px] text-[#9b737b]">
                  Customers pick a color before adding to cart. Leave empty if the item has no variants.
                </p>
              </div>
              {colors.length > 0 && (
                <button
                  type="button"
                  onClick={() => setColors([])}
                  className="text-xs font-bold text-[#b6425e] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            {colors.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {colors.map((colorName) => (
                  <span
                    key={colorName}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#502A2E] px-2.5 py-1 text-xs font-bold text-white"
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-white/40"
                      style={{ background: getColorHex(colorName) }}
                    />
                    {colorName}
                    <button
                      type="button"
                      onClick={() => toggleColor(colorName)}
                      aria-label={`Remove ${colorName}`}
                      className="ml-0.5 text-white/75 hover:text-white"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {ECOMMERCE_COLORS.map((preset) => {
                const active = colors.some((c) => c.toLowerCase() === preset.name.toLowerCase());
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => toggleColor(preset.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                      active
                        ? 'border-[#FF6F8E] bg-[#FFF0F2] text-[#502A2E] ring-2 ring-[#FF6F8E]/25'
                        : 'border-[#FFD6DC] bg-white text-[#805961] hover:border-[#FF6F8E]/60'
                    }`}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                      style={{ background: preset.hex }}
                    />
                    {preset.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={customColor}
                onChange={(event) => setCustomColor(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault();
                    addCustomColor();
                  }
                }}
                placeholder="Custom color (e.g. Matte Black, Pastel Peach)"
                className={inputClass}
              />
              <button
                type="button"
                onClick={addCustomColor}
                className="shrink-0 rounded-xl border border-[#FF6F8E] px-4 text-xs font-bold text-[#FF5278] transition hover:bg-[#FFF0F2]"
              >
                Add color
              </button>
            </div>
          </div>
        </div>
        <label className="mt-5 flex items-center gap-3 text-sm font-bold text-[#502A2E]">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(event) => setIsActive(event.target.checked)}
            className="h-4 w-4 accent-[#FF6F8E]"
          />{' '}
          Visible in storefront
        </label>
        {error && <p className="mt-4 rounded-xl bg-[#FFF0F2] px-3 py-2 text-sm font-semibold text-[#b6425e]">{error}</p>}
        <button
          type="button"
          disabled={saving}
          onClick={() => void save()}
          className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FF6F8E] text-sm font-bold text-white transition hover:bg-[#e95376] disabled:opacity-60"
        >
          {saving ? (
            'Saving...'
          ) : (
            <>
              <Save className="h-4 w-4" /> Save product
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function ProductsTab({
  products,
  categories,
  subcategories,
  onReload,
}: {
  products: ProductRecord[];
  categories: CategoryRecord[];
  subcategories: SubcategoryRecord[];
  onReload: () => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<ProductRecord | null | undefined>(undefined);
  const categoryMap = useMemo(() => new Map(categories.map((category) => [category.id, category.name])), [categories]);
  const filtered = products.filter((product) =>
    [product.name, product.slug, (product as ProductWithGallery).subcategory ?? '', categoryMap.get(product.category_id) ?? ''].some(
      (value) => (value ?? '').toLowerCase().includes(query.toLowerCase()),
    ),
  );
  const quickSave = async (product: ProductRecord, field: 'price' | 'stock_quantity', value: string) => {
    const numericValue = Number(value);
    if (!Number.isFinite(numericValue) || numericValue < 0) return;
    try {
      await updateProduct(product.id, { [field]: numericValue });
      await onReload();
    } catch (cause) {
      console.error('Quick product update failed', cause);
    }
  };
  const remove = async (product: ProductRecord) => {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try {
      await deleteProduct(product.id);
      await onReload();
    } catch (cause) {
      console.error('Product delete failed', cause);
    }
  };
  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-[#805961]">Keep prices, stock, and product stories up to date.</p>
        </div>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products"
            className={`${inputClass} sm:w-56`}
          />
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white"
          >
            <Plus className="h-4 w-4" /> Add product
          </button>
        </div>
      </div>
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#FFD6DC] bg-white">
        <div className="hidden grid-cols-[2fr_1.1fr_.8fr_.8fr_.7fr_auto] gap-3 border-b border-[#FFD6DC] bg-[#FFF0F2] px-4 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-[#805961] md:grid">
          <span>Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Stock</span>
          <span>Status</span>
          <span />
        </div>
        {filtered.map((product) => {
          const gallery = getProductImagesList(product);
          const shownCount = getProductDisplayCount(product, gallery.length);
          const extended = product as ProductWithGallery;
          const productColors = normalizeColorsList(extended.colors);
          return (
            <div
              key={product.id}
              className="grid gap-3 border-b border-[#f5dfe3] p-4 last:border-0 md:grid-cols-[2fr_1.1fr_.8fr_.8fr_.7fr_auto] md:items-center"
            >
              <div className="flex items-center gap-3">
                <img
                  src={gallery[0] || product.image_url}
                  alt=""
                  className="h-12 w-12 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[#502A2E]">{product.name}</p>
                  <p className="text-xs text-[#9b737b]">
                    {product.weight_grams}g · {shownCount}/{gallery.length || 1} shown
                    {productColors.length > 0 ? ` · ${productColors.length} colors` : ''}
                    {extended.subcategory ? ` · ${extended.subcategory}` : ''}
                  </p>
                </div>
              </div>
              <p className="text-xs text-[#805961]">{categoryMap.get(product.category_id) ?? 'Uncategorised'}</p>
              <label className="text-xs font-semibold text-[#805961]">
                Price
                <input
                  type="number"
                  min="0"
                  defaultValue={product.price}
                  onBlur={(event) => void quickSave(product, 'price', event.currentTarget.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-[#f0c5ce] px-2 text-sm text-[#502A2E]"
                />
              </label>
              <label className="text-xs font-semibold text-[#805961]">
                Stock
                <input
                  type="number"
                  min="0"
                  defaultValue={product.stock_quantity}
                  onBlur={(event) => void quickSave(product, 'stock_quantity', event.currentTarget.value)}
                  className="mt-1 h-9 w-full rounded-lg border border-[#f0c5ce] px-2 text-sm text-[#502A2E]"
                />
              </label>
              <span
                className={`w-fit rounded-full px-2 py-1 text-[10px] font-bold ${
                  product.is_active && product.stock_quantity > 0
                    ? 'bg-[#eff9ee] text-[#638064]'
                    : 'bg-[#EFECEB] text-[#805961]'
                }`}
              >
                {product.is_active ? (product.stock_quantity > 0 ? 'Live' : 'Out of stock') : 'Hidden'}
              </span>
              <div className="flex gap-1 md:justify-end">
                <button
                  type="button"
                  onClick={() => setEditing(product)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#805961] hover:bg-[#FFF0F2]"
                  aria-label={`Edit ${product.name}`}
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => void remove(product)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#b6425e] hover:bg-[#FFF0F2]"
                  aria-label={`Delete ${product.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {editing !== undefined && (
        <ProductModal
          editing={editing}
          categories={categories}
          subcategories={subcategories}
          onClose={() => setEditing(undefined)}
          onSaved={onReload}
        />
      )}
    </section>
  );
}

function CategoriesTab({
  categories,
  subcategories,
  onReload,
}: {
  categories: CategoryRecord[];
  subcategories: SubcategoryRecord[];
  onReload: () => Promise<void>;
}) {
  const [draft, setDraft] = useState({ name: '', blurb: '', image_url: '' });
  const [rows, setRows] = useState<CategoryRecord[]>(() => normalizeCategories(categories));
  const [subRows, setSubRows] = useState<SubcategoryRecord[]>(() => normalizeSubcategories(subcategories));
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState<string>(() => categories[0]?.id ?? '');
  const [subDraftName, setSubDraftName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const normalized = normalizeCategories(categories);
    setRows(normalized);
    if (normalized.length > 0 && !normalized.some((c) => c.id === selectedSubCategoryId)) {
      setSelectedSubCategoryId(normalized[0].id);
    }
  }, [categories, selectedSubCategoryId]);

  useEffect(() => {
    setSubRows(normalizeSubcategories(subcategories));
  }, [subcategories]);

  const activeCategorySubcategories = useMemo(
    () => subRows.filter((item) => item.category_id === selectedSubCategoryId),
    [subRows, selectedSubCategoryId],
  );

  const save = async (category: CategoryRecord) => {
    const trimmedName = safeTrim(category.name);
    if (!trimmedName) {
      setError('Category name is required.');
      return;
    }
    const trimmedBlurb = safeTrim(category.blurb);
    const trimmedImage = safeTrim(category.image_url);
    setError('');
    setBusy(true);
    try {
      await updateCategory(category.id, {
        name: trimmedName,
        slug: slugify(trimmedName),
        blurb: trimmedBlurb,
        image_url: trimmedImage,
        is_active: Boolean(category.is_active),
      });
      await onReload();
    } catch (cause) {
      console.error('Category update failed', cause);
      setError('Could not update category. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const add = async () => {
    const trimmedName = safeTrim(draft.name);
    if (!trimmedName) {
      setError('Please enter a category name before adding.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await createCategory({
        name: trimmedName,
        slug: slugify(trimmedName),
        blurb: safeTrim(draft.blurb),
        image_url: safeTrim(draft.image_url),
        display_order: rows.length + 1,
        is_active: true,
      });
      setDraft({ name: '', blurb: '', image_url: '' });
      await onReload();
    } catch (cause) {
      console.error('Category create failed', cause);
      setError('Could not add category. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (category: CategoryRecord) => {
    if (!window.confirm(`Delete ${category.name ?? 'this category'}?`)) return;
    setError('');
    try {
      await deleteCategory(category.id);
      await onReload();
    } catch (cause) {
      console.error('Category delete failed', cause);
      setError('Could not delete category. Please try again.');
    }
  };

  const addSubcategory = async () => {
    const trimmed = safeTrim(subDraftName);
    if (!selectedSubCategoryId) {
      setError('Please choose a category first.');
      return;
    }
    if (!trimmed) {
      setError('Please enter a subcategory name.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await createSubcategory({
        category_id: selectedSubCategoryId,
        name: trimmed,
        slug: slugify(trimmed),
        display_order: activeCategorySubcategories.length + 1,
        is_active: true,
      });
      setSubDraftName('');
      await onReload();
    } catch (cause) {
      console.error('Subcategory create failed', cause);
      setError('Could not add subcategory. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const saveSubcategory = async (sub: SubcategoryRecord) => {
    const trimmed = safeTrim(sub.name);
    if (!trimmed) {
      setError('Subcategory name is required.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await updateSubcategory(sub.id, {
        name: trimmed,
        slug: slugify(trimmed),
        is_active: Boolean(sub.is_active),
      });
      await onReload();
    } catch (cause) {
      console.error('Subcategory update failed', cause);
      setError('Could not update subcategory. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const removeSubcategory = async (sub: SubcategoryRecord) => {
    if (!window.confirm(`Delete subcategory "${sub.name}"?`)) return;
    setError('');
    setBusy(true);
    try {
      await deleteSubcategory(sub.id);
      await onReload();
    } catch (cause) {
      console.error('Subcategory delete failed', cause);
      setError('Could not delete subcategory. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF0F2] p-4 sm:p-5">
        <p className="text-sm font-bold text-[#502A2E]">Add a category</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_1.4fr_auto] sm:items-end">
          <label className={labelClass}>
            Name *
            <input
              value={draft.name ?? ''}
              onChange={(event) => {
                setDraft({ ...draft, name: event.target.value });
                if (error) setError('');
              }}
              placeholder="e.g. Custom gifts"
              required
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <label className={labelClass}>
            Short description
            <input
              value={draft.blurb ?? ''}
              onChange={(event) => setDraft({ ...draft, blurb: event.target.value })}
              placeholder="Short description"
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <label className={labelClass}>
            Image URL
            <input
              value={draft.image_url ?? ''}
              onChange={(event) => setDraft({ ...draft, image_url: event.target.value })}
              placeholder="https://images.pexels.com/..."
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <button
            type="button"
            disabled={busy}
            onClick={() => void add()}
            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white transition hover:bg-[#e95376] disabled:opacity-60"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
        {error && <p className="mt-3 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#b6425e]">{error}</p>}
      </div>

      <div className="space-y-3">
        {rows.map((category) => (
          <div
            key={category.id}
            className="grid gap-3 rounded-2xl border border-[#FFD6DC] bg-white p-4 sm:grid-cols-[1fr_1fr_1.3fr_auto_auto] sm:items-end"
          >
            <label className={labelClass}>
              Name *
              <input
                value={category.name ?? ''}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) => (row.id === category.id ? { ...row, name: event.target.value } : row)),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className={labelClass}>
              Short description
              <input
                value={category.blurb ?? ''}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) => (row.id === category.id ? { ...row, blurb: event.target.value } : row)),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className={labelClass}>
              Image URL
              <input
                value={category.image_url ?? ''}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) => (row.id === category.id ? { ...row, image_url: event.target.value } : row)),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className="flex min-h-11 items-center gap-2 text-xs font-bold text-[#805961]">
              <input
                type="checkbox"
                checked={Boolean(category.is_active)}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) => (row.id === category.id ? { ...row, is_active: event.target.checked } : row)),
                  )
                }
                className="h-4 w-4 accent-[#FF6F8E]"
              />{' '}
              Active
            </label>
            <div className="flex gap-1">
              <button
                type="button"
                disabled={busy}
                onClick={() => void save(category)}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#FF5278] transition hover:bg-[#ffe1e6]"
                aria-label={`Save ${category.name ?? 'category'}`}
              >
                <Save className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void remove(category)}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#b6425e] transition hover:bg-[#ffe1e6]"
                aria-label={`Delete ${category.name ?? 'category'}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#FFD6DC] bg-white p-4 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#FF5278]">Subcategories</p>
            <h2 className="font-heading text-lg font-bold text-[#502A2E]">Manage subcategories per category</h2>
          </div>
          <label className={`${labelClass} sm:w-64`}>
            Category
            <select
              value={selectedSubCategoryId}
              onChange={(event) => setSelectedSubCategoryId(event.target.value)}
              className={`${inputClass} mt-1.5`}
            >
              {rows.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            value={subDraftName}
            onChange={(event) => {
              setSubDraftName(event.target.value);
              if (error) setError('');
            }}
            placeholder="New subcategory (e.g. Diwali, Rakhi, Hampers)"
            className={inputClass}
          />
          <button
            type="button"
            disabled={busy || !selectedSubCategoryId}
            onClick={() => void addSubcategory()}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white transition hover:bg-[#e95376] disabled:opacity-60"
          >
            <Plus className="h-4 w-4" /> Add subcategory
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {activeCategorySubcategories.length === 0 ? (
            <p className="rounded-xl bg-[#FFF8F9] px-4 py-3 text-xs font-semibold text-[#805961]">
              No subcategories created for this category yet.
            </p>
          ) : (
            activeCategorySubcategories.map((sub) => (
              <div
                key={sub.id}
                className="grid gap-3 rounded-xl border border-[#FFD6DC] bg-[#FFF8F9] p-3 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center"
              >
                <input
                  value={sub.name}
                  onChange={(event) =>
                    setSubRows((current) =>
                      current.map((row) => (row.id === sub.id ? { ...row, name: event.target.value } : row)),
                    )
                  }
                  className={inputClass}
                />
                <label className="flex min-h-11 items-center gap-2 px-1 text-xs font-bold text-[#805961]">
                  <input
                    type="checkbox"
                    checked={Boolean(sub.is_active)}
                    onChange={(event) =>
                      setSubRows((current) =>
                        current.map((row) => (row.id === sub.id ? { ...row, is_active: event.target.checked } : row)),
                      )
                    }
                    className="h-4 w-4 accent-[#FF6F8E]"
                  />{' '}
                  Active
                </label>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void saveSubcategory(sub)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#FF5278] transition hover:bg-[#ffe1e6]"
                  aria-label={`Save subcategory ${sub.name}`}
                >
                  <Save className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void removeSubcategory(sub)}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#b6425e] transition hover:bg-[#ffe1e6]"
                  aria-label={`Delete subcategory ${sub.name}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

function ShippingTab({ slabs, onReload }: { slabs: ShippingSlab[]; onReload: () => Promise<void> }) {
  const blank = { zone_name: '', min_weight_grams: '0', max_weight_grams: '1000', shipping_cost: '0' };
  const [draft, setDraft] = useState(blank);
  const [rows, setRows] = useState(slabs);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => setRows(slabs), [slabs]);

  const validateSlab = (zoneName: string | null | undefined, minWeight: number, maxWeight: number, cost: number): string | null => {
    if (!safeTrim(zoneName)) return 'Zone name is required.';
    if (!Number.isFinite(minWeight) || minWeight < 0) return 'Min weight (g) must be 0 or greater.';
    if (!Number.isFinite(maxWeight) || maxWeight <= 0) return 'Max weight (g) must be greater than 0.';
    if (maxWeight < minWeight) return 'Max weight (g) cannot be less than Min weight (g).';
    if (!Number.isFinite(cost) || cost < 0) return 'Shipping cost (₹) must be 0 or greater.';
    return null;
  };

  const save = async (slab: ShippingSlab) => {
    const validationMessage = validateSlab(
      slab.zone_name,
      Number(slab.min_weight_grams),
      Number(slab.max_weight_grams),
      Number(slab.shipping_cost),
    );
    if (validationMessage) {
      setError(validationMessage);
      return;
    }
    setError('');
    setBusy(true);
    try {
      await updateShippingSlab(slab.id, {
        zone_name: safeTrim(slab.zone_name),
        min_weight_grams: Number(slab.min_weight_grams),
        max_weight_grams: Number(slab.max_weight_grams),
        shipping_cost: Number(slab.shipping_cost),
        is_active: Boolean(slab.is_active),
      });
      await onReload();
    } catch (cause) {
      console.error('Shipping update failed', cause);
      setError('Could not save shipping slab. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const add = async () => {
    const minWeight = Number(draft.min_weight_grams);
    const maxWeight = Number(draft.max_weight_grams);
    const cost = Number(draft.shipping_cost);
    const validationMessage = validateSlab(draft.zone_name, minWeight, maxWeight, cost);
    if (validationMessage) {
      setError(validationMessage);
      return;
    }
    setError('');
    setBusy(true);
    try {
      await createShippingSlab({
        zone_name: safeTrim(draft.zone_name),
        min_weight_grams: minWeight,
        max_weight_grams: maxWeight,
        shipping_cost: cost,
        is_active: true,
      });
      setDraft(blank);
      await onReload();
    } catch (cause) {
      console.error('Shipping create failed', cause);
      setError('Could not add shipping slab. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async (slab: ShippingSlab) => {
    if (!window.confirm('Delete this shipping slab?')) return;
    setError('');
    try {
      await deleteShippingSlab(slab.id);
      await onReload();
    } catch (cause) {
      console.error('Shipping delete failed', cause);
      setError('Could not delete shipping slab. Please try again.');
    }
  };

  return (
    <section>
      <div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF0F2] p-4 sm:p-5">
        <p className="text-sm font-bold text-[#502A2E]">Add a weight slab</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1.2fr_.8fr_.8fr_.8fr_auto] sm:items-end">
          <label className={labelClass}>
            Zone name *
            <input
              value={draft.zone_name ?? ''}
              onChange={(event) => {
                setDraft({ ...draft, zone_name: event.target.value });
                if (error) setError('');
              }}
              placeholder="e.g. Local / Metro / Rest of India"
              required
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <label className={labelClass}>
            Min weight (g) *
            <input
              type="number"
              min="0"
              required
              value={draft.min_weight_grams}
              onChange={(event) => {
                setDraft({ ...draft, min_weight_grams: event.target.value });
                if (error) setError('');
              }}
              placeholder="0"
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <label className={labelClass}>
            Max weight (g) *
            <input
              type="number"
              min="1"
              required
              value={draft.max_weight_grams}
              onChange={(event) => {
                setDraft({ ...draft, max_weight_grams: event.target.value });
                if (error) setError('');
              }}
              placeholder="1000"
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <label className={labelClass}>
            Shipping cost (₹) *
            <input
              type="number"
              min="0"
              required
              value={draft.shipping_cost}
              onChange={(event) => {
                setDraft({ ...draft, shipping_cost: event.target.value });
                if (error) setError('');
              }}
              placeholder="0"
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <button
            type="button"
            disabled={busy}
            onClick={() => void add()}
            className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white transition hover:bg-[#e95376] disabled:opacity-60"
          >
            <Plus className="h-4 w-4" /> Add
          </button>
        </div>
        {error && <p className="mt-3 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#b6425e]">{error}</p>}
      </div>

      <div className="mt-5 space-y-3">
        {rows.map((slab) => (
          <div
            key={slab.id}
            className="grid gap-3 rounded-2xl border border-[#FFD6DC] bg-white p-4 sm:grid-cols-[1.2fr_.8fr_.8fr_.8fr_auto_auto_auto] sm:items-end"
          >
            <label className={labelClass}>
              Zone name *
              <input
                value={slab.zone_name ?? ''}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) => (row.id === slab.id ? { ...row, zone_name: event.target.value } : row)),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className={labelClass}>
              Min weight (g) *
              <input
                type="number"
                min="0"
                value={slab.min_weight_grams}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) =>
                      row.id === slab.id ? { ...row, min_weight_grams: Number(event.target.value) } : row,
                    ),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className={labelClass}>
              Max weight (g) *
              <input
                type="number"
                min="1"
                value={slab.max_weight_grams}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) =>
                      row.id === slab.id ? { ...row, max_weight_grams: Number(event.target.value) } : row,
                    ),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className={labelClass}>
              Shipping cost (₹) *
              <input
                type="number"
                min="0"
                value={slab.shipping_cost}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) =>
                      row.id === slab.id ? { ...row, shipping_cost: Number(event.target.value) } : row,
                    ),
                  )
                }
                className={`${inputClass} mt-1.5`}
              />
            </label>
            <label className="flex min-h-11 items-center gap-2 text-xs font-bold text-[#805961]">
              <input
                type="checkbox"
                checked={Boolean(slab.is_active)}
                onChange={(event) =>
                  setRows((current) =>
                    current.map((row) => (row.id === slab.id ? { ...row, is_active: event.target.checked } : row)),
                  )
                }
                className="h-4 w-4 accent-[#FF6F8E]"
              />{' '}
              Active
            </label>
            <button
              type="button"
              disabled={busy}
              onClick={() => void save(slab)}
              className="flex h-11 items-center justify-center rounded-xl bg-[#FFF0F2] px-4 text-sm font-bold text-[#FF5278] transition hover:bg-[#ffe1e6]"
            >
              <Save className="mr-1 h-4 w-4" /> Save
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void remove(slab)}
              className="flex h-11 items-center justify-center rounded-xl bg-[#FFF0F2] px-3 text-[#b6425e] transition hover:bg-[#ffe1e6]"
              aria-label="Delete shipping slab"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SettingsTab({
  settings,
  onSaved,
}: {
  settings: StoreSettings;
  onSaved: (settings: StoreSettings) => Promise<void>;
}) {
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => setForm(settings), [settings]);
  const save = async () => {
    setSaving(true);
    setNotice('');
    try {
      const updated = await updateStoreSettings({
        whatsapp_number: safeTrim(form.whatsapp_number),
        store_name: safeTrim(form.store_name),
        origin_city: safeTrim(form.origin_city),
      });
      await onSaved(updated);
      setNotice('Store settings saved.');
    } catch (cause) {
      console.error('Settings update failed', cause);
      setNotice('Could not save these settings.');
    } finally {
      setSaving(false);
    }
  };
  return (
    <section className="max-w-2xl rounded-2xl border border-[#FFD6DC] bg-white p-5 sm:p-7">
      <p className="text-sm text-[#805961]">These details appear in customer-facing store messages and dispatch information.</p>
      <div className="mt-6 space-y-4">
        <label className="block text-sm font-bold text-[#502A2E]">
          Store name
          <input
            value={form.store_name ?? ''}
            onChange={(event) => setForm({ ...form, store_name: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
        <label className="block text-sm font-bold text-[#502A2E]">
          WhatsApp number
          <input
            value={form.whatsapp_number ?? ''}
            onChange={(event) => setForm({ ...form, whatsapp_number: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
        <label className="block text-sm font-bold text-[#502A2E]">
          Origin city
          <input
            value={form.origin_city ?? ''}
            onChange={(event) => setForm({ ...form, origin_city: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
      </div>
      {notice && <p className="mt-4 text-sm font-semibold text-[#638064]">{notice}</p>}
      <button
        type="button"
        disabled={saving}
        onClick={() => void save()}
        className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#FF6F8E] px-5 text-sm font-bold text-white disabled:opacity-60"
      >
        <Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save settings'}
      </button>
    </section>
  );
}

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [booting, setBooting] = useState(true);
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [subcategories, setSubcategories] = useState<SubcategoryRecord[]>([]);
  const [products, setProducts] = useState<ProductRecord[]>([]);
  const [slabs, setSlabs] = useState<ShippingSlab[]>([]);
  const [settings, setSettings] = useState<StoreSettings>(emptySettings);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  const loadData = async () => {
    setDataLoading(true);
    setDataError('');
    try {
      const data = await fetchAdminData();
      setCategories(normalizeCategories(data.categories));
      setSubcategories(normalizeSubcategories(data.subcategories ?? []));
      setProducts(data.products);
      setSlabs(data.shippingSlabs);
      if (data.settings) setSettings(data.settings);
    } catch (cause) {
      console.error('Admin data load failed', cause);
      setDataError('Could not load the admin workspace. Please try again.');
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    const inspectSession = async (nextSession: Session | null) => {
      if (!mounted) return;
      setSession(nextSession);
      if (!nextSession) {
        setIsAdmin(false);
        setBooting(false);
        return;
      }
      try {
        const access = await checkIsAdmin();
        if (mounted) setIsAdmin(access);
      } catch (cause) {
        console.error('Admin access check failed', cause);
        if (mounted) setIsAdmin(false);
      } finally {
        if (mounted) setBooting(false);
      }
    };
    void supabase.auth.getSession().then(({ data }) => inspectSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      void inspectSession(nextSession);
    });
    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);
  useEffect(() => {
    if (isAdmin) void loadData();
  }, [isAdmin]);

  const submitAuth = async () => {
    setAuthBusy(true);
    setAuthError('');
    setAuthNotice('');
    try {
      const result =
        authMode === 'login'
          ? await supabase.auth.signInWithPassword({ email: safeTrim(email), password })
          : await supabase.auth.signUp({ email: safeTrim(email), password });
      if (result.error) throw result.error;
      if (result.data.session) {
        await claimInitialAdmin();
        const access = await checkIsAdmin();
        setSession(result.data.session);
        setIsAdmin(access);
        if (!access) setAuthError('This account does not have admin access.');
      } else {
        setAuthNotice('Check your email to finish creating the account.');
      }
    } catch (cause) {
      console.error('Authentication failed', cause);
      setAuthError('We could not complete that request. Check your details and try again.');
    } finally {
      setAuthBusy(false);
    }
  };
  const logout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
  };

  if (booting)
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF0F2] text-sm font-semibold text-[#805961]">
        Opening admin studio...
      </div>
    );
  if (!session)
    return (
      <AuthScreen
        mode={authMode}
        setMode={setAuthMode}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        error={authError}
        notice={authNotice}
        busy={authBusy}
        onSubmit={() => void submitAuth()}
      />
    );
  if (!isAdmin)
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF0F2] px-4">
        <div className="max-w-md rounded-3xl border border-[#FFD6DC] bg-white p-8 text-center shadow-xl">
          <X className="mx-auto h-10 w-10 text-[#b6425e]" />
          <h1 className="mt-4 font-heading text-xl font-bold text-[#502A2E]">Admin access required</h1>
          <p className="mt-2 text-sm leading-6 text-[#805961]">
            This signed-in account is not listed as a store administrator.
          </p>
          <button
            type="button"
            onClick={() => void logout()}
            className="mt-6 min-h-11 rounded-xl bg-[#FF6F8E] px-5 text-sm font-bold text-white"
          >
            Sign out
          </button>
        </div>
      </main>
    );

  return (
    <div className="min-h-screen bg-[#FFF8F9] text-[#502A2E]">
      <AdminHeader email={session.user.email} onLogout={() => void logout()} />
      <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-display text-2xl text-[#FF5278]">A calm corner for the catalogue</p>
            <h1 className="mt-1 font-heading text-3xl font-bold tracking-[-.04em] text-[#502A2E]">Admin workspace</h1>
          </div>
          <AdminTabs activeTab={activeTab} onChange={setActiveTab} />
        </div>
        {dataError && (
          <p className="mb-4 rounded-xl bg-[#FFF0F2] px-4 py-3 text-sm font-semibold text-[#b6425e]">{dataError}</p>
        )}
        {dataLoading ? (
          <div className="rounded-2xl border border-[#FFD6DC] bg-white p-10 text-center text-sm font-semibold text-[#805961]">
            Loading workspace...
          </div>
        ) : activeTab === 'products' ? (
          <ProductsTab
            products={products}
            categories={categories}
            subcategories={subcategories}
            onReload={loadData}
          />
        ) : activeTab === 'categories' ? (
          <CategoriesTab categories={categories} subcategories={subcategories} onReload={loadData} />
        ) : activeTab === 'shipping' ? (
          <ShippingTab slabs={slabs} onReload={loadData} />
        ) : (
          <SettingsTab
            settings={settings}
            onSaved={async (nextSettings) => {
              setSettings(nextSettings);
            }}
          />
        )}
      </main>
    </div>
  );
}