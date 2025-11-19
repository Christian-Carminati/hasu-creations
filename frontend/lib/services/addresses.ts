import apiClient from '../api';

export interface Address {
  id: number;
  user: number;
  first_name: string;
  last_name: string;
  phone: string;
  street_address: string;
  city: string;
  state_province: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  address_type: string; // 'shipping' or 'billing'
}

export interface CreateAddressData {
  first_name: string;
  last_name: string;
  phone: string;
  street_address: string;
  city: string;
  state_province: string;
  postal_code: string;
  country: string;
  is_default?: boolean;
  address_type: string;
}

export const addressService = {
  async getAddresses(): Promise<Address[]> {
    const response = await apiClient.get<Address[]>('/addresses/');
    return response.data;
  },

  async createAddress(data: CreateAddressData): Promise<Address> {
    const response = await apiClient.post<Address>('/addresses/', data);
    return response.data;
  },

  async updateAddress(id: number, data: Partial<CreateAddressData>): Promise<Address> {
    const response = await apiClient.put<Address>(`/addresses/${id}/`, data);
    return response.data;
  },

  async deleteAddress(id: number): Promise<void> {
    await apiClient.delete(`/addresses/${id}/`);
  },
};
