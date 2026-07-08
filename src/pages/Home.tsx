import React, { useState, useEffect } from 'react';
import { Search, QrCode, Heart, Bell } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { useProducts } from '../api/products';
import { useMarkets } from '../api/markets';
import { useStories } from '../api/stories';
import { ProductCard } from '../components/ProductCard';
import { StoriesModal } from '../components/StoriesModal';
import { QRScannerModal } from '../components/QRScannerModal';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: markets = [] } = useMarkets();
  const { data: stories = [] } = useStories();
  
  const [search, setSearch] = useState('');
  const [showQRScanner, setShowQRScanner] = useState(false);
  const [placeholderText, setPlaceholderText] = useState('');
  const [activeStoryIndex, setActiveStoryIndex] = useState<number | null>(null);
  const [seenStories, setSeenStories] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem('savat_seen_stories');
    if (saved) {
      try {
        setSeenStories(new Set(JSON.parse(saved)));
      } catch (e) {
        console.error('Failed to parse seen stories', e);
      }
    }
  }, []);

  const handleStoryClick = (index: number, id: string) => {
    setActiveStoryIndex(index);
    const newSeen = new Set(seenStories);
    newSeen.add(id);
    setSeenStories(newSeen);
    localStorage.setItem('savat_seen_stories', JSON.stringify(Array.from(newSeen)));
  };
  
  // Typewriter effect for search placeholder
  useEffect(() => {
    const items = ['Oziq-ovqat mahsulotlari...', 'Tuxum...', 'Olma...', "Go'sht...", 'Sut...', 'Non...'];
    let currentIndex = 0;
    let currentText = '';
    let isDeleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const type = () => {
      const fullText = items[currentIndex];
      
      if (isDeleting) {
        currentText = fullText.substring(0, currentText.length - 1);
      } else {
        currentText = fullText.substring(0, currentText.length + 1);
      }
      
      setPlaceholderText(currentText);

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && currentText === fullText) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        currentIndex = (currentIndex + 1) % items.length;
        typeSpeed = 500; // Pause before new word
      }

      timeoutId = setTimeout(type, typeSpeed);
    };

    timeoutId = setTimeout(type, 1000);
    return () => clearTimeout(timeoutId);
  }, []);

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <div className="bg-background pt-4 pb-20">
        
        {/* Top search bar, QR button, Favorite button */}
        <div className="flex items-center px-4 space-x-3 mb-6 relative z-10">
          <button 
            onClick={() => navigate('/notifications')}
            className="p-2.5 bg-[#2C2C2E] rounded-xl text-white hover:bg-[#3C3C3E] transition-colors relative"
          >
            <Bell size={20} />
          </button>


          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
              <Search size={18} className="text-muted" />
            </div>
            <input
              type="text"
              placeholder={placeholderText || "Qidirish"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#2C2C2E] text-white rounded-xl py-2.5 pl-10 pr-4 text-[15px] focus:outline-none placeholder-muted"
            />
          </div>
          <button 
            onClick={() => setShowQRScanner(true)}
            className="p-2.5 bg-[#2C2C2E] rounded-xl text-white hover:bg-[#3C3C3E] transition-colors"
          >
            <QrCode size={20} />
          </button>
          <button 
            onClick={() => navigate('/favorites')}
            className="p-2.5 bg-[#2C2C2E] rounded-xl text-white hover:bg-[#3C3C3E] transition-colors relative"
          >
            <Heart size={20} />
          </button>
        </div>


        {/* Stories */}
        <div className="px-4 mb-6">
          <div className="flex space-x-4 overflow-x-auto no-scrollbar pb-2">
            {stories.map((story, index) => (
              <div 
                key={story.id}
                onClick={() => handleStoryClick(index, story.id)}
                className="flex flex-col items-center space-y-1 cursor-pointer shrink-0 active:scale-95 transition-transform"
              >
                <div className={`w-[60px] h-[60px] rounded-full p-[2px] ${seenStories.has(story.id) ? 'bg-[#3C3C3E]' : 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]'}`}>
                  <div className="w-full h-full rounded-full border-2 border-background overflow-hidden bg-surface flex items-center justify-center">
                    {story.image_url ? (
                      <img src={story.image_url} alt={story.title} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-[10px] text-muted">No IMG</span>
                    )}
                  </div>
                </div>
                <span className="text-[11px] text-white font-medium max-w-[60px] truncate text-center">{story.title}</span>
              </div>
            ))}
          </div>
        </div>



        {/* Markets / Yaqin Bozorlar */}
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs text-muted mb-0.5 uppercase tracking-wider font-semibold">YAQIN</p>
              <h2 className="text-xl font-bold text-white leading-none">Bozorlar</h2>
            </div>
            <button onClick={() => navigate('/markets')} className="text-[#2bb673] text-sm font-medium hover:opacity-80 transition-opacity">
              Barchasi &gt;
            </button>
          </div>
          
          <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2">
            {markets.map(market => (
              <button 
                key={market.id}
                onClick={() => navigate(`/markets/${market.slug || market.id}`)}
                className="flex items-center space-x-2 bg-[#2C2C2E] px-4 py-2 rounded-xl shrink-0 hover:bg-[#3C3C3E] transition-colors"
              >
                {market.img ? (
                  <img src={market.img} alt={market.title} className="w-5 h-5 rounded-full object-cover" />
                ) : (
                  <div className="w-5 h-5 rounded-full bg-[#E50029]" />
                )}
                <span className="text-sm font-medium text-white">{market.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Sections */}
        <div className="px-4">
          <h2 className="text-white text-lg font-bold mb-4">Siz uchun tavsiya etamiz</h2>
          {productsLoading ? (
            <div className="text-center text-muted py-10">Yuklanmoqda...</div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {activeStoryIndex !== null && (
        <StoriesModal 
          stories={stories}
          initialIndex={activeStoryIndex}
          onClose={() => setActiveStoryIndex(null)}
        />
      )}

      {showQRScanner && (
        <QRScannerModal onClose={() => setShowQRScanner(false)} />
      )}
    </Layout>
  );
};
