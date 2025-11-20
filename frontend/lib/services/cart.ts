import apiClient from '../api';

export interface CartItem {
  id: number;
  variant: number;
  quantity: number;
  variant_details?: {
    id: number;
    size: string;
    color: string;
    price: number;
    product: {
      id: number;
      name: string;
      slug: string;
    };
  };
}

export interface Cart {
  id: number;
  user: number;
  items: CartItem[];
  created_at: string;
  updated_at: string;
}

export const cartService = {
  async getCart(): Promise<Cart> {
    const response = await apiClient.get<Cart[]>('/carts/');
    // Get or create cart for current user
    if (response.data.length > 0) {
      return response.data[0];
    }
    // Create new cart if none exists
    const createResponse = await apiClient.post<Cart>('/carts/', {});
    return createResponse.data;
  },

  async addItem(variantId: number, quantity: number = 1, maxStock?: number): Promise<CartItem> {
    const cart = await this.getCart();
    
    // Check if item already exists in cart
    const existingItem = cart.items.find(item => item.variant === variantId);
    
    if (existingItem) {
      // Update existing item quantity
      const newQuantity = existingItem.quantity + quantity;
      
      // Validate against stock if provided
      if (maxStock && newQuantity > maxStock) {
        throw new Error(`Non puoi aggiungere più di ${maxStock} articoli (stock disponibile)`);
      }
      
      return await this.updateItem(existingItem.id, newQuantity);
    } else {
      // Validate stock for new item
      if (maxStock && quantity > maxStock) {
        throw new Error(`Non puoi aggiungere più di ${maxStock} articoli (stock disponibile)`);
      }
      
      // Create new cart item
      const response = await apiClient.post<CartItem>('/cart-items/', {
        cart: cart.id,
        variant: variantId,
        quantity,
      });
      return response.data;
    }
  },

  async updateItem(itemId: number, quantity: number): Promise<CartItem> {
    const response = await apiClient.patch<CartItem>(`/cart-items/${itemId}/`, {
      quantity,
    });
    return response.data;
  },

  async removeItem(itemId: number): Promise<void> {
    await apiClient.delete(`/cart-items/${itemId}/`);
  },

  async clearCart(): Promise<void> {
    const cart = await this.getCart();
    // Delete all items
    for (const item of cart.items) {
      await this.removeItem(item.id);
    }
  },
};
