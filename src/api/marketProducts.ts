import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from './products';

/**
 * Isolated local filtering logic as a temporary workaround.
 * If backend supports `/v2/products?market_id=...` in the future,
 * this hook can simply be swapped to call that endpoint.
 */
export const useMarketProducts = (marketId: string) => {
  return useQuery({
    queryKey: ['products', 'market', marketId],
    queryFn: async () => {
      // Temporary solution until `/v2/products?market_id=...` is fully supported
      // We fetch all products and filter locally for now, since fake mapping is forbidden.
      const allProducts = await fetchProducts();
      return allProducts.filter(p => p.market_id === marketId);
    },
    enabled: !!marketId,
  });
};
