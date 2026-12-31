import { useEffect, useMemo, useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import type { ShippingSlab, StoreSettings } from '@/types/product';
import type { CartItem } from '@/hooks/useCart';
import { getColorHex } from '@/utils/colors';

const DEFAULT_WHATSAPP_NUMBER = '917709191609';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  slabs: ShippingSlab[];
  settings: StoreSettings;
  onClose: () => void;
  onQuantity: (productId: string, quantity: number, selectedColor?: string) => void;
  onRemove: (productId: string, selectedColor?: string) => void;
}

const inr = (value: number) => `₹${value.toLocaleString('en-IN')}`;

function getCartItemThumbnail(item: CartItem): string {
  const candidate = item as CartItem & { image_url?: string | null; images?: string[] | null };
  if (Array.isArray(candidate.images) && candidate.images.length > 0) {
    const first = candidate.images.find((url) => typeof url === 'string' && url.trim().length > 0);
    if (first) return first.trim();
  }
  return candidate.image_url?.trim() || item.image || '';
}

function getCartRowKey(item: CartItem): string {
  const normalizedColor = (item.selectedColor ?? '').trim().toLowerCase() || 'default';
  return `${item.productId}__${normalizedColor}`;
}

export function CartDrawer({ open, items, slabs, settings, onClose, onQuantity, onRemove }: CartDrawerProps) {
  const [zones, setZones] = useState<string[]>([]);
  const [zone, setZone] = useState('');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open || zones.length > 0 || slabs.length === 0) return;
    const distinct = [...new Set(slabs.map((slab) => slab.zone_name))];
    setZones(distinct);
    setZone((current) => current || distinct[0]);
  }, [open, slabs, zones.length]);

  const totalWeight = useMemo(
    () => items.reduce((sum, item) => sum + item.weight * item.quantity, 0),
    [items]
  );
  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const zoneSlabs = useMemo(
    () => slabs.filter((slab) => slab.zone_name === zone),
    [slabs, zone]
  );
  const matchedSlab = zoneSlabs.find(
    (slab) => totalWeight >= slab.min_weight_grams && totalWeight <= slab.max_weight_grams
  );
  const shipping = matchedSlab ? Number(matchedSlab.shipping_cost) : null;
  const grandTotal = subtotal + (shipping ?? 0);

  const placeOrder = () => {
    setError('');
    if (items.length === 0) return;
    if (!name.trim()) {
      setError('Please add your name so we know who the parcel is for.');
      return;
    }
    if (!address.trim()) {
      setError('Please add a delivery address with pincode.');
      return;
    }
    const cleanNumber = (settings.whatsapp_number || DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '');
    if (!cleanNumber) {
      setError('The store WhatsApp number is not set up yet. Please contact us directly.');
      return;
    }
    const lines = [
      ` NEW ORDER — ${(settings.store_name || 'Prisha Crafts & Arts').toUpperCase()} `,
      '',
      `Name: ${name.trim()}`,
      `Delivery Address: ${address.trim()}`,
      '',
      'Items:',
      ...items.map((item, index) => {
        const colorLabel = item.selectedColor?.trim();
        const colorPart = colorLabel ? ` | Color: ${colorLabel}` : '';
        return `${index + 1}. ${item.name}${colorPart} — ${item.quantity} × ${inr(item.price)} = ${inr(item.price * item.quantity)}`;
      }),
      '━━━━━━━━━━━━━━━',
      `Subtotal: ${inr(subtotal)}`,
      `Total Weight: ${totalWeight}g`,
      zone ? `Delivery Zone: ${zone}` : '',
      `Shipping: ${shipping === null ? 'Confirmed on WhatsApp' : inr(shipping)}`,
      `Grand Total: ${inr(grandTotal)} `,
      '━━━━━━━━━━━━━━━',
      note.trim() ? `Note: ${note.trim()} ` : '',
    ].filter(Boolean);
    window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#502A2E]/35 backdrop-blur-sm animate-fade-in" role="presentation" onMouseDown={onClose}>
      <aside role="dialog" aria-modal="true" aria-label="Shopping cart" onMouseDown={(event) => event.stopPropagation()} className="animate-drawer-in flex h-full w-full max-w-md flex-col bg-[#FFF8F9] shadow-2xl">
        <header className="flex items-center justify-between border-b border-[#FFD6DC] bg-white px-5 py-4">
          <p className="flex items-center gap-2 font-heading text-lg font-bold text-[#502A2E]">
            <ShoppingBag className="h-5 w-5 text-[#FF5278]" /> Your basket
            {items.length > 0 && <span className="rounded-full bg-[#FF6F8E] px-2 py-0.5 text-[10px] font-bold text-white">{items.reduce((sum, item) => sum + item.quantity, 0)}</span>}
          </p>
          <button type="button" onClick={onClose} aria-label="Close cart" className="flex h-11 w-11 items-center justify-center rounded-full text-[#502A2E] transition hover:bg-[#FFE4E6]"><X className="h-5 w-5" /></button>
        </header>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0F2] text-[#FF6F8E]"><ShoppingBag className="h-7 w-7" strokeWidth={1.5} /></span>
              <p className="mt-4 font-heading text-lg font-bold text-[#502A2E]">Your basket is empty</p>
              <p className="mt-2 max-w-60 text-sm leading-6 text-[#805961]">Add a few little joys and they will gather here.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => {
                const rowKey = getCartRowKey(item);
                return (
                  <li key={rowKey} className="flex gap-3 rounded-2xl border border-[#FFD6DC] bg-white p-3">
                    <img src={getCartItemThumbnail(item)} alt={item.name} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#502A2E]">{item.name}</p>
                      {item.selectedColor && (
                        <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#805961]">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                            style={{ background: getColorHex(item.selectedColor) }}
                          />
                          Color: {item.selectedColor}
                        </p>
                      )}
                      <p className="mt-0.5 text-xs text-[#805961]">{inr(item.price)} · {item.weight}g each</p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="flex items-center rounded-full border border-[#FFD6DC]">
                          <button
                            type="button"
                            aria-label={`Reduce ${item.name}`}
                            onClick={() => onQuantity(item.productId, item.quantity - 1, item.selectedColor)}
                            disabled={item.quantity <= 1}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-[#502A2E] disabled:opacity-30"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-7 text-center text-sm font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label={`Add another ${item.name}`}
                            onClick={() => onQuantity(item.productId, item.quantity + 1, item.selectedColor)}
                            disabled={item.quantity >= item.stock}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-[#502A2E] disabled:opacity-30"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${item.name}`}
                          onClick={() => onRemove(item.productId, item.selectedColor)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-[#b6425e] transition hover:bg-[#FFF0F2]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t border-[#FFD6DC] bg-white px-5 py-4">
            <label className="block text-xs font-bold text-[#502A2E]">
              Delivery zone
              <select value={zone} onChange={(event) => setZone(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-[#f0c5ce] bg-white px-3 text-sm font-semibold outline-none focus:border-[#FF6F8E]">
                {zones.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
            <div className="mt-3 grid gap-2 rounded-2xl bg-[#FFF0F2] p-3 text-sm">
              <p className="flex justify-between text-[#805961]"><span>Total weight</span><span className="font-bold text-[#502A2E]">{totalWeight}g</span></p>
              <p className="flex justify-between text-[#805961]"><span>Subtotal</span><span className="font-bold text-[#502A2E]">{inr(subtotal)}</span></p>
              <p className="flex justify-between text-[#805961]"><span>Shipping</span><span className="font-bold text-[#502A2E]">{shipping === null ? <span className="inline-flex items-center gap-1 text-xs"><Truck className="h-4 w-4 text-[#FF5278]" /> Confirmed on WhatsApp</span> : inr(shipping)}</span></p>
              <p className="flex justify-between border-t border-[#FFD6DC] pt-2 text-[#805961]"><span className="font-bold">Grand total</span><span className="font-bold text-[#502A2E]">{inr(grandTotal)}</span></p>
            </div>
            {shipping === null && <p className="mt-2 text-[11px] font-semibold text-[#a67425]">This parcel is heavier than our listed slabs — shipping confirmed on WhatsApp.</p>}
            <div className="mt-3 grid gap-2">
              <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name *" className="h-11 rounded-xl border border-[#f0c5ce] px-3 text-sm outline-none focus:border-[#FF6F8E]" />
              <textarea value={address} onChange={(event) => setAddress(event.target.value)} placeholder="Delivery address & pincode *" rows={2} className="rounded-xl border border-[#f0c5ce] px-3 py-2.5 text-sm outline-none focus:border-[#FF6F8E]" />
              <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Order note (optional)" className="h-11 rounded-xl border border-[#f0c5ce] px-3 text-sm outline-none focus:border-[#FF6F8E]" />
            </div>
            {error && <p className="mt-2 rounded-xl bg-[#FFF0F2] px-3 py-2 text-xs font-bold text-[#b6425e]">{error}</p>}
            <button type="button" onClick={placeOrder} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-bold text-white transition hover:brightness-95 active:scale-[0.99]"><MessageCircle className="h-5 w-5" /> Order on WhatsApp</button>
          </footer>
        )}
      </aside>
    </div>
  );
}