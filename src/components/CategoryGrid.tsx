import { useState } from 'react';
import { Heart, MoveUpRight } from 'lucide-react';
import type { CategoryInfo } from '@/types/product';

interface CategoryGridProps {
  categories: CategoryInfo[];
  onCategorySelect: (name: CategoryInfo['name']) => void;
}

const cardGradients = [
  'from-[#fff0f2] to-[#ffdfe4]',
  'from-[#fff2ef] to-[#ffd8d7]',
  'from-[#fff0f5] to-[#fbd9e5]',
  'from-[#fff4ef] to-[#ffe2d2]',
  'from-[#fff0e3] to-[#ffd9d0]',
];

const FALLBACK_IMAGES_BY_SLUG: Record<string, string> = {
  'stool-covers': '/categories/stool-covers.jpg',
  'wall-hangings': '/categories/wall-hangings.jpg',
  'rangoli-mats': '/categories/rangoli-mats.jpg',
  'torans-door-decor': '/categories/torans.jpg',
  'pooja-essentials': '/categories/pooja-essentials.jpg',
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function CategoryCardImage({ category }: { category: CategoryInfo }) {
  const slugKey = category.slug || toSlug(category.name);
  const localFallback = FALLBACK_IMAGES_BY_SLUG[slugKey];

  const candidates = [
    category.image?.trim(),
    localFallback,
  ].filter((src): src is string => Boolean(src));

  const [candidateIndex, setCandidateIndex] = useState(0);
  const activeSrc = candidates[candidateIndex];

  if (!activeSrc) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#fff5f6] px-2 text-center text-xs font-medium text-[#9b6872]">
        {category.name}
      </div>
    );
  }

  return (
    <img
      key={`${category.name}-${activeSrc}`}
      src={activeSrc}
      alt={category.name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        setCandidateIndex((prev) => (prev + 1 < candidates.length ? prev + 1 : candidates.length));
      }}
      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
    />
  );
}

export function CategoryGrid({ categories, onCategorySelect }: CategoryGridProps) {
  return (
    <section id="categories" className="scroll-mt-32">
      <div className="relative mb-7 text-center sm:mb-9">
        <Heart className="absolute left-[22%] top-0 h-5 w-5 -rotate-12 fill-[#ff6f8e] text-[#ff6f8e] sm:left-[31%]" />
        <p className="font-display text-2xl text-[#ff5278] sm:text-3xl">Five Shelves of Smiles</p>
        <h2 className="mt-1 font-heading text-3xl font-bold tracking-[-0.04em] text-[#502A2E] sm:text-5xl">
          Shop by Category
        </h2>
        <svg
          viewBox="0 0 260 22"
          className="mx-auto mt-1 h-5 w-48 text-[#ff8ca2] sm:w-60"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 12c33-16 40 8 72-1 32-9 40-7 64 0 25 7 39-9 55-6 19 3 31 10 61-1"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
        {categories.map((category, index) => (
          <button
            key={category.slug ?? category.name}
            type="button"
            onClick={() => onCategorySelect(category.name)}
            className={`group relative flex min-h-[192px] flex-col overflow-hidden rounded-3xl border border-[#ffd0d8] bg-gradient-to-br ${
              cardGradients[index % cardGradients.length]
            } p-3 text-center shadow-[0_8px_22px_rgba(255,111,142,0.09)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(255,111,142,0.16)] sm:min-h-[218px] sm:p-4`}
          >
            <div className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/75 text-[#ff6482] opacity-0 transition group-hover:opacity-100">
              <MoveUpRight className="h-4 w-4" />
            </div>

            <div className="mx-auto aspect-square w-full max-w-[148px] overflow-hidden rounded-2xl bg-white/60 sm:max-w-[170px]">
              <CategoryCardImage category={category} />
            </div>

            <div className="pt-3">
              <h3 className="font-heading text-sm font-bold text-[#502A2E] sm:text-base">
                {category.name}
              </h3>
              {category.blurb && (
                <p className="mt-1 line-clamp-1 text-[10px] font-medium text-[#9b6872] sm:text-xs">
                  {category.blurb}
                </p>
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}