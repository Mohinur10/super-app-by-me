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
  const HARDCODED_MARKETS: Market[] = [
    {
      id: '1', title: 'Bloom', description: '', img: 'https://ui-avatars.com/api/?name=Bloom&background=ff4d4f&color=fff&rounded=true&bold=true', banner: '', url: '', slug: '', rating: 5, total_products: 100, country_id: '', provider_id: '', category_ids: [], order: 1, meta_data: {}, is_active: true, created_at: '', updated_at: ''
    },
    {
      id: '2', title: 'Korzinka', description: '', img: 'https://ui-avatars.com/api/?name=Korzinka&background=e11d48&color=fff&rounded=true&bold=true', banner: '', url: '', slug: '', rating: 5, total_products: 100, country_id: '', provider_id: '', category_ids: [], order: 2, meta_data: {}, is_active: true, created_at: '', updated_at: ''
    },
    {
      id: '3', title: 'Uzum', description: '', img: 'https://ui-avatars.com/api/?name=Uzum&background=7e22ce&color=fff&rounded=true&bold=true', banner: '', url: '', slug: '', rating: 5, total_products: 100, country_id: '', provider_id: '', category_ids: [], order: 3, meta_data: {}, is_active: true, created_at: '', updated_at: ''
    },
    {
      id: '4', title: 'Safia', description: '', img: 'https://ui-avatars.com/api/?name=Safia&background=fadb14&color=fff&rounded=true&bold=true', banner: '', url: '', slug: '', rating: 5, total_products: 100, country_id: '', provider_id: '', category_ids: [], order: 4, meta_data: {}, is_active: true, created_at: '', updated_at: ''
    },
    {
      id: '5', title: 'Alif Shop', description: '', img: 'https://ui-avatars.com/api/?name=Alif+Shop&background=0284c7&color=fff&rounded=true&bold=true', banner: '', url: '', slug: '', rating: 5, total_products: 100, country_id: '', provider_id: '', category_ids: [], order: 5, meta_data: {}, is_active: true, created_at: '', updated_at: ''
    }
  ];

  try {
    const response = await client.get<any, MarketsResponse>('/markets?q=all');
    const apiMarkets = response?.data?.markets || [];
    
    // Combine API markets with hardcoded ones, avoiding duplicates by title
    const apiTitles = new Set(apiMarkets.map(m => m.title.toLowerCase()));
    const missingHardcoded = HARDCODED_MARKETS.filter(m => !apiTitles.has(m.title.toLowerCase()));
    
    return [...apiMarkets, ...missingHardcoded];
  } catch {
    return HARDCODED_MARKETS;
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
  const HARDCODED_BRANCHES: Branch[] = [
    {
      id: 'b1', is_hq: false, title: { uz: 'Bloom — Chilonzor' }, img: '', banner: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80', address: { uz: 'Toshkent shahar, Chilonzor tumani, 5-mavze, 12-uy' }, is_active: true
    },
    {
      id: 'b2', is_hq: false, title: { uz: 'Korzinka — Qoratosh' }, img: '', banner: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80', address: { uz: 'Toshkent shahar, Shayxontohur tumani, Qoratosh ko\'chasi, 5A' }, is_active: true
    },
    {
      id: 'b3', is_hq: false, title: { uz: 'Uzum — Yunusobod' }, img: '', banner: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80', address: { uz: 'Toshkent shahar, Yunusobod tumani, 19-mavze, 45-uy' }, is_active: true
    },
    {
      id: 'b4', is_hq: false, title: { uz: 'Safia — Mirzo Ulug\'bek' }, img: '', banner: 'https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80', address: { uz: 'Toshkent shahar, Mirzo Ulug\'bek tumani, Mustaqillik shoh ko\'chasi' }, is_active: true
    },
    {
      id: 'b5', is_hq: false, title: { uz: 'Alif Shop — Sergeli' }, img: '', banner: 'https://images.unsplash.com/photo-1555529771-835f59bfc50c?auto=format&fit=crop&q=80', address: { uz: 'Toshkent shahar, Sergeli tumani, Yangi Sergeli ko\'chasi' }, is_active: true
    }
  ];

  try {
    const response = await client.get<any, { data: Branch[] }>('/branches?limit=100');
    const apiBranches = response?.data || [];
    return [...apiBranches, ...HARDCODED_BRANCHES];
  } catch {
    return HARDCODED_BRANCHES;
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
