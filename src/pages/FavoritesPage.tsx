import React from 'react';
import { Layout } from '../components/layout/Layout';
import { useProducts } from '../api/products';
import { ProductCard } from '../components/ProductCard';
import { useFavorites } from '../api/favorites';
import { Heart } from 'lucide-react';

export const FavoritesPage: React.FC = () => {
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: favorites = [], isLoading: favoritesLoading } = useFavorites();

  const favoriteProducts = products.filter(p => favorites.some((f: any) => f.product_id === p.id || f.id === p.id));
  const isLoading = productsLoading || favoritesLoading;

  return (
    <Layout>
      <div className="bg-background pt-6 pb-20 min-h-screen">
        <div className="px-4 mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-white">Sevimlilar</h1>
        </div>

        {isLoading ? (
          <div className="text-center text-muted py-10">Yuklanmoqda...</div>
        ) : favoriteProducts.length > 0 ? (
          <div className="px-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {favoriteProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
            <div className="w-20 h-20 bg-[#2C2C2E] rounded-full flex items-center justify-center mb-4">
              <Heart size={32} className="text-muted" />
            </div>
            <h2 className="text-lg font-bold text-white mb-2">Sevimlilar ro'yxati bo'sh</h2>
            <p className="text-muted text-sm max-w-xs">
              Sizga yoqqan mahsulotlarni sevimlilar ro'yxatiga qo'shing
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};
