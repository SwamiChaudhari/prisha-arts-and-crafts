import { useState } from 'react';
import { ECOMMERCE_COLORS, getColorHex } from '@/utils/colors';

interface ProductColorPickerProps {
  value: string[];
  onChange: (colors: string[]) => void;
}

export function ProductColorPicker({ value, onChange }: ProductColorPickerProps) {
  const [customColor, setCustomColor] = useState('');

  const toggleColor = (name: string) => {
    const exists = value.some((c) => c.toLowerCase() === name.toLowerCase());
    if (exists) {
      onChange(value.filter((c) => c.toLowerCase() !== name.toLowerCase()));
    } else {
      onChange([...value, name]);
    }
  };

  const addCustomColor = () => {
    const trimmed = customColor.trim();
    if (!trimmed) return;
    const alreadyExists = value.some(
      (c) => c.toLowerCase() === trimmed.toLowerCase()
    );
    if (!alreadyExists) {
      onChange([...value, trimmed]);
    }
    setCustomColor('');
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-800">
          Available Colors
        </label>
        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange([])}
            className="text-xs text-red-600 hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Selected chips */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((colorName) => (
            <span
              key={colorName}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-gray-900 text-white"
            >
              <span
                className="w-3 h-3 rounded-full border border-white/40 shrink-0"
                style={{ background: getColorHex(colorName) }}
              />
              {colorName}
              <button
                type="button"
                onClick={() => toggleColor(colorName)}
                aria-label={`Remove ${colorName}`}
                className="ml-0.5 text-gray-300 hover:text-white"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* E-commerce preset swatches */}
      <div className="flex flex-wrap gap-2">
        {ECOMMERCE_COLORS.map((color) => {
          const active = value.some(
            (c) => c.toLowerCase() === color.name.toLowerCase()
          );
          return (
            <button
              key={color.name}
              type="button"
              onClick={() => toggleColor(color.name)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition ${
                active
                  ? 'border-gray-900 bg-gray-100 text-gray-900 font-medium'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-gray-500'
              }`}
            >
              <span
                className="w-3 h-3 rounded-full border border-gray-300 shrink-0"
                style={{ background: color.hex }}
              />
              {color.name}
            </button>
          );
        })}
      </div>

      {/* Custom color input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={customColor}
          onChange={(e) => setCustomColor(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addCustomColor();
            }
          }}
          placeholder="Custom color (e.g. Matte Black, Pastel Peach)"
          className="flex-1 rounded-md border border-gray-300 px-3 py-1.5 text-sm"
        />
        <button
          type="button"
          onClick={addCustomColor}
          className="rounded-md bg-gray-900 px-3 py-1.5 text-sm text-white hover:bg-gray-800"
        >
          Add
        </button>
      </div>
    </div>
  );
}