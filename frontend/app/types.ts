// frontend/app/types.ts

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
}

export interface ProductImage {
  id: number;
  image_url: string; // URL to the image
  alt_text: string;
}

export interface Variant {
  id: number;
  product: number; // Product ID
  color: string;
  size: string;
  material: string;
  price: string; // Decimal string
  stock: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  category: Category;
  price: string; // Decimal string
  images: ProductImage[];
  variants: Variant[];
  created_at: string;
  updated_at: string;
}
