import { useQuery } from '@tanstack/react-query';
import { apiClient as client } from './client';

export interface Story {
  id: string;
  title: string;
  image_url: string;
  images: string[];
  content: string;
  deeplink: string;
  duration_seconds: number;
  order: number;
  is_active: boolean;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
}

export const useStories = () => {
  return useQuery({
    queryKey: ['stories'],
    queryFn: async () => {
      try {
        const { data } = await client.get<{ data: Story[] }>('/stories');
        return data.data || [];
      } catch {
        return [];
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};
