import apiClient from '../api';

export interface Review {
  id: number;
  user: number;
  product: number;
  rating: number;
  comment: string;
  created_at: string;
  edited_at: string;
  is_verified_purchase: boolean;
}

export interface CreateReviewData {
  product: number;
  rating: number;
  comment: string;
}

export const reviewService = {
  async createReview(data: CreateReviewData): Promise<Review> {
    const response = await apiClient.post<Review>('/reviews/', data);
    return response.data;
  },

  async getReviews(productId?: number): Promise<Review[]> {
    const response = await apiClient.get<Review[]>('/reviews/', {
      params: productId ? { product: productId } : undefined,
    });
    return response.data;
  },
};
