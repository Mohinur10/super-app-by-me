import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Star, ChevronRight } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { TopHeader } from '../components/layout/TopHeader';
import { useMarkets } from '../api/markets';
import clsx from 'clsx';

export const Markets: React.FC = () => {
  const navigate = useNavigate();
  const { data: markets = [], isLoading } = useMarkets();
  const [search, setSearch] = useState('');

  const filteredMarkets = markets.filter(m => 
    m.title.toLowerCase().includes(search.toLowerCase()) || 
    (m.description && m.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Layout>
      <TopHeader 
        title="Bozorlar" 
        rightElement={<span>{markets.length} ta</span>} 
      />
      
      <div className="px-4 pb-4">
        <div className="relative mb-4">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search size={18} className="text-muted" />
          </div>
          <input
            type="text"
            placeholder="Bozorlarni qidirish"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#2C2C2E] text-white rounded-xl py-2.5 pl-10 pr-4 text-[15px] focus:outline-none placeholder-muted"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto no-scrollbar mb-4 pb-2">
          {['Bloom', 'Korzinka', 'Uzum', 'Safia', 'Alif Shop'].map((name) => {
            const market = markets.find(m => m.title.toLowerCase().includes(name.toLowerCase()));
            const id = market?.id || name.toLowerCase();
            const img = market?.img || `https://ui-avatars.com/api/?name=${name}&background=random`;
            return (
              <button
                key={id}
                onClick={() => navigate(`/markets/${market?.slug || id}`)}
                className="flex items-center space-x-2 whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors shrink-0 bg-[#2C2C2E] text-white hover:bg-[#3C3C3E] shadow-sm"
              >
                <img src={img} alt={name} className="w-5 h-5 rounded-full bg-white object-cover" />
                <span>{name}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
          {isLoading ? (
            <div className="p-4 text-center text-muted">Yuklanmoqda...</div>
          ) : (
            filteredMarkets.map((market, index) => (
              <div 
                key={market.id}
                onClick={() => navigate(`/markets/${market.slug || market.id}`)}
                className={clsx(
                  "flex items-center p-3 hover:bg-[#252528] active:bg-[#2c2c2e] transition-colors cursor-pointer",
                  index !== filteredMarkets.length - 1 && "border-b border-border/50"
                )}
              >
                <img 
                  src={market.img} 
                  alt={market.title} 
                  className="w-12 h-12 rounded-full object-cover mr-3 shrink-0 bg-white"
                />
                
                <div className="flex-1 min-w-0 pr-2">
                  <div className="text-[16px] font-bold text-white truncate">{market.title}</div>
                  <div className="text-[13px] text-muted truncate">{market.description}</div>
                </div>

                <div className="flex items-center space-x-1.5 shrink-0">
                  <Star size={14} className="text-[#F5A623] fill-[#F5A623]" />
                  <span className="text-sm font-semibold text-white">
                    {market.rating > 0 ? market.rating.toFixed(1) : '0.0'}
                  </span>
                  <ChevronRight size={18} className="text-muted" />
                </div>
              </div>
            ))
          )}
          {!isLoading && filteredMarkets.length === 0 && (
            <div className="p-4 text-center text-muted">Bozor topilmadi</div>
          )}
        </div>
      </div>
    </Layout>
  );
};
