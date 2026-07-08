import { useQuery } from '@tanstack/react-query';
import { apiClient as client } from './client';

export const useNotifications = () => {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      // Intentionally passing the real endpoint to preserve architecture.
      // Will return 401 Unauthorized naturally if token is invalid/missing.
      const { data } = await client.get('/notifications');
      return data.data || [];
    },
    retry: false, // Don't retry on 401s
  });
};
