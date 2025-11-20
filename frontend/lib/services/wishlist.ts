import apiClient from '../api';

export interface WishlistItem {
  id: number;
  user: number;
  product: number;
  product_details?: {
    id: number;
    name: string;
    slug: string;
    base_price: number;
    images: { image_url: string; alt_text: string }[];
  };
  added_at: string;
}

export const wishlistService = {
  async getWishlist(): Promise<WishlistItem[]> {
    const response = await apiClient.get<WishlistItem[]>('/wishlist-items/');
    return response.data;
  },

  async addItem(productId: number): Promise<WishlistItem> {
    const response = await apiClient.post<WishlistItem>('/wishlist-items/', {
      product: productId,
    });
    return response.data;
  },

  async removeItem(itemId: number): Promise<void> {
    await apiClient.delete(`/wishlist-items/${itemId}/`);
  },
  
  async checkItem(productId: number): Promise<boolean> {
      // This is a bit inefficient if list is long, but fine for MVP. 
      // Ideally backend should have an endpoint for this.
      const items = await this.getWishlist();
      return items.some(item => item.product === productId);
  }
};
