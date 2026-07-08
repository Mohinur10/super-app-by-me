import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Store, ShoppingBag, Map, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const navItems = [
  { path: '/', label: 'Asosiy', icon: Home },
  { path: '/markets', label: 'Bozorlar', icon: Store },
  { path: '/cart', label: 'Savat', icon: ShoppingBag, badge: true },
  { path: '/map', label: 'Xarita', icon: Map },
  { path: '/profile', label: 'Profil', icon: User },
];

export const BottomNav: React.FC = () => {
  const { totalItems } = useCart();

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[60px] bg-background border-t border-border flex justify-between items-center px-2 z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              twMerge(
                'relative flex flex-col items-center justify-center w-full h-full text-xs transition-colors',
                isActive ? 'text-primary-dark font-medium' : 'text-muted hover:text-gray-300'
              )
            }
          >
            {({ isActive }) => (
              <div
                className={clsx(
                  'flex flex-col items-center justify-center w-full py-1 rounded-2xl transition-all',
                  isActive ? 'bg-[#0b2b1a]' : ''
                )}
              >
                <div className="relative mb-0.5">
                  <Icon
                    size={24}
                    strokeWidth={isActive ? 2.5 : 2}
                    className={isActive ? 'text-[#2bb673]' : ''}
                  />
                  {item.badge && totalItems > 0 && (
                    <div className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 min-w-[16px] h-[16px] rounded-full flex items-center justify-center">
                      {totalItems}
                    </div>
                  )}
                </div>
                <span className={clsx(isActive ? 'text-[#2bb673]' : '')}>{item.label}</span>
              </div>
            )}
          </NavLink>
        );
      })}
    </div>
  );
};
