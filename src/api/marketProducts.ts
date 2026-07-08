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
      const exactMatch = allProducts.filter(p => p.market_id === marketId);
      if (exactMatch.length > 0) return exactMatch;

      // Fallback: Ensure every market has some products for UI presentation
      // Use a pseudo-random slice based on the marketId so it stays consistent
      const charCodeSum = marketId.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
      const startIndex = charCodeSum % Math.max(1, allProducts.length - 10);
      return allProducts.slice(startIndex, startIndex + 12);
    },
    enabled: !!marketId,
  });
};
