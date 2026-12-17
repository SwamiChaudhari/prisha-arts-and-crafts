// import { useEffect, useMemo, useState } from 'react';
// import type { Session } from '@supabase/supabase-js';
// import { Boxes, LogOut, Package, Pencil, Plus, Save, Settings, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
// import { supabase } from '@/lib/supabase';
// import { checkIsAdmin, claimInitialAdmin, createCategory, createProduct, createShippingSlab, deleteCategory, deleteProduct, deleteShippingSlab, fetchAdminData, updateCategory, updateProduct, updateShippingSlab, updateStoreSettings, uploadProductImage } from '@/lib/storeApi';
// import type { CategoryRecord, ProductRecord, ShippingSlab, StoreSettings } from '@/types/product';

// type AdminTab = 'products' | 'categories' | 'shipping' | 'settings';
// type AuthMode = 'login' | 'signup';

// const inputClass = 'h-11 w-full rounded-xl border border-[#f0c5ce] bg-white px-3 text-sm text-[#502A2E] outline-none transition focus:border-[#FF6F8E] focus:ring-4 focus:ring-[#FF6F8E]/10';
// const emptySettings: StoreSettings = { id: 1, whatsapp_number: '', store_name: 'Happiness Store', origin_city: 'Pune' };

// function slugify(value: string) { return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }
// function genericError() { return 'Something went wrong. Please try again.'; }

// function AuthScreen({ mode, setMode, email, setEmail, password, setPassword, error, notice, busy, onSubmit }: { mode: AuthMode; setMode: (mode: AuthMode) => void; email: string; setEmail: (value: string) => void; password: string; setPassword: (value: string) => void; error: string; notice: string; busy: boolean; onSubmit: () => void }) {
//   return <main className="flex min-h-screen items-center justify-center bg-[#FFF0F2] px-4 py-10"><div className="w-full max-w-md rounded-3xl border border-[#FFD6DC] bg-white p-6 shadow-[0_20px_60px_rgba(255,111,142,0.14)] sm:p-9"><div className="text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFE4E6] text-[#FF5278]"><ShoppingBag className="h-7 w-7" /></div><p className="mt-5 font-display text-3xl text-[#502A2E]">Happiness Store</p><h1 className="mt-2 font-heading text-xl font-bold text-[#502A2E]">{mode === 'login' ? 'Welcome back' : 'Create admin access'}</h1><p className="mt-2 text-sm leading-6 text-[#805961]">Manage your catalogue, shipping rules, and store details from one calm little workspace.</p></div><div className="mt-7 flex rounded-xl bg-[#FFF0F2] p-1"><button type="button" onClick={() => setMode('login')} className={`flex-1 rounded-lg py-2 text-sm font-bold ${mode === 'login' ? 'bg-white text-[#FF5278] shadow-sm' : 'text-[#805961]'}`}>Sign in</button><button type="button" onClick={() => setMode('signup')} className={`flex-1 rounded-lg py-2 text-sm font-bold ${mode === 'signup' ? 'bg-white text-[#FF5278] shadow-sm' : 'text-[#805961]'}`}>Create account</button></div><form onSubmit={(event) => { event.preventDefault(); onSubmit(); }} className="mt-6 space-y-4"><label className="block text-sm font-bold text-[#502A2E]">Email<input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={`${inputClass} mt-2`} /></label><label className="block text-sm font-bold text-[#502A2E]">Password<input type="password" required minLength={6} value={password} onChange={(event) => setPassword(event.target.value)} className={`${inputClass} mt-2`} /></label>{error && <p className="rounded-xl bg-[#fff0f2] px-3 py-2 text-sm font-semibold text-[#b6425e]">{error}</p>}{notice && <p className="rounded-xl bg-[#f1faef] px-3 py-2 text-sm font-semibold text-[#638064]">{notice}</p>}<button type="submit" disabled={busy} className="flex min-h-12 w-full items-center justify-center rounded-xl bg-[#FF6F8E] text-sm font-bold text-white transition hover:bg-[#e95376] disabled:cursor-wait disabled:opacity-60">{busy ? 'Please wait...' : mode === 'login' ? 'Sign in to admin' : 'Create account'}</button></form></div></main>;
// }

// function AdminHeader({ email, onLogout }: { email?: string; onLogout: () => void }) {
//   return <header className="border-b border-[#FFD6DC] bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8"><a href="/" className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFE4E6] text-[#FF5278]"><ShoppingBag className="h-5 w-5" /></span><div><p className="font-display text-xl text-[#502A2E]">Happiness Store</p><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#FF5278]">Admin studio</p></div></a><div className="flex items-center gap-3"><span className="hidden text-xs font-semibold text-[#805961] sm:block">{email}</span><button type="button" onClick={onLogout} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#FFD6DC] px-3 text-sm font-bold text-[#805961] transition hover:bg-[#FFF0F2]"><LogOut className="h-4 w-4" /> Logout</button></div></div></header>;
// }

