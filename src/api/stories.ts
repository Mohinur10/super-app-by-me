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
        return data.data;
      } catch (err) {
        // Fallback: Return dummy stories from markets or generic
        return [
          {
            id: '1', title: 'Korzinka', image_url: 'https://cdn.payme.uz/merchants/21c4b78996fe118a803e05a2e584f03a276b5c3d.png',
            images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800'], content: '', deeplink: 'https://korzinka.uz', duration_seconds: 5, order: 1, is_active: true, is_pinned: false, created_at: '', updated_at: ''
          },
          {
            id: '2', title: 'Uzum', image_url: 'https://images.uzum.uz/cg2uulnhj8j9g699g300/original.jpg',
            images: ['https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800'], content: '', deeplink: 'https://uzum.uz', duration_seconds: 5, order: 2, is_active: true, is_pinned: false, created_at: '', updated_at: ''
          },
          {
            id: '3', title: 'Safia', image_url: 'https://cdn.payme.uz/merchants/1cc4b78996fe118a803e05a2e584f03a276b5c3d.png',
            images: ['https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=80&w=800'], content: '', deeplink: 'https://safia.uz', duration_seconds: 5, order: 3, is_active: true, is_pinned: false, created_at: '', updated_at: ''
          }
        ];
      }
    },
  });
};
