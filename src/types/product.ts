export type Category =
  | 'Night lamps'
  | 'Return gifts'
  | 'Custom fridge magnet'
  | 'Tiffins and bottles'
  | 'Festive specials'
  | 'Stationery'
  | 'Kids corner';

export interface Product {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image: string;
  badge?: string;
}

export interface CategoryInfo {
  name: Category;
  blurb: string;
  image: string;
}
