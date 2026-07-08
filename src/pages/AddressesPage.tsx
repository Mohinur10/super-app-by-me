import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Navigation, Plus, X } from 'lucide-react';
import { Layout } from '../components/layout/Layout';

export const AddressesPage: React.FC = () => {
  const navigate = useNavigate();
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <Layout>
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background border-b border-border/50">
        <button 
          onClick={() => showAddForm ? setShowAddForm(false) : navigate(-1)}
          className="p-2 -ml-2 text-white hover:bg-[#2c2c2e] rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-white font-bold text-[16px]">
          {showAddForm ? "Yangi manzil" : "Yetkazib berish manzillari"}
        </h1>
        {showAddForm ? (
          <div className="w-10"></div>
        ) : (
          <button 
            onClick={() => setShowAddForm(true)}
            className="p-2 -mr-2 text-white hover:bg-[#2c2c2e] rounded-full transition-colors"
          >
            <Plus size={24} />
          </button>
        )}
      </div>

      <div className="pt-16 pb-[140px] px-4 h-full flex flex-col justify-between">
        {showAddForm ? (
          <div className="space-y-4">
            <div className="bg-[#2C2C2E] rounded-xl p-3 flex justify-between items-center text-white text-sm">
              Home
              <button className="text-muted"><X size={16} /></button>
            </div>
            
            <div>
              <label className="text-xs text-muted mb-1 block">Ko'cha</label>
              <input 
                type="text" 
                placeholder="Amir Temur shoh ko'chasi"
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div className="flex space-x-3">
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Uy</label>
                <input 
                  type="text" 
                  placeholder="14A"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Xonadon</label>
                <input 
                  type="text" 
                  placeholder="32"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Qavat</label>
                <input 
                  type="text" 
                  placeholder="4"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Pod'ezd</label>
                <input 
                  type="text" 
                  placeholder="2"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Shahar</label>
              <input 
                type="text" 
                placeholder="Toshkent"
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Viloyat</label>
              <input 
                type="text" 
                placeholder="Toshkent viloyati"
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Mamlakat</label>
              <div className="bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 flex justify-between items-center text-white text-sm">
                Uzbekistan
                <button className="text-muted"><X size={16} /></button>
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Kuryerga ko'rsatma</label>
              <input 
                type="text" 
                placeholder="Eshik kodi, mo'ljal va h.k."
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center -mt-20">
            <div className="w-16 h-16 bg-[#198754]/10 rounded-full flex items-center justify-center mb-4">
              <Navigation size={28} className="text-[#198754]" />
            </div>
            <h2 className="text-white text-lg font-bold mb-2">Hali yetkazib berish manzillari yo'q</h2>
            <p className="text-muted text-sm text-center mb-6">
              Buyurtmani tezlashtirish uchun manzil qo'shing.
            </p>
          </div>
        )}

        <div className="fixed bottom-[80px] left-0 right-0 p-4 bg-background">
          <button 
            onClick={() => showAddForm ? setShowAddForm(false) : setShowAddForm(true)}
            className="w-full bg-[#198754] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform"
          >
            {showAddForm ? "Manzilni qo'shish" : "Manzil qo'shish"}
          </button>
        </div>
      </div>
    </Layout>
  );
};
