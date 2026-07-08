import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Loader2 } from 'lucide-react';
import type { Product } from '../api/products';
import { useMarkets } from '../api/markets';
import { useFavorites, useToggleFavorite } from '../api/favorites';

interface ProductCardProps {
  product: Product;
  marketOverride?: any;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, marketOverride }) => {
  const navigate = useNavigate();
  const { data: markets = [] } = useMarkets();
  const { data: favorites = [] } = useFavorites();
  const { mutate: toggleFavorite, isPending } = useToggleFavorite();
  
  const market = marketOverride || markets.find((m: any) => m.id === product.market_id);
  const isFav = favorites.some((f: any) => f.product_id === product.id || f.id === product.id || f.product?.id === product.id);

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="bg-surface rounded-2xl overflow-hidden shadow-sm relative cursor-pointer group active:scale-95 transition-transform flex flex-col"
    >
      {/* Favorite Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorite(product.id);
        }}
        disabled={isPending}
        className="absolute top-2 right-2 p-1.5 bg-black/20 rounded-full text-white backdrop-blur-sm z-10 hover:bg-black/40 transition-colors"
      >
        {isPending ? <Loader2 size={16} className="animate-spin text-white" /> : <Heart size={16} className={isFav ? "fill-[#2bb673] text-[#2bb673]" : ""} />}
      </button>

      {/* Market Logo Badge */}
      {market && (
        <div className="absolute top-2 left-2 z-10">
          <img 
            src={market.img} 
            alt={market.title} 
            className="w-6 h-6 rounded-full border-2 border-surface object-cover bg-white"
          />
        </div>
      )}

      {/* Image */}
      <div className="aspect-square bg-white relative">
        <img 
          src={product.main_image} 
          alt={product.title}
          className="w-full h-full object-contain p-2"
          loading="lazy"
        />
        {/* Discount Badge */}
        {product.discount_price && product.discount_price < product.price && (
          <div className="absolute bottom-2 left-2 bg-[#EF4444] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
            -{Math.round((1 - product.discount_price / product.price) * 100)}%
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-white text-[13px] font-medium leading-tight line-clamp-2 mb-2 flex-1 group-hover:text-primary-dark transition-colors">
          {product.title}
        </h3>
        
        <div className="mt-auto">
          {product.discount_price && product.discount_price < product.price ? (
            <>
              <div className="text-muted text-[11px] line-through mb-0.5">
                {product.price.toLocaleString()} {product.currency}
              </div>
              <div className="text-[#2bb673] font-bold text-[14px]">
                {product.discount_price.toLocaleString()} {product.currency}
              </div>
            </>
          ) : (
            <div className="text-[#2bb673] font-bold text-[14px] mt-[18px]">
              {product.price.toLocaleString()} {product.currency}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
