import apiClient from '../api';

export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
}

export interface Variant {
  id: number;
  size: string;
  color: string;
  stock_quantity: number;
  price_adjustment: number;
  is_available: boolean;
}

export interface ProductImage {
  id: number;
  image: string;
  alt_text?: string;
  is_feature: boolean;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  materials?: string;
  care_instructions?: string;
  base_price: number;
  category: number;
  is_featured: boolean;
  is_active: boolean;
  average_rating?: number;
  review_count?: number;
  variants?: Variant[];
  images?: ProductImage[];
  created_at: string;
  updated_at: string;
}

export interface ProductFilters {
  category?: string;
  is_featured?: boolean;
  search?: string;
}

export const productService = {
  async getProducts(filters?: ProductFilters): Promise<Product[]> {
    const response = await apiClient.get<Product[]>('/products/', {
      params: filters,
    });
    return response.data;
  },

  async getProductBySlug(slug: string): Promise<Product> {
    const response = await apiClient.get<Product>(`/products/${slug}/`);
    return response.data;
  },

  async getCategories(): Promise<Category[]> {
    const response = await apiClient.get<Category[]>('/categories/');
    return response.data;
  },
};