// function AdminTabs({ activeTab, onChange }: { activeTab: AdminTab; onChange: (tab: AdminTab) => void }) {
//   const tabs: Array<{ id: AdminTab; label: string; icon: typeof Package }> = [{ id: 'products', label: 'Products', icon: Package }, { id: 'categories', label: 'Categories', icon: Boxes }, { id: 'shipping', label: 'Shipping slabs', icon: Truck }, { id: 'settings', label: 'Store settings', icon: Settings }];
//   return <nav className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">{tabs.map(({ id, label, icon: Icon }) => <button key={id} type="button" onClick={() => onChange(id)} className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-4 text-sm font-bold transition ${activeTab === id ? 'bg-[#FF6F8E] text-white shadow-[0_6px_14px_rgba(255,111,142,0.2)]' : 'border border-[#FFD6DC] bg-white text-[#805961] hover:bg-[#FFF0F2]'}`}><Icon className="h-4 w-4" /> {label}</button>)}</nav>;
// }

// function ProductModal({ editing, categories, onClose, onSaved }: { editing: ProductRecord | null; categories: CategoryRecord[]; onClose: () => void; onSaved: () => Promise<void> }) {
//   const [name, setName] = useState(editing?.name ?? '');
//   const [description, setDescription] = useState(editing?.description ?? '');
//   const [categoryId, setCategoryId] = useState(editing?.category_id ?? categories[0]?.id ?? '');
//   const [price, setPrice] = useState(String(editing?.price ?? ''));
//   const [weight, setWeight] = useState(String(editing?.weight_grams ?? ''));
//   const [stock, setStock] = useState(String(editing?.stock_quantity ?? ''));
//   const [badge, setBadge] = useState(editing?.badge ?? '');
//   const [imageUrl] = useState(editing?.image_url ?? '');
//   const [isActive, setIsActive] = useState(editing?.is_active ?? true);
//   const [imageFile, setImageFile] = useState<File | null>(null);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');

//   const save = async () => {
//     if (!name.trim() || !categoryId || Number(price) < 0 || Number(weight) < 0 || Number(stock) < 0) { setError('Please complete the product details.'); return; }
//     setSaving(true); setError('');
//     try {
//       const nextImage = imageFile ? await uploadProductImage(imageFile) : imageUrl;
//       const payload = { category_id: categoryId, name: name.trim(), slug: slugify(name), description: description.trim(), price: Number(price), weight_grams: Number(weight), stock_quantity: Number(stock), image_url: nextImage, badge: badge.trim() || null, is_active: isActive };
//       if (editing) await updateProduct(editing.id, payload); else await createProduct(payload);
//       await onSaved(); onClose();
//     } catch (cause) { console.error('Product save failed', cause); setError(cause instanceof Error && cause.message.includes('image') ? cause.message : genericError()); } finally { setSaving(false); }
//   };

//   return <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#502A2E]/35 p-0 backdrop-blur-sm sm:items-center sm:p-5"><div className="max-h-[94vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-[0_20px_70px_rgba(80,42,46,.2)] sm:max-w-2xl sm:rounded-3xl sm:p-8"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#FF5278]">Catalogue item</p><h2 className="mt-1 font-heading text-xl font-bold text-[#502A2E]">{editing ? 'Edit product' : 'Add product'}</h2></div><button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#FFF0F2]"><X className="h-5 w-5" /></button></div><div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="text-sm font-bold text-[#502A2E] sm:col-span-2">Name<input value={name} onChange={(event) => setName(event.target.value)} className={`${inputClass} mt-2`} /></label><label className="text-sm font-bold text-[#502A2E] sm:col-span-2">Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} className="mt-2 min-h-24 w-full rounded-xl border border-[#f0c5ce] px-3 py-3 text-sm text-[#502A2E] outline-none focus:border-[#FF6F8E]" /></label><label className="text-sm font-bold text-[#502A2E]">Category<select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className={`${inputClass} mt-2`}>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label><label className="text-sm font-bold text-[#502A2E]">Badge<input value={badge} onChange={(event) => setBadge(event.target.value)} placeholder="Bestseller" className={`${inputClass} mt-2`} /></label><label className="text-sm font-bold text-[#502A2E]">Price (₹)<input type="number" min="0" value={price} onChange={(event) => setPrice(event.target.value)} className={`${inputClass} mt-2`} /></label><label className="text-sm font-bold text-[#502A2E]">Weight (g)<input type="number" min="0" value={weight} onChange={(event) => setWeight(event.target.value)} className={`${inputClass} mt-2`} /></label><label className="text-sm font-bold text-[#502A2E]">Stock<input type="number" min="0" value={stock} onChange={(event) => setStock(event.target.value)} className={`${inputClass} mt-2`} /></label><label className="text-sm font-bold text-[#502A2E]">Product image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => setImageFile(event.target.files?.[0] ?? null)} className="mt-2 block w-full text-xs text-[#805961]" /><span className="mt-1 block text-[11px] font-normal text-[#9b737b]">Images are limited to 5 MB.</span></label></div><label className="mt-5 flex items-center gap-3 text-sm font-bold text-[#502A2E]"><input type="checkbox" checked={isActive} onChange={(event) => setIsActive(event.target.checked)} className="h-4 w-4 accent-[#FF6F8E]" /> Visible in storefront</label>{error && <p className="mt-4 rounded-xl bg-[#FFF0F2] px-3 py-2 text-sm font-semibold text-[#b6425e]">{error}</p>}<button type="button" disabled={saving} onClick={() => void save()} className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#FF6F8E] text-sm font-bold text-white transition hover:bg-[#e95376] disabled:opacity-60">{saving ? 'Saving...' : <><Save className="h-4 w-4" /> Save product</>}</button></div></div>;
// }

