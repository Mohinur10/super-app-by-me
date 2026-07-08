import { useQuery } from '@tanstack/react-query';
import { apiClient as client } from './client';

export interface Branch {
  id: string;
  name: string;
  address: string;
  lat: number;
  long: number;
  phone: string;
  working_hours: string;
  // Fallbacks if schema varies
  [key: string]: any;
}

export const fetchBranches = async (marketId: string): Promise<Branch[]> => {
  if (!marketId) return [];
  try {
    const { data } = await client.get(`/markets/${marketId}/branches`);
    return data.data || [];
  } catch (err) {
    console.error('Failed to fetch branches:', err);
    return [];
  }
};

export const useBranches = (marketId: string) => {
  return useQuery({
    queryKey: ['branches', marketId],
    queryFn: () => fetchBranches(marketId),
    enabled: !!marketId,
  });
};
