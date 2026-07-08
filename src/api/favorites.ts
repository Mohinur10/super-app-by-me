import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient as client } from './client';

export const useFavorites = () => {
  return useQuery({
    queryKey: ['favorites'],
    queryFn: async () => {
      try {
        const { data } = await client.get('/favorites');
        return data.data || [];
      } catch (err) {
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
      } catch (err) {
        // Fallback for presentation
        const localFavs = JSON.parse(localStorage.getItem('local_favorites') || '[]');
        const existing = localFavs.find((f: any) => f.product?.id === productId);
        if (existing) {
          localStorage.setItem('local_favorites', JSON.stringify(localFavs.filter((f: any) => f.product?.id !== productId)));
        } else {
          // Add a dummy favorite object
          localFavs.push({ product: { id: productId } });
          localStorage.setItem('local_favorites', JSON.stringify(localFavs));
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['favorites'] });
    },
  });
};
