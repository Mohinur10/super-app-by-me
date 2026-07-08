import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, Mail } from 'lucide-react';
import { Layout } from '../components/layout/Layout';

export const FamilyPage: React.FC = () => {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <Layout>
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center p-4 bg-background border-b border-border/50">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 text-white hover:bg-[#2c2c2e] rounded-full transition-colors mr-4"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-white font-bold text-[16px] flex-1 text-center pr-8">
          Oila
        </h1>
      </div>

      <div className="pt-20 px-4 h-full flex flex-col items-center justify-center -mt-10">
        <div className="w-20 h-20 bg-[#198754]/10 rounded-full flex items-center justify-center mb-6">
          <Users size={32} className="text-[#198754]" />
        </div>
        
        <h2 className="text-white text-xl font-bold mb-3">Birga xarid qiling</h2>
        <p className="text-[#8BA396] text-sm text-center px-4 mb-8 leading-relaxed">
          Xarid ro'yxatlarini ulashish, umumiy xarajatlarni kuzatish va AI yordamida ovqat rejalashtirish uchun oila yarating.
        </p>

        <div className="w-full space-y-3 px-4">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="w-full bg-[#198754] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform flex items-center justify-center"
          >
            <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center mr-2">
              <span className="text-white text-lg leading-none mt-[-2px]">+</span>
            </div>
            Oila yaratish
          </button>
          
          <button 
            onClick={() => alert("Ushbu xususiyat tez kunda ishga tushadi!")}
            className="w-full bg-[#2C2C2E] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform flex items-center justify-center">
            <Mail size={18} className="mr-2" />
            Kod bilan qo'shilish
          </button>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center backdrop-blur-sm sm:items-center">
          <div className="w-full sm:max-w-md bg-[#1C1C1E] rounded-t-3xl sm:rounded-3xl p-6 transform transition-all shadow-2xl">
            <div className="w-12 h-1 bg-[#2C2C2E] rounded-full mx-auto mb-6" />
            
            <h2 className="text-white text-lg font-bold mb-6">Oila yaratish</h2>

            <div className="space-y-4 mb-8">
              <div>
                <label className="text-xs text-muted mb-1 block">Oila nomi</label>
                <input 
                  type="text" 
                  placeholder="Masalan, Karimovlar oilasi"
                  className="w-full bg-transparent border border-[#198754] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>

              <div>
                <label className="text-xs text-muted mb-1 block">Oylik byudjet</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <span className="text-muted text-sm">$</span>
                  </div>
                  <input 
                    type="text" 
                    placeholder="Ixtiyoriy, so'mda"
                    className="w-full bg-[#2C2C2E] border border-transparent rounded-xl p-3 pl-8 text-white text-sm focus:outline-none focus:border-[#198754]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted mb-1 block">Parhez cheklovlari</label>
                <input 
                  type="text" 
                  placeholder="Vegetarian, halol, glutensiz..."
                  className="w-full bg-[#2C2C2E] border border-transparent rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
                <p className="text-[#8BA396] text-[11px] mt-1.5 ml-1">Vergul bilan ajratilgan.</p>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => {
                  alert("Oila muvaffaqiyatli yaratildi!");
                  setShowCreateModal(false);
                }}
                className="w-full bg-[#198754] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform"
              >
                Yaratish
              </button>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="w-full bg-[#2C2C2E] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform"
              >
                Bekor qilish
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