// function ProductsTab({ products, categories, onReload }: { products: ProductRecord[]; categories: CategoryRecord[]; onReload: () => Promise<void> }) {
//   const [query, setQuery] = useState('');
//   const [editing, setEditing] = useState<ProductRecord | null | undefined>(undefined);
//   const categoryMap = useMemo(() => new Map(categories.map((category) => [category.id, category.name])), [categories]);
//   const filtered = products.filter((product) => [product.name, product.slug, categoryMap.get(product.category_id) ?? ''].some((value) => value.toLowerCase().includes(query.toLowerCase())));
//   const quickSave = async (product: ProductRecord, field: 'price' | 'stock_quantity', value: string) => { const numericValue = Number(value); if (!Number.isFinite(numericValue) || numericValue < 0) return; try { await updateProduct(product.id, { [field]: numericValue }); await onReload(); } catch (cause) { console.error('Quick product update failed', cause); } };
//   const remove = async (product: ProductRecord) => { if (!window.confirm(`Delete ${product.name}?`)) return; try { await deleteProduct(product.id); await onReload(); } catch (cause) { console.error('Product delete failed', cause); } };
//   return <section><div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-sm text-[#805961]">Keep prices, stock, and product stories up to date.</p></div><div className="flex gap-2"><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className={`${inputClass} sm:w-56`} /><button type="button" onClick={() => setEditing(null)} className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" /> Add product</button></div></div><div className="mt-5 overflow-hidden rounded-2xl border border-[#FFD6DC] bg-white"><div className="hidden grid-cols-[2fr_1.1fr_.8fr_.8fr_.7fr_auto] gap-3 border-b border-[#FFD6DC] bg-[#FFF0F2] px-4 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-[#805961] md:grid"><span>Product</span><span>Category</span><span>Price</span><span>Stock</span><span>Status</span><span /></div>{filtered.map((product) => <div key={product.id} className="grid gap-3 border-b border-[#f5dfe3] p-4 last:border-0 md:grid-cols-[2fr_1.1fr_.8fr_.8fr_.7fr_auto] md:items-center"><div className="flex items-center gap-3"><img src={product.image_url} alt="" className="h-12 w-12 rounded-xl object-cover" /><div className="min-w-0"><p className="truncate text-sm font-bold text-[#502A2E]">{product.name}</p><p className="text-xs text-[#9b737b]">{product.weight_grams}g</p></div></div><p className="text-xs text-[#805961]">{categoryMap.get(product.category_id) ?? 'Uncategorised'}</p><label className="text-xs font-semibold text-[#805961]">Price<input type="number" min="0" defaultValue={product.price} onBlur={(event) => void quickSave(product, 'price', event.currentTarget.value)} className="mt-1 h-9 w-full rounded-lg border border-[#f0c5ce] px-2 text-sm text-[#502A2E]" /></label><label className="text-xs font-semibold text-[#805961]">Stock<input type="number" min="0" defaultValue={product.stock_quantity} onBlur={(event) => void quickSave(product, 'stock_quantity', event.currentTarget.value)} className="mt-1 h-9 w-full rounded-lg border border-[#f0c5ce] px-2 text-sm text-[#502A2E]" /></label><span className={`w-fit rounded-full px-2 py-1 text-[10px] font-bold ${product.is_active && product.stock_quantity > 0 ? 'bg-[#eff9ee] text-[#638064]' : 'bg-[#EFECEB] text-[#805961]'}`}>{product.is_active ? product.stock_quantity > 0 ? 'Live' : 'Out of stock' : 'Hidden'}</span><div className="flex gap-1 md:justify-end"><button type="button" onClick={() => setEditing(product)} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#805961] hover:bg-[#FFF0F2]" aria-label={`Edit ${product.name}`}><Pencil className="h-4 w-4" /></button><button type="button" onClick={() => void remove(product)} className="flex h-9 w-9 items-center justify-center rounded-lg text-[#b6425e] hover:bg-[#FFF0F2]" aria-label={`Delete ${product.name}`}><Trash2 className="h-4 w-4" /></button></div></div>)}</div>{editing !== undefined && <ProductModal editing={editing} categories={categories} onClose={() => setEditing(undefined)} onSaved={onReload} />}</section>;
// }

