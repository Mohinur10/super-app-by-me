import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Check } from 'lucide-react';
import clsx from 'clsx';

export const PremiumPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'monthly' | 'yearly'>('yearly');
  const [currentCard, setCurrentCard] = useState(0);

  const cards = [
    { title: "Bozorlar bo'yicha cheksiz qidiruv", subtitle: "Har qanday mahsulotni cheklovlarsiz solishtiring." },
    { title: "Narx pasayishi haqida bildirishnoma", subtitle: "Sevimlilaringiz arzonlashganda birinchi bo'lib xabardor bo'ling." },
    { title: "AI yordamchi", subtitle: "Aqlli sun'iy intellekt orqali eng yaxshi xaridlarni toping." },
    { title: "Eksklyuziv chegirmalar", faqs: "Faqat premium obunachilar uchun maxsus keshbek va aksiyalar." }
  ];

  // Auto-slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentCard((prev) => (prev + 1) % cards.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [cards.length]);

  return (
    <div className="min-h-screen bg-[#111111] text-white flex flex-col relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-[#198754]/20 to-transparent pointer-events-none" />
      
      {/* Top Header */}
      <div className="p-4 flex items-center justify-between relative z-10">
        <div className="bg-[#198754]/20 text-[#2bb673] px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1">
          <div className="w-1.5 h-1.5 rounded-full bg-[#2bb673] animate-pulse" />
          <span>PRO</span>
        </div>
        <button 
          onClick={() => navigate(-1)}
          className="w-8 h-8 flex items-center justify-center bg-[#2C2C2E] rounded-full active:scale-95 transition-transform"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-32">
        <div className="text-center mt-4 mb-8">
          <h1 className="text-[28px] font-bold leading-tight mb-2">
            Barcha imkoniyatlar<br />
            <span className="text-[#2bb673]">Savat Premium bilan</span>
          </h1>
          <p className="text-muted text-sm px-4">
            O'zbekistondagi barcha bozorlarda cheksiz qidiruv, narx tarixi va AI yordamchi.
          </p>
        </div>

        {/* Carousel */}
        <div className="relative mb-8 -mx-4 overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out px-4"
            style={{ transform: `translateX(calc(-${currentCard * 85}% - ${currentCard * 1}rem))` }}
          >
            {cards.map((card, idx) => (
              <div 
                key={idx} 
                className={clsx(
                  "w-[85%] shrink-0 bg-gradient-to-br from-[#1c2e24] to-[#161618] rounded-2xl p-5 border border-[#198754]/30",
                  idx !== cards.length - 1 && "mr-4"
                )}
              >
                <div className="w-10 h-10 rounded-full bg-[#198754]/20 flex items-center justify-center mb-4 text-[#2bb673]">
                  <SearchIcon />
                </div>
                <h3 className="font-bold text-white mb-2">{card.title}</h3>
                <p className="text-muted text-sm">{card.subtitle || card.faqs}</p>
              </div>
            ))}
          </div>
          {/* Dots */}
          <div className="flex justify-center space-x-1 mt-4">
            {cards.map((_, idx) => (
              <div 
                key={idx} 
                className={clsx(
                  "h-1.5 rounded-full transition-all",
                  currentCard === idx ? "w-4 bg-[#2bb673]" : "w-1.5 bg-[#2C2C2E]"
                )}
              />
            ))}
          </div>
        </div>

        {/* Pricing Options */}
        <div className="space-y-3">
          <div className="text-[11px] text-muted font-bold tracking-wider uppercase mb-2">TARIFNI TANLANG</div>
          
          <button 
            onClick={() => setSelectedPlan('weekly')}
            className={clsx(
              "w-full flex items-center justify-between p-4 rounded-2xl border transition-all active:scale-[0.98]",
              selectedPlan === 'weekly' ? "border-[#2bb673] bg-[#2bb673]/10" : "border-[#2C2C2E] bg-surface"
            )}
          >
            <div className="flex items-center space-x-3">
              <div className={clsx(
                "w-5 h-5 rounded-full flex items-center justify-center border",
                selectedPlan === 'weekly' ? "border-[#2bb673] bg-[#2bb673]" : "border-muted"
              )}>
                {selectedPlan === 'weekly' && <Check size={12} className="text-white" />}
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white">Weekly</span>
                <span className="text-[10px] font-bold bg-[#198754]/20 text-[#2bb673] px-1.5 py-0.5 rounded">50% TEJANG</span>
              </div>
            </div>
            <div className="font-bold text-white">29 000 UZS</div>
          </button>

          <button 
            onClick={() => setSelectedPlan('monthly')}
            className={clsx(
              "w-full flex items-center justify-between p-4 rounded-2xl border transition-all active:scale-[0.98]",
              selectedPlan === 'monthly' ? "border-[#2bb673] bg-[#2bb673]/10" : "border-[#2C2C2E] bg-surface"
            )}
          >
            <div className="flex items-center space-x-3">
              <div className={clsx(
                "w-5 h-5 rounded-full flex items-center justify-center border",
                selectedPlan === 'monthly' ? "border-[#2bb673] bg-[#2bb673]" : "border-muted"
              )}>
                {selectedPlan === 'monthly' && <Check size={12} className="text-white" />}
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white">Monthly</span>
                <span className="text-[10px] font-bold bg-[#198754]/20 text-[#2bb673] px-1.5 py-0.5 rounded">50% TEJANG</span>
              </div>
            </div>
            <div className="font-bold text-white">99 000 UZS</div>
          </button>

          <button 
            onClick={() => setSelectedPlan('yearly')}
            className={clsx(
              "w-full flex items-center justify-between p-4 rounded-2xl border transition-all active:scale-[0.98]",
              selectedPlan === 'yearly' ? "border-[#2bb673] bg-[#2bb673]/10" : "border-[#2C2C2E] bg-surface"
            )}
          >
            <div className="flex items-center space-x-3">
              <div className={clsx(
                "w-5 h-5 rounded-full flex items-center justify-center border",
                selectedPlan === 'yearly' ? "border-[#2bb673] bg-[#2bb673]" : "border-muted"
              )}>
                {selectedPlan === 'yearly' && <Check size={12} className="text-white" />}
              </div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-white">Yearly</span>
                <span className="text-[10px] font-bold bg-[#198754] text-white px-1.5 py-0.5 rounded">FOYDALI</span>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold text-white">599 000 UZS</div>
              <div className="text-[11px] text-muted">≈ 49 917 UZS / mo</div>
            </div>
          </button>
        </div>
      </div>

      {/* Bottom Fixed Area */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-background z-20">
        <button 
          onClick={() => {
            alert('Premium obuna muvaffaqiyatli rasmiylashtirildi!');
            navigate(-1);
          }}
          className="w-full bg-[#198754] text-white font-bold text-[16px] py-4 rounded-xl active:scale-95 transition-transform"
        >
          Davom etish
        </button>
        <div className="flex justify-center space-x-4 mt-4 text-[11px] text-muted font-medium">
          <button className="hover:text-white transition-colors text-[#2bb673]">Xaridlarni tiklash</button>
          <span>·</span>
          <button className="hover:text-white transition-colors">Shartlar</button>
          <span>·</span>
          <button className="hover:text-white transition-colors">Maxfiylik</button>
        </div>
      </div>
    </div>
  );
};

// Dummy Search Icon specifically for Carousel card
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.3-4.3" />
  </svg>
);
