import { apiClient } from './client';
import { useQuery } from '@tanstack/react-query';

export interface Product {
  id: string;
  provider_slug: string;
  external_id: string;
  title: string;
  description: string;
  brand: string;
  price: number;
  discount_price: number;
  stock: number;
  attributes: any[];
  specifications: any;
  images: string[];
  main_image: string;
  currency: string;
  is_available: boolean;
  is_active: boolean;
  market_id: string;
}

export interface ProductsResponse {
  ok: boolean;
  status: number;
  message: string;
  data: {
    items: Product[];
  };
}

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await apiClient.get<any, ProductsResponse>('/products?q=all');
  return response.data.items || [];
};

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });
};
