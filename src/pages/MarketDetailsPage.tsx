import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Share, Globe, Search, Star } from 'lucide-react';
import { useMarkets } from '../api/markets';
import { useBranches } from '../api/branches';
import { useMarketProducts } from '../api/marketProducts';
import { ProductCard } from '../components/ProductCard';

export const MarketDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  
  const { data: markets = [], isLoading: marketsLoading } = useMarkets();
  const market = markets.find(m => m.id === id || m.slug === id);
  
  const { data: branches = [] } = useBranches(market?.id || '');
  const { data: products = [], isLoading: productsLoading } = useMarketProducts(market?.id || '');

  if (marketsLoading) {
    return <div className="h-screen bg-background text-white flex items-center justify-center">Yuklanmoqda...</div>;
  }

  if (!market) {
    return <div className="h-screen bg-background text-white flex flex-col items-center justify-center">
      <p>Bozor topilmadi</p>
      <button onClick={() => navigate(-1)} className="mt-4 text-[#2bb673]">Orqaga</button>
    </div>;
  }

  const filteredProducts = products.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Top Banner Area */}
      <div className="relative h-64 bg-zinc-900 w-full overflow-hidden">
        {market.banner ? (
          <img src={market.banner} alt={market.title} className="w-full h-full object-cover opacity-80" />
        ) : (
          <div className="w-full h-full bg-[#E50029]" /> // Fallback red color like korzinka
        )}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 z-10 p-2 bg-black/30 rounded-full text-white backdrop-blur-sm"
        >
          <ChevronLeft size={24} />
        </button>
      </div>

      {/* Market Info Header */}
      <div className="px-4 -mt-8 relative z-20">
        <div className="bg-[#1C1C1E] rounded-2xl p-4 shadow-lg flex flex-col items-center">
          <div className="flex w-full justify-between items-start mb-2">
            <div className="flex items-center space-x-3">
              {market.img ? (
                <img src={market.img} alt={market.title} className="w-12 h-12 rounded-full border-2 border-[#1C1C1E] -mt-8 bg-zinc-800 object-cover" />
              ) : (
                <div className="w-12 h-12 rounded-full border-2 border-[#1C1C1E] -mt-8 bg-[#E50029] flex items-center justify-center text-white font-bold">
                  {market.title.charAt(0)}
                </div>
              )}
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-white">{market.title}</h1>
                {market.description && (
                  <p className="text-xs text-muted mt-0.5">{market.description}</p>
                )}
              </div>
            </div>
            {market.rating != null && (
              <div className="flex items-center space-x-1 bg-black/40 px-2 py-1 rounded-lg">
                <Star size={12} className="fill-yellow-500 text-yellow-500" />
                <span className="text-xs text-white font-medium">{market.rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          <div className="flex w-full mt-4 justify-around border-t border-white/5 pt-4">
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#198754]/10 flex items-center justify-center text-[#198754]">
                <Globe size={20} />
              </div>
              <span className="text-[10px] font-medium text-[#198754]">Sayt</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-muted hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#198754]/10 flex items-center justify-center text-[#198754]">
                <Share size={20} />
              </div>
              <span className="text-[10px] font-medium text-[#198754]">Ulashish</span>
            </button>
          </div>
        </div>
      </div>

      {/* Branches Horizontal Scroll */}
      {branches.length > 0 && (
        <div className="mt-6">
          <h2 className="text-white font-bold px-4 mb-3">Filiallar ({branches.length})</h2>
          <div className="flex overflow-x-auto no-scrollbar px-4 space-x-3 pb-2">
            {branches.map((branch, i) => (
              <div key={branch.id || i} className="bg-[#1C1C1E] p-3 rounded-xl min-w-[240px] flex items-start space-x-3 shrink-0">
                {market.img ? (
                   <img src={market.img} alt="" className="w-10 h-10 rounded-xl object-cover shrink-0" />
                ) : (
                   <div className="w-10 h-10 rounded-xl bg-[#E50029] shrink-0" />
                )}
                <div className="flex flex-col overflow-hidden">
                  <h3 className="text-white text-sm font-medium truncate">{branch.name || `${market.title} Filiali`}</h3>
                  <p className="text-xs text-muted truncate mt-0.5">{branch.address}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="px-4 mt-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" size={20} />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Mahsulotlarni qidirish"
            className="w-full bg-[#1C1C1E] text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-1 focus:ring-[#2bb673] transition-all"
          />
        </div>
      </div>

      {/* Products Grid */}
      <div className="mt-6 px-4">
        <h2 className="text-white font-bold mb-4">Mahsulotlar</h2>
        {productsLoading ? (
           <div className="text-center text-muted py-10">Yuklanmoqda...</div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} marketOverride={market} />
            ))}
          </div>
        ) : (
          <div className="text-center text-muted py-8 bg-[#1C1C1E] rounded-xl">
            {searchQuery ? "Qidiruvingiz bo'yicha mahsulot topilmadi" : "Mahsulot topilmadi"}
          </div>
        )}
      </div>

    </div>
  );
};