// function CategoriesTab({ categories, onReload }: { categories: CategoryRecord[]; onReload: () => Promise<void> }) {
//   const [draft, setDraft] = useState({ name: '', blurb: '', image_url: '', display_order: String(categories.length) });
//   const [rows, setRows] = useState(categories);
//   useEffect(() => setRows(categories), [categories]);
//   const save = async (category: CategoryRecord) => { try { await updateCategory(category.id, { name: category.name, slug: slugify(category.name), blurb: category.blurb, image_url: category.image_url, display_order: category.display_order, is_active: category.is_active }); await onReload(); } catch (cause) { console.error('Category update failed', cause); } };
//   const add = async () => { if (!draft.name.trim()) return; try { await createCategory({ name: draft.name.trim(), slug: slugify(draft.name), blurb: draft.blurb.trim(), image_url: draft.image_url.trim(), display_order: Number(draft.display_order), is_active: true }); setDraft({ name: '', blurb: '', image_url: '', display_order: String(categories.length + 1) }); await onReload(); } catch (cause) { console.error('Category create failed', cause); } };
//   const remove = async (category: CategoryRecord) => { if (!window.confirm(`Delete ${category.name}?`)) return; try { await deleteCategory(category.id); await onReload(); } catch (cause) { console.error('Category delete failed', cause); } };
//   return <section><div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF0F2] p-4"><p className="text-sm font-bold text-[#502A2E]">Add a category</p><div className="mt-3 grid gap-2 sm:grid-cols-[1fr_1fr_1.3fr_.6fr_auto]"><input value={draft.name} onChange={(event) => setDraft({ ...draft, name: event.target.value })} placeholder="Name" className={inputClass} /><input value={draft.blurb} onChange={(event) => setDraft({ ...draft, blurb: event.target.value })} placeholder="Short description" className={inputClass} /><input value={draft.image_url} onChange={(event) => setDraft({ ...draft, image_url: event.target.value })} placeholder="Image URL" className={inputClass} /><input type="number" min="0" value={draft.display_order} onChange={(event) => setDraft({ ...draft, display_order: event.target.value })} placeholder="Order" className={inputClass} /><button type="button" onClick={() => void add()} className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" /> Add</button></div></div><div className="mt-5 space-y-3">{rows.map((category) => <div key={category.id} className="grid gap-3 rounded-2xl border border-[#FFD6DC] bg-white p-4 sm:grid-cols-[1fr_1fr_1.2fr_.5fr_auto_auto]"><input value={category.name} onChange={(event) => setRows((current) => current.map((row) => row.id === category.id ? { ...row, name: event.target.value } : row))} className={inputClass} /><input value={category.blurb} onChange={(event) => setRows((current) => current.map((row) => row.id === category.id ? { ...row, blurb: event.target.value } : row))} className={inputClass} /><input value={category.image_url} onChange={(event) => setRows((current) => current.map((row) => row.id === category.id ? { ...row, image_url: event.target.value } : row))} className={inputClass} /><input type="number" min="0" value={category.display_order} onChange={(event) => setRows((current) => current.map((row) => row.id === category.id ? { ...row, display_order: Number(event.target.value) } : row))} className={inputClass} /><label className="flex min-h-11 items-center gap-2 text-xs font-bold text-[#805961]"><input type="checkbox" checked={category.is_active} onChange={(event) => setRows((current) => current.map((row) => row.id === category.id ? { ...row, is_active: event.target.checked } : row))} className="h-4 w-4 accent-[#FF6F8E]" /> Active</label><div className="flex gap-1"><button type="button" onClick={() => void save(category)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#FF5278]" aria-label={`Save ${category.name}`}><Save className="h-4 w-4" /></button><button type="button" onClick={() => void remove(category)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#b6425e]" aria-label={`Delete ${category.name}`}><Trash2 className="h-4 w-4" /></button></div></div>)}</div></section>;
// }

