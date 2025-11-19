import apiClient from '../api';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  is_staff: boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface TokenResponse {
  access: string;
  refresh: string;
}

export const authService = {
  async register(data: RegisterData): Promise<User> {
    const response = await apiClient.post<User>('/auth/register/', data);
    return response.data;
  },

  async login(data: LoginData): Promise<TokenResponse> {
    const response = await apiClient.post<TokenResponse>('/auth/login/', data);
    const { access, refresh } = response.data;
    apiClient.setTokens(access, refresh);
    return response.data;
  },

  async refreshToken(refreshToken: string): Promise<TokenResponse> {
    const response = await apiClient.post<TokenResponse>('/auth/token/refresh/', {
      refresh: refreshToken,
    });
    return response.data;
  },

  async getProfile(): Promise<User> {
    const response = await apiClient.get<User>('/auth/me/');
    return response.data;
  },

  logout(): void {
    apiClient.clearTokens();
  },

  isAuthenticated(): boolean {
    return !!apiClient.getAccessToken();
  },
};
