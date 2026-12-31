import { Heart, ShoppingBag } from 'lucide-react';
import { useState } from 'react';

interface LogoMarkProps {
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-16 w-16',
};

export function LogoMark({ size = 'md' }: LogoMarkProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div
      className={`${sizeClasses[size]} relative shrink-0 overflow-hidden rounded-full border border-[#f0c0bf] bg-[#fffaf8] shadow-[0_4px_14px_rgba(214,99,108,0.12)]`}
      aria-label="Prisha Crafts & Arts logo"
    >
      {!imageFailed ? (
        <img
          src="/logo.png"
          alt="Prisha Crafts & Arts"
          className="h-full w-full object-contain"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-[#EA848A]">
          <ShoppingBag className="h-6 w-6" strokeWidth={1.7} />
          <Heart className="absolute h-3 w-3 fill-[#EA848A]" strokeWidth={1.5} />
        </div>
      )}
    </div>
  );
}