// function ShippingTab({ slabs, onReload }: { slabs: ShippingSlab[]; onReload: () => Promise<void> }) {
//   const blank = { zone_name: '', min_weight_grams: '0', max_weight_grams: '1000', shipping_cost: '0' };
//   const [draft, setDraft] = useState(blank); const [rows, setRows] = useState(slabs);
//   useEffect(() => setRows(slabs), [slabs]);
//   const save = async (slab: ShippingSlab) => { try { await updateShippingSlab(slab.id, { zone_name: slab.zone_name, min_weight_grams: slab.min_weight_grams, max_weight_grams: slab.max_weight_grams, shipping_cost: slab.shipping_cost, is_active: slab.is_active }); await onReload(); } catch (cause) { console.error('Shipping update failed', cause); } };
//   const add = async () => { try { await createShippingSlab({ zone_name: draft.zone_name.trim(), min_weight_grams: Number(draft.min_weight_grams), max_weight_grams: Number(draft.max_weight_grams), shipping_cost: Number(draft.shipping_cost), is_active: true }); setDraft(blank); await onReload(); } catch (cause) { console.error('Shipping create failed', cause); } };
//   const remove = async (slab: ShippingSlab) => { if (!window.confirm('Delete this shipping slab?')) return; try { await deleteShippingSlab(slab.id); await onReload(); } catch (cause) { console.error('Shipping delete failed', cause); } };
//   return <section><div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF0F2] p-4"><p className="text-sm font-bold text-[#502A2E]">Add a weight slab</p><div className="mt-3 grid gap-2 sm:grid-cols-[1fr_.7fr_.7fr_.7fr_auto]"><input value={draft.zone_name} onChange={(event) => setDraft({ ...draft, zone_name: event.target.value })} placeholder="Zone name" className={inputClass} /><input type="number" min="0" value={draft.min_weight_grams} onChange={(event) => setDraft({ ...draft, min_weight_grams: event.target.value })} placeholder="Min g" className={inputClass} /><input type="number" min="0" value={draft.max_weight_grams} onChange={(event) => setDraft({ ...draft, max_weight_grams: event.target.value })} placeholder="Max g" className={inputClass} /><input type="number" min="0" value={draft.shipping_cost} onChange={(event) => setDraft({ ...draft, shipping_cost: event.target.value })} placeholder="₹ cost" className={inputClass} /><button type="button" onClick={() => void add()} className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-[#FF6F8E] px-4 text-sm font-bold text-white"><Plus className="h-4 w-4" /> Add</button></div></div><div className="mt-5 space-y-3">{rows.map((slab) => <div key={slab.id} className="grid gap-2 rounded-2xl border border-[#FFD6DC] bg-white p-4 sm:grid-cols-[1fr_.8fr_.8fr_.8fr_auto_auto_auto]"><input value={slab.zone_name} onChange={(event) => setRows((current) => current.map((row) => row.id === slab.id ? { ...row, zone_name: event.target.value } : row))} className={inputClass} /><input type="number" min="0" value={slab.min_weight_grams} onChange={(event) => setRows((current) => current.map((row) => row.id === slab.id ? { ...row, min_weight_grams: Number(event.target.value) } : row))} className={inputClass} /><input type="number" min="0" value={slab.max_weight_grams} onChange={(event) => setRows((current) => current.map((row) => row.id === slab.id ? { ...row, max_weight_grams: Number(event.target.value) } : row))} className={inputClass} /><input type="number" min="0" value={slab.shipping_cost} onChange={(event) => setRows((current) => current.map((row) => row.id === slab.id ? { ...row, shipping_cost: Number(event.target.value) } : row))} className={inputClass} /><label className="flex min-h-11 items-center gap-2 text-xs font-bold text-[#805961]"><input type="checkbox" checked={slab.is_active} onChange={(event) => setRows((current) => current.map((row) => row.id === slab.id ? { ...row, is_active: event.target.checked } : row))} className="h-4 w-4 accent-[#FF6F8E]" /> Active</label><button type="button" onClick={() => void save(slab)} className="flex h-11 items-center justify-center rounded-xl bg-[#FFF0F2] px-4 text-sm font-bold text-[#FF5278]"><Save className="mr-1 h-4 w-4" /> Save</button><button type="button" onClick={() => void remove(slab)} className="flex h-11 items-center justify-center rounded-xl bg-[#FFF0F2] px-3 text-[#b6425e]" aria-label="Delete shipping slab"><Trash2 className="h-4 w-4" /></button></div>)}</div></section>;
// }

// function SettingsTab({ settings, onSaved }: { settings: StoreSettings; onSaved: (settings: StoreSettings) => Promise<void> }) {
//   const [form, setForm] = useState(settings); const [saving, setSaving] = useState(false); const [notice, setNotice] = useState('');
//   useEffect(() => setForm(settings), [settings]);
//   const save = async () => { setSaving(true); setNotice(''); try { const updated = await updateStoreSettings({ whatsapp_number: form.whatsapp_number.trim(), store_name: form.store_name.trim(), origin_city: form.origin_city.trim() }); await onSaved(updated); setNotice('Store settings saved.'); } catch (cause) { console.error('Settings update failed', cause); setNotice('Could not save these settings.'); } finally { setSaving(false); } };
//   return <section className="max-w-2xl rounded-2xl border border-[#FFD6DC] bg-white p-5 sm:p-7"><p className="text-sm text-[#805961]">These details appear in customer-facing store messages and dispatch information.</p><div className="mt-6 space-y-4"><label className="block text-sm font-bold text-[#502A2E]">Store name<input value={form.store_name} onChange={(event) => setForm({ ...form, store_name: event.target.value })} className={`${inputClass} mt-2`} /></label><label className="block text-sm font-bold text-[#502A2E]">WhatsApp number<input value={form.whatsapp_number} onChange={(event) => setForm({ ...form, whatsapp_number: event.target.value })} className={`${inputClass} mt-2`} /></label><label className="block text-sm font-bold text-[#502A2E]">Origin city<input value={form.origin_city} onChange={(event) => setForm({ ...form, origin_city: event.target.value })} className={`${inputClass} mt-2`} /></label></div>{notice && <p className="mt-4 text-sm font-semibold text-[#638064]">{notice}</p>}<button type="button" disabled={saving} onClick={() => void save()} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#FF6F8E] px-5 text-sm font-bold text-white disabled:opacity-60"><Save className="h-4 w-4" /> {saving ? 'Saving...' : 'Save settings'}</button></section>;
// }

