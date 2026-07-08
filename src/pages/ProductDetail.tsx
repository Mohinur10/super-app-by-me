import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ChevronLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { useProducts } from '../api/products';
import { useCart } from '../context/CartContext';
import { useFavorites, useToggleFavorite } from '../api/favorites';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: products = [] } = useProducts();
  const { data: favorites = [] } = useFavorites();
  const { mutate: toggleFavorite, isPending: favoritePending } = useToggleFavorite();
  const { items, addItem, updateQuantity, removeItem } = useCart();
  
  const product = products.find(p => p.id === id);
  const cartItem = items.find(item => item.product.id === id);
  const isFav = product ? favorites.some((f: any) => f.product_id === product.id || f.id === product.id || f.product?.id === product.id) : false;

  if (!product) {
    return <div className="p-4 text-white">Mahsulot topilmadi</div>;
  }

  const quantity = cartItem?.quantity || 0;

  return (
    <div className="min-h-screen bg-background pb-[100px]">
      {/* Top Header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background/80 backdrop-blur-md">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center bg-[#2C2C2E] rounded-full text-white active:scale-95 transition-transform"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          disabled={favoritePending}
          className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white"
        >
          <Heart size={20} className={isFav ? "fill-[#2bb673] text-[#2bb673]" : ""} />
        </button>
      </div>

      {/* Main Image */}
      <div className="w-full aspect-square bg-white mt-[72px] relative rounded-b-3xl overflow-hidden">
        <img 
          src={product.main_image} 
          alt={product.title} 
          className="w-full h-full object-contain p-4"
        />
        {/* Gallery indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-1.5">
          {product.images?.map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-primary-dark' : 'bg-gray-300'}`} />
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        {product.discount_price && product.discount_price < product.price && (
          <div className="inline-block bg-[#EF4444] text-white text-[11px] font-bold px-2 py-1 rounded-full mb-3">
            Chegirma
          </div>
        )}
        
        <h1 className="text-xl font-bold text-white mb-2 leading-snug">
          {product.title}
        </h1>
        
        <div className="flex items-end space-x-3 mb-6">
          <span className="text-2xl font-bold text-[#2bb673]">
            {(product.discount_price || product.price).toLocaleString()} {product.currency}
          </span>
          {product.discount_price && product.discount_price < product.price && (
            <span className="text-lg text-muted line-through mb-1">
              {product.price.toLocaleString()}
            </span>
          )}
        </div>

        {product.description && (
          <div>
            <h3 className="text-white font-medium mb-2">Tavsif</h3>
            <p className="text-muted text-sm leading-relaxed">
              {product.description}
            </p>
          </div>
        )}
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-[#1C1C1E] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)] z-40">
        {quantity === 0 ? (
          <button 
            onClick={() => addItem(product)}
            className="w-full bg-[#198754] text-white font-bold text-[16px] py-4 rounded-full active:scale-95 transition-transform shadow-lg"
          >
            Savatga qo'shish
          </button>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 bg-[#2C2C2E] p-1.5 rounded-full">
              <button 
                onClick={() => updateQuantity(product.id, -1)}
                className="w-12 h-12 flex items-center justify-center bg-surface rounded-full text-white active:scale-95 transition-transform shadow-sm"
              >
                <Minus size={24} />
              </button>
              <span className="text-xl font-bold text-white min-w-[32px] text-center">
                {quantity}
              </span>
              <button 
                onClick={() => updateQuantity(product.id, 1)}
                className="w-12 h-12 flex items-center justify-center bg-[#198754] rounded-full text-white active:scale-95 transition-transform shadow-sm"
              >
                <Plus size={24} />
              </button>
            </div>
            
            <button 
              onClick={() => removeItem(product.id)}
              className="w-14 h-14 flex items-center justify-center bg-[#2C2C2E] rounded-full text-white hover:bg-red-500 hover:text-white transition-colors shadow-sm"
            >
              <Trash2 size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
