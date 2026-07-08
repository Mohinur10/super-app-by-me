import { apiClient as client } from './client';
import { useQuery } from '@tanstack/react-query';

export interface Market {
  id: string;
  title: string;
  description: string;
  img: string;
  banner: string;
  url: string;
  slug: string;
  rating: number;
  total_products: number;
  country_id: string;
  provider_id: string;
  category_ids: string[];
  order: number;
  meta_data: any;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MarketsResponse {
  ok: boolean;
  status: number;
  message: string;
  data: {
    markets: Market[];
  };
}

export const fetchMarkets = async (): Promise<Market[]> => {
  try {
    const response = await client.get<any, MarketsResponse>('/markets?q=all');
    return response?.data?.markets || [];
  } catch {
    return [];
  }
};

export const useMarkets = () => {
  return useQuery({
    queryKey: ['markets'],
    queryFn: fetchMarkets,
  });
};

export interface Branch {
  id: string;
  is_hq: boolean;
  title: { uz?: string; en?: string; ru?: string };
  img: string;
  banner: string;
  address: { uz?: string; en?: string; ru?: string } | null;
  is_active: boolean;
}

export const fetchBranches = async (): Promise<Branch[]> => {
  try {
    const response = await client.get<any, { data: Branch[] }>('/branches?limit=100');
    return response?.data || [];
  } catch {
    return [];
  }
};

export const useBranches = () => {
  return useQuery({
    queryKey: ['branches'],
    queryFn: fetchBranches,
  });
};

export interface Banner {
  id: string;
  image_url: string;
  link: string;
}

export const fetchBanners = async (): Promise<Banner[]> => {
  const response = await client.get<any, { data: Banner[] }>('/banners');
  return response.data || [];
};

export const useBanners = () => {
  return useQuery({
    queryKey: ['banners'],
    queryFn: async () => {
      try {
        const { data } = await client.get<any, { data: Banner[] }>('/banners');
        return data || [];
      } catch {
        // Fallback for presentation
        return [
          {
            id: '1',
            image_url: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80',
            link: ''
          }
        ];
      }
    },
    retry: false,
  });
};