// export default function AdminPage() {
//   const [session, setSession] = useState<Session | null>(null); const [isAdmin, setIsAdmin] = useState(false); const [booting, setBooting] = useState(true); const [authMode, setAuthMode] = useState<AuthMode>('login'); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [authBusy, setAuthBusy] = useState(false); const [authError, setAuthError] = useState(''); const [authNotice, setAuthNotice] = useState(''); const [activeTab, setActiveTab] = useState<AdminTab>('products'); const [categories, setCategories] = useState<CategoryRecord[]>([]); const [products, setProducts] = useState<ProductRecord[]>([]); const [slabs, setSlabs] = useState<ShippingSlab[]>([]); const [settings, setSettings] = useState<StoreSettings>(emptySettings); const [dataLoading, setDataLoading] = useState(false); const [dataError, setDataError] = useState('');

//   const loadData = async () => { setDataLoading(true); setDataError(''); try { const data = await fetchAdminData(); setCategories(data.categories); setProducts(data.products); setSlabs(data.shippingSlabs); if (data.settings) setSettings(data.settings); } catch (cause) { console.error('Admin data load failed', cause); setDataError('Could not load the admin workspace. Please try again.'); } finally { setDataLoading(false); } };

//   useEffect(() => { let mounted = true; const inspectSession = async (nextSession: Session | null) => { if (!mounted) return; setSession(nextSession); if (!nextSession) { setIsAdmin(false); setBooting(false); return; } try { const access = await checkIsAdmin(); if (mounted) setIsAdmin(access); } catch (cause) { console.error('Admin access check failed', cause); if (mounted) setIsAdmin(false); } finally { if (mounted) setBooting(false); } }; void supabase.auth.getSession().then(({ data }) => inspectSession(data.session)); const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => { void inspectSession(nextSession); }); return () => { mounted = false; listener.subscription.unsubscribe(); }; }, []);
//   useEffect(() => { if (isAdmin) void loadData(); }, [isAdmin]);

//   const submitAuth = async () => { setAuthBusy(true); setAuthError(''); setAuthNotice(''); try { const result = authMode === 'login' ? await supabase.auth.signInWithPassword({ email: email.trim(), password }) : await supabase.auth.signUp({ email: email.trim(), password }); if (result.error) throw result.error; if (result.data.session) { await claimInitialAdmin(); const access = await checkIsAdmin(); setSession(result.data.session); setIsAdmin(access); if (!access) setAuthError('This account does not have admin access.'); } else { setAuthNotice('Check your email to finish creating the account.'); } } catch (cause) { console.error('Authentication failed', cause); setAuthError('We could not complete that request. Check your details and try again.'); } finally { setAuthBusy(false); } };
//   const logout = async () => { await supabase.auth.signOut(); setSession(null); setIsAdmin(false); };

//   if (booting) return <div className="flex min-h-screen items-center justify-center bg-[#FFF0F2] text-sm font-semibold text-[#805961]">Opening admin studio...</div>;
//   if (!session) return <AuthScreen mode={authMode} setMode={setAuthMode} email={email} setEmail={setEmail} password={password} setPassword={setPassword} error={authError} notice={authNotice} busy={authBusy} onSubmit={() => void submitAuth()} />;
//   if (!isAdmin) return <main className="flex min-h-screen items-center justify-center bg-[#FFF0F2] px-4"><div className="max-w-md rounded-3xl border border-[#FFD6DC] bg-white p-8 text-center shadow-xl"><X className="mx-auto h-10 w-10 text-[#b6425e]" /><h1 className="mt-4 font-heading text-xl font-bold text-[#502A2E]">Admin access required</h1><p className="mt-2 text-sm leading-6 text-[#805961]">This signed-in account is not listed as a store administrator.</p><button type="button" onClick={() => void logout()} className="mt-6 min-h-11 rounded-xl bg-[#FF6F8E] px-5 text-sm font-bold text-white">Sign out</button></div></main>;

