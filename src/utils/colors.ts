export interface ColorOption {
  name: string;
  hex: string;
}

export const ECOMMERCE_COLORS: ColorOption[] = [
  { name: 'Black', hex: '#111827' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Red', hex: '#DC2626' },
  { name: 'Maroon', hex: '#7F1D1D' },
  { name: 'Pink', hex: '#EC4899' },
  { name: 'Rose Gold', hex: '#B76E79' },
  { name: 'Orange', hex: '#F97316' },
  { name: 'Yellow', hex: '#EAB308' },
  { name: 'Gold', hex: '#D4AF37' },
  { name: 'Green', hex: '#16A34A' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Teal', hex: '#0D9488' },
  { name: 'Blue', hex: '#2563EB' },
  { name: 'Navy', hex: '#1E3A8A' },
  { name: 'Sky Blue', hex: '#38BDF8' },
  { name: 'Purple', hex: '#9333EA' },
  { name: 'Lavender', hex: '#C4B5FD' },
  { name: 'Brown', hex: '#78350F' },
  { name: 'Beige', hex: '#D6C7B2' },
  { name: 'Grey', hex: '#6B7280' },
  { name: 'Silver', hex: '#C0C0C0' },
  {
    name: 'Multicolor',
    hex: 'linear-gradient(135deg, #ef4444, #eab308, #22c55e, #3b82f6)',
  },
];

export const getColorHex = (colorName: string): string => {
  const match = ECOMMERCE_COLORS.find(
    (c) => c.name.toLowerCase() === colorName.trim().toLowerCase()
  );
  return match ? match.hex : '#9CA3AF';
};