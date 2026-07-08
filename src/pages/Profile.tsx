import React from 'react';
import { 
  Bell, 
  Globe, 
  MapPin, 
  CreditCard, 
  Heart, 
  Users, 
  ChevronRight,
  Star
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { TopHeader } from '../components/layout/TopHeader';
import { LanguageModal } from '../components/LanguageModal';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import clsx from 'clsx';

const menuItems = [
  { id: 'bildirishnomalar', label: 'Bildirishnomalar', icon: Bell, color: 'bg-red-500' },
  { id: 'til', label: 'Til', icon: Globe, color: 'bg-blue-500', rightText: "O'zbek" },
  { id: 'manzillar', label: 'Manzillar', icon: MapPin, color: 'bg-green-500' },
  { id: 'obuna', label: 'Obuna', icon: CreditCard, color: 'bg-indigo-500' },
  { id: 'sevimlilar', label: 'Sevimlilar', icon: Heart, color: 'bg-pink-500' },
  { id: 'oila', label: 'Oila', icon: Users, color: 'bg-orange-500' },
];

export const Profile: React.FC = () => {
  const [showLangModal, setShowLangModal] = React.useState(false);
  const { language } = useLanguage();
  const navigate = useNavigate();

  const handleMenuClick = (id: string) => {
    if (id === 'til') setShowLangModal(true);
    if (id === 'bildirishnomalar') navigate('/notifications');
    if (id === 'manzillar') navigate('/profile/addresses');
    if (id === 'obuna') navigate('/profile/premium');
    if (id === 'sevimlilar') navigate('/favorites');
    if (id === 'oila') navigate('/profile/family');
  };
  return (
    <Layout>
      <TopHeader title="Profil" />
      
      <div className="px-4 pb-6 space-y-3 pt-2">
        
        {/* User Card */}
        <div 
          onClick={() => navigate('/profile/edit')}
          className="bg-surface rounded-2xl p-4 flex items-center justify-between cursor-pointer active:bg-[#252528] transition-colors shadow-sm"
        >
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-[#146c43] flex items-center justify-center text-white text-lg font-bold">
              M
            </div>
            <div>
              <div className="text-white font-bold text-[16px]">Mehmon</div>
              <div className="text-muted text-[13px] mt-0.5">998905992411</div>
            </div>
          </div>
          <ChevronRight size={20} className="text-muted" />
        </div>

        {/* Premium Card */}
        <div 
          onClick={() => navigate('/profile/premium')}
          className="bg-[#122A1E] rounded-2xl p-4 flex items-center justify-between cursor-pointer active:bg-[#0f241a] transition-colors shadow-sm"
        >
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#198754]/20 flex items-center justify-center">
              <div className="w-7 h-7 rounded-full bg-[#198754] flex items-center justify-center">
                <Star size={16} className="text-white fill-white" />
              </div>
            </div>
            <div>
              <div className="text-white font-bold text-[15px]">Premium bilan 10X tejang</div>
              <div className="text-[#8BA396] text-[13px] mt-0.5">To'liq narx tarixi</div>
            </div>
          </div>
          <ChevronRight size={20} className="text-[#8BA396]" />
        </div>

        {/* Menu List */}
        <div className="bg-surface rounded-2xl overflow-hidden shadow-sm">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={clsx(
                  "flex items-center p-3 cursor-pointer hover:bg-[#252528] active:bg-[#2c2c2e] transition-colors",
                  index !== menuItems.length - 1 && "border-b border-border/50"
                )}
              >
                <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center text-white mr-3 shrink-0", item.color)}>
                  <Icon size={16} />
                </div>
                
                <div className="flex-1 text-[15px] font-medium text-white">
                  {item.label}
                </div>

                <div className="flex items-center space-x-1">
                  {item.id === 'til' ? (
                    <span className="text-muted text-[14px]">
                      {language === 'uz' ? "O'zbek" : language === 'ru' ? 'Русский' : 'English'}
                    </span>
                  ) : item.rightText && (
                    <span className="text-muted text-[14px]">{item.rightText}</span>
                  )}
                  <ChevronRight size={18} className="text-muted" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Logout Button */}
        <div 
          onClick={() => {
            if (window.confirm("Rostdan ham hisobdan chiqmoqchimisiz?")) {
              navigate('/');
            }
          }}
          className="bg-surface rounded-2xl p-4 flex items-center justify-center cursor-pointer active:bg-[#252528] transition-colors mt-6 shadow-sm"
        >
          <span className="text-white font-bold text-[15px]">Chiqish</span>
        </div>

        {/* Version */}
        <div className="text-center text-muted text-[12px] mt-4 mb-2">
          Versiya: 1.4.11 (145)
        </div>
      </div>

      {showLangModal && <LanguageModal onClose={() => setShowLangModal(false)} />}
    </Layout>
  );
};
