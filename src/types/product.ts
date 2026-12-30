export type Category = string;

export interface Product {
  id: string;
  name: string;
  category: Category;
  subcategory?: string | null;
  description: string;
  price: number;
  image: string;
  images?: string[];
  badge?: string | null;
  categoryId?: string;
  slug?: string;
  weight?: number;
  stock?: number;
  isActive?: boolean;
  colors?: string[];
}

export interface CategoryInfo {
  id?: string;
  name: Category;
  slug?: string;
  blurb: string;
  image: string;
  displayOrder?: number;
  isActive?: boolean;
}

export interface CategoryRecord {
  id: string;
  name: string;
  slug: string;
  blurb: string;
  image_url: string;
  display_order: number;
  is_active: boolean;
}

export interface ProductRecord {
  id: string;
  category_id: string;
  subcategory?: string | null;
  name: string;
  slug: string;
  description: string;
  price: number;
  weight_grams: number;
  stock_quantity: number;
  image_url: string;
  badge: string | null;
  is_active: boolean;
}

export interface ShippingSlab {
  id: string;
  zone_name: string;
  min_weight_grams: number;
  max_weight_grams: number;
  shipping_cost: number;
  is_active: boolean;
}

export interface StoreSettings {
  id: number;
  whatsapp_number: string;
  store_name: string;
  origin_city: string;
}

export interface SubcategoryRecord {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  display_order: number;
  is_active: boolean;
}