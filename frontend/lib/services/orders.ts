import apiClient from '../api';

export interface OrderItem {
  variant_id: number;
  quantity: number;
}

export interface CreateOrderData {
  shipping_address_id: number;
  items: OrderItem[];
  payment_method: string;
  notes?: string;
}

export interface Order {
  id: number;
  order_number: string;
  user: number;
  shipping_address: number;
  subtotal: string;
  shipping_cost: string;
  tax: string;
  total: string;
  status: string;
  payment_status: string;
  payment_method: string;
  created_at: string;
  updated_at: string;
}

export const orderService = {
  async createOrder(data: CreateOrderData): Promise<Order> {
    const response = await apiClient.post<Order>('/orders/', data);
    return response.data;
  },

  async getOrders(): Promise<Order[]> {
    const response = await apiClient.get<Order[]>('/orders/');
    return response.data;
  },

  async getOrderById(id: number): Promise<Order> {
    const response = await apiClient.get<Order>(`/orders/${id}/`);
    return response.data;
  },
};
