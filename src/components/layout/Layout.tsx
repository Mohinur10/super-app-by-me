import React, { type ReactNode } from 'react';
import { BottomNav } from './BottomNav';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col pb-[60px]">
      <main className="flex-1 flex flex-col w-full max-w-[1200px] mx-auto relative">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};
