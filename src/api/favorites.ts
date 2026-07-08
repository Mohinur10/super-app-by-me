import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient as client } from './client';

export const useFavorites = () => {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      try {
        const { data } = await client.get('/favorites');
        return data.data || [];
      } catch {
        const localFavs = localStorage.getItem('local_favorites');
        return localFavs ? JSON.parse(localFavs) : [];
      }
    },
    retry: false,
  });
};

export const useToggleFavorite = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (productId: string) => {
      try {
        await client.post('/favorites', { product_id: productId });
      } catch {
        // Fallback for presentation
        const localFavs = JSON.parse(localStorage.getItem('local_favorites') || '[]');
        const isExisting = localFavs.some((f: any) => f.product_id === productId || f.id === productId || f.product?.id === productId);
        
        if (isExisting) {
          const newFavs = localFavs.filter((f: any) => f.product_id !== productId && f.id !== productId && f.product?.id !== productId);
          localStorage.setItem('local_favorites', JSON.stringify(newFavs));
        } else {
          localFavs.push({ product_id: productId });
          localStorage.setItem('local_favorites', JSON.stringify(localFavs));
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
};
