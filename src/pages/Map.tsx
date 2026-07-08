import React, { useState } from 'react';
import { Search, Plus, Minus, Navigation, ChevronDown, MapPin, ChevronRight, X, ExternalLink } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { useMarkets, useBranches, type Branch } from '../api/markets';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';

export const MapPage: React.FC = () => {
  const { data: markets = [] } = useMarkets();
  const { data: branches = [] } = useBranches();
  const [search, setSearch] = useState('');
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null);
  const [selectedBranch, setSelectedBranch] = useState<Branch | null>(null);
  const navigate = useNavigate();
  
  const displayChips = markets;
    
  // Refined filtering: if we have a selected market, try to find branches whose title matches market title.
  const getFilteredBranches = () => {
    if (!selectedMarketId) return [];
    const market = markets.find(m => m.id === selectedMarketId);
    if (!market) return [];
    return branches.filter(b => {
      const bTitle = (b.title?.uz || b.title?.en || b.title?.ru || '').toLowerCase();
      const mTitle = market.title.toLowerCase();
      return bTitle.includes(mTitle) || mTitle.includes(bTitle);
    });
  };

  const currentBranches = getFilteredBranches();

  return (
    <Layout>
      <div className="absolute inset-0 bg-[#C8C8C8] -z-10" />

      <div className="p-4 space-y-3 z-10 relative">
        <div className="relative">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search size={18} className="text-muted" />
          </div>
          <input
            type="text"
            placeholder="Do'konlarni qidirish"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#2C2C2E] text-white rounded-full py-2.5 pl-10 pr-4 text-[15px] focus:outline-none placeholder-muted shadow-lg"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto no-scrollbar">
          {displayChips.map(market => (
            <button
              key={market.id}
              onClick={() => {
                setSelectedMarketId(market.id);
                setSelectedBranch(null);
              }}
              className={clsx(
                "flex items-center space-x-2 whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors shrink-0 shadow-lg",
                selectedMarketId === market.id ? "bg-[#198754] text-white" : "bg-[#2C2C2E] text-white hover:bg-[#3C3C3E]"
              )}
            >
              <img src={market.img} alt={market.title} className="w-5 h-5 rounded-full bg-white object-cover" />
              <span>{market.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute right-4 bottom-[400px] flex flex-col space-y-3 z-10">
        <div className="flex flex-col space-y-px bg-[#2C2C2E] rounded-full overflow-hidden shadow-lg">
          <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#3C3C3E] transition-colors">
            <Plus size={20} />
          </button>
          <div className="h-px bg-border/50 w-full" />
          <button className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#3C3C3E] transition-colors">
            <Minus size={20} />
          </button>
        </div>
        <button className="w-10 h-10 flex items-center justify-center bg-[#EF4444] text-white rounded-full hover:bg-red-600 transition-colors shadow-lg">
          <Navigation size={18} className="fill-current transform rotate-45" />
        </button>
      </div>

      {/* Bottom Sheet for Branches */}
      {selectedMarketId && !selectedBranch && (
        <div className="absolute bottom-[70px] left-0 right-0 bg-background rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)] z-40 max-h-[60vh] flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <h2 className="text-white font-bold text-lg">Filialni toping</h2>
            <button className="flex items-center space-x-1 text-muted text-sm">
              <span>Filiallar ({currentBranches.length})</span>
              <ChevronDown size={16} />
            </button>
          </div>
          <div className="p-4 border-b border-border/50">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted" />
              <input 
                type="text" 
                placeholder="Filial nomi yoki manzilini qidirish" 
                className="w-full bg-[#2C2C2E] text-white rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 pb-20 space-y-4">
              <div className="text-xs font-bold text-muted uppercase">Filiallar</div>
              {currentBranches.length === 0 ? (
                <div className="text-center text-muted py-4">Filiallar topilmadi</div>
              ) : (
                currentBranches.map(branch => (
                  <div 
                    key={branch.id} 
                    onClick={() => setSelectedBranch(branch)}
                    className="flex items-center justify-between cursor-pointer active:scale-[0.98] transition-transform group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-[#2C2C2E] flex items-center justify-center shrink-0">
                        <MapPin size={20} className="text-[#198754]" />
                      </div>
                      <div>
                        <div className="text-white font-medium text-sm">{branch.title?.uz || 'Filial'}</div>
                        <div className="text-muted text-xs mt-0.5 line-clamp-1">{branch.address?.uz || 'Manzil kiritilmagan'}</div>
                      </div>
                    </div>
                    <ChevronRight size={20} className="text-muted group-hover:text-white transition-colors" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Branch Detail Modal */}
      {selectedBranch && (
        <div className="absolute bottom-[70px] left-0 right-0 bg-background rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.5)] z-50 flex flex-col max-h-[85vh]">
          <div className="relative h-40 bg-surface rounded-t-3xl overflow-hidden shrink-0">
            {selectedBranch.banner ? (
              <img src={selectedBranch.banner} alt="Banner" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted">Rasm yo'q</div>
            )}
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-10 h-1 bg-white/50 rounded-full" />
            <button 
              onClick={() => setSelectedBranch(null)}
              className="absolute top-4 right-4 w-8 h-8 bg-black/50 backdrop-blur-md rounded-full flex items-center justify-center text-white"
            >
              <X size={18} />
            </button>
          </div>
          
          <div className="p-4 flex-1 overflow-y-auto pb-20">
            <h1 className="text-2xl font-bold text-white mb-4">{selectedBranch.title?.uz}</h1>
            
            <div className="space-y-4 mb-6">
              <div>
                <div className="text-sm font-medium text-white mb-1">Manzil</div>
                <div className="flex items-start space-x-2 text-muted text-sm">
                  <MapPin size={16} className="text-[#198754] mt-0.5 shrink-0" />
                  <span>{selectedBranch.address?.uz || 'Manzil kiritilmagan'}</span>
                </div>
              </div>
              <div>
                <div className="text-sm font-medium text-white mb-1">Ish vaqti</div>
                <div className="flex items-center space-x-2 text-white text-sm mb-4">
                  <div className="w-2 h-2 rounded-full bg-[#198754]" />
                  <span>10:00:00 - 23:00:00</span>
                </div>
              </div>
              
              <div>
                <div className="text-sm font-medium text-white mb-2">Aloqa</div>
                <div className="flex items-center justify-between bg-[#2C2C2E] p-3 rounded-xl text-white text-sm hover:bg-[#3C3C3E] cursor-pointer transition-colors">
                  <span>+998712030020</span>
                  <ChevronRight size={16} className="text-muted" />
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <button 
                onClick={() => window.open(`https://yandex.com/maps/?text=${encodeURIComponent(selectedBranch.address?.uz || '')}`, '_blank')}
                className="w-full bg-[#198754] text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform"
              >
                <MapPin size={18} />
                <span>Yo'nalish</span>
              </button>
              <button 
                onClick={() => alert("Ushbu xususiyat tez kunda ishga tushadi!")}
                className="w-full bg-[#2C2C2E] text-white font-bold py-3 rounded-xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform">
                <ExternalLink size={18} />
                <span>Ulashish</span>
              </button>
              <button 
                onClick={() => {
                  if (selectedMarketId) {
                    const market = markets.find(m => m.id === selectedMarketId);
                    if (market) {
                      navigate(`/markets/${market.slug || market.id}`);
                    }
                  }
                }}
                className="w-full bg-transparent border border-[#2C2C2E] text-[#198754] font-bold py-3 rounded-xl flex items-center justify-center space-x-2 active:scale-[0.98] transition-transform"
              >
                <span>Do'konni ko'rish</span>
              </button>
            </div>

            <div className="pt-4 border-t border-border/50">
              <h2 className="text-white font-bold mb-4">Bu do'kondagi mahsulotlar</h2>
              <div className="text-center text-muted py-8">
                Bu bozorda hali mahsulotlar yo'q.
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