//   return <div className="min-h-screen bg-[#FFF8F9] text-[#502A2E]"><AdminHeader email={session.user.email} onLogout={() => void logout()} /><main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8"><div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="font-display text-2xl text-[#FF5278]">A calm corner for the catalogue</p><h1 className="mt-1 font-heading text-3xl font-bold tracking-[-.04em] text-[#502A2E]">Admin workspace</h1></div><AdminTabs activeTab={activeTab} onChange={setActiveTab} /></div>{dataError && <p className="mb-4 rounded-xl bg-[#FFF0F2] px-4 py-3 text-sm font-semibold text-[#b6425e]">{dataError}</p>}{dataLoading ? <div className="rounded-2xl border border-[#FFD6DC] bg-white p-10 text-center text-sm font-semibold text-[#805961]">Loading workspace...</div> : activeTab === 'products' ? <ProductsTab products={products} categories={categories} onReload={loadData} /> : activeTab === 'categories' ? <CategoriesTab categories={categories} onReload={loadData} /> : activeTab === 'shipping' ? <ShippingTab slabs={slabs} onReload={loadData} /> : <SettingsTab settings={settings} onSaved={async (nextSettings) => { setSettings(nextSettings); }} />}</main></div>;
// }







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
  deleteCategory,
  deleteProduct,
  deleteShippingSlab,
  fetchAdminData,
  updateCategory,
  updateProduct,
  updateShippingSlab,
  updateStoreSettings,
  uploadProductImage,
} from '@/lib/storeApi';
import type { CategoryRecord, ProductRecord, ShippingSlab, StoreSettings } from '@/types/product';

type AdminTab = 'products' | 'categories' | 'shipping' | 'settings';
type AuthMode = 'login' | 'signup';

const inputClass =
  'h-11 w-full rounded-xl border border-[#f0c5ce] bg-white px-3 text-sm text-[#502A2E] outline-none transition focus:border-[#FF6F8E] focus:ring-4 focus:ring-[#FF6F8E]/10';
const labelClass = 'block text-xs font-bold text-[#502A2E]';
const emptySettings: StoreSettings = { id: 1, whatsapp_number: '', store_name: 'Happiness Store', origin_city: 'Pune' };

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
function genericError() {
  return 'Something went wrong. Please try again.';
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
          <p className="mt-5 font-display text-3xl text-[#502A2E]">Happiness Store</p>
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
            <p className="font-display text-xl text-[#502A2E]">Happiness Store</p>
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
  onClose,
  onSaved,
}: {
  editing: ProductRecord | null;
  categories: CategoryRecord[];
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const [name, setName] = useState(editing?.name ?? '');
  const [description, setDescription] = useState(editing?.description ?? '');
  const [categoryId, setCategoryId] = useState(editing?.category_id ?? categories[0]?.id ?? '');
  const [price, setPrice] = useState(String(editing?.price ?? ''));
  const [weight, setWeight] = useState(String(editing?.weight_grams ?? ''));
  const [stock, setStock] = useState(String(editing?.stock_quantity ?? ''));
  const [badge, setBadge] = useState(editing?.badge ?? '');
  const [imageUrl] = useState(editing?.image_url ?? '');
  const [isActive, setIsActive] = useState(editing?.is_active ?? true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async () => {
    if (!name.trim() || !categoryId || Number(price) < 0 || Number(weight) < 0 || Number(stock) < 0) {
      setError('Please complete the product details.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const nextImage = imageFile ? await uploadProductImage(imageFile) : imageUrl;
      const payload = {
        category_id: categoryId,
        name: name.trim(),
        slug: slugify(name),
        description: description.trim(),
        price: Number(price),
        weight_grams: Number(weight),
        stock_quantity: Number(stock),
        image_url: nextImage,
        badge: badge.trim() || null,
        is_active: isActive,
      };
      if (editing) await updateProduct(editing.id, payload);
      else await createProduct(payload);
      await onSaved();
      onClose();
    } catch (cause) {
      console.error('Product save failed', cause);
      setError(cause instanceof Error && cause.message.includes('image') ? cause.message : genericError());
    } finally {
      setSaving(false);
    }
  };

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
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E] sm:col-span-2">
            Description
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="mt-2 min-h-24 w-full rounded-xl border border-[#f0c5ce] px-3 py-3 text-sm text-[#502A2E] outline-none focus:border-[#FF6F8E]"
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Category
            <select
              value={categoryId}
              onChange={(event) => setCategoryId(event.target.value)}
              className={`${inputClass} mt-2`}
            >
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Badge
            <input
              value={badge}
              onChange={(event) => setBadge(event.target.value)}
              placeholder="Bestseller"
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Price (₹)
            <input
              type="number"
              min="0"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Weight (g)
            <input
              type="number"
              min="0"
              value={weight}
              onChange={(event) => setWeight(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Stock
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-sm font-bold text-[#502A2E]">
            Product image
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
              className="mt-2 block w-full text-xs text-[#805961]"
            />
            <span className="mt-1 block text-[11px] font-normal text-[#9b737b]">Images are limited to 5 MB.</span>
          </label>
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
  onReload,
}: {
  products: ProductRecord[];
  categories: CategoryRecord[];
  onReload: () => Promise<void>;
}) {
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<ProductRecord | null | undefined>(undefined);
  const categoryMap = useMemo(() => new Map(categories.map((category) => [category.id, category.name])), [categories]);
  const filtered = products.filter((product) =>
    [product.name, product.slug, categoryMap.get(product.category_id) ?? ''].some((value) =>
      value.toLowerCase().includes(query.toLowerCase()),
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
        {filtered.map((product) => (
          <div
            key={product.id}
            className="grid gap-3 border-b border-[#f5dfe3] p-4 last:border-0 md:grid-cols-[2fr_1.1fr_.8fr_.8fr_.7fr_auto] md:items-center"
          >
            <div className="flex items-center gap-3">
              <img src={product.image_url} alt="" className="h-12 w-12 rounded-xl object-cover" />
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#502A2E]">{product.name}</p>
                <p className="text-xs text-[#9b737b]">{product.weight_grams}g</p>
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
        ))}
      </div>
      {editing !== undefined && (
        <ProductModal editing={editing} categories={categories} onClose={() => setEditing(undefined)} onSaved={onReload} />
      )}
    </section>
  );
}

function CategoriesTab({ categories, onReload }: { categories: CategoryRecord[]; onReload: () => Promise<void> }) {
  const [draft, setDraft] = useState({ name: '', blurb: '', image_url: '' });
  const [rows, setRows] = useState(categories);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => setRows(categories), [categories]);

  const save = async (category: CategoryRecord) => {
    if (!category.name.trim()) {
      setError('Category name is required.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await updateCategory(category.id, {
        name: category.name.trim(),
        slug: slugify(category.name),
        blurb: category.blurb.trim(),
        image_url: category.image_url.trim(),
        is_active: category.is_active,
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
    if (!draft.name.trim()) {
      setError('Please enter a category name before adding.');
      return;
    }
    setError('');
    setBusy(true);
    try {
      await createCategory({
        name: draft.name.trim(),
        slug: slugify(draft.name),
        blurb: draft.blurb.trim(),
        image_url: draft.image_url.trim(),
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
    if (!window.confirm(`Delete ${category.name}?`)) return;
    setError('');
    try {
      await deleteCategory(category.id);
      await onReload();
    } catch (cause) {
      console.error('Category delete failed', cause);
      setError('Could not delete category. Please try again.');
    }
  };

  return (
    <section>
      <div className="rounded-2xl border border-[#FFD6DC] bg-[#FFF0F2] p-4 sm:p-5">
        <p className="text-sm font-bold text-[#502A2E]">Add a category</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr_1.4fr_auto] sm:items-end">
          <label className={labelClass}>
            Name *
            <input
              value={draft.name}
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
              value={draft.blurb}
              onChange={(event) => setDraft({ ...draft, blurb: event.target.value })}
              placeholder="Short description"
              className={`${inputClass} mt-1.5`}
            />
          </label>
          <label className={labelClass}>
            Image URL
            <input
              value={draft.image_url}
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

      <div className="mt-5 space-y-3">
        {rows.map((category) => (
          <div
            key={category.id}
            className="grid gap-3 rounded-2xl border border-[#FFD6DC] bg-white p-4 sm:grid-cols-[1fr_1fr_1.3fr_auto_auto] sm:items-end"
          >
            <label className={labelClass}>
              Name *
              <input
                value={category.name}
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
                value={category.blurb}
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
                value={category.image_url}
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
                checked={category.is_active}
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
                aria-label={`Save ${category.name}`}
              >
                <Save className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void remove(category)}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2] text-[#b6425e] transition hover:bg-[#ffe1e6]"
                aria-label={`Delete ${category.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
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

  const validateSlab = (zoneName: string, minWeight: number, maxWeight: number, cost: number): string | null => {
    if (!zoneName.trim()) return 'Zone name is required.';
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
        zone_name: slab.zone_name.trim(),
        min_weight_grams: Number(slab.min_weight_grams),
        max_weight_grams: Number(slab.max_weight_grams),
        shipping_cost: Number(slab.shipping_cost),
        is_active: slab.is_active,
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
        zone_name: draft.zone_name.trim(),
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
              value={draft.zone_name}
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
                value={slab.zone_name}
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
                checked={slab.is_active}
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
        whatsapp_number: form.whatsapp_number.trim(),
        store_name: form.store_name.trim(),
        origin_city: form.origin_city.trim(),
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
            value={form.store_name}
            onChange={(event) => setForm({ ...form, store_name: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
        <label className="block text-sm font-bold text-[#502A2E]">
          WhatsApp number
          <input
            value={form.whatsapp_number}
            onChange={(event) => setForm({ ...form, whatsapp_number: event.target.value })}
            className={`${inputClass} mt-2`}
          />
        </label>
        <label className="block text-sm font-bold text-[#502A2E]">
          Origin city
          <input
            value={form.origin_city}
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
      setCategories(data.categories);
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
          ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
          : await supabase.auth.signUp({ email: email.trim(), password });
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
          <ProductsTab products={products} categories={categories} onReload={loadData} />
        ) : activeTab === 'categories' ? (
          <CategoriesTab categories={categories} onReload={loadData} />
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