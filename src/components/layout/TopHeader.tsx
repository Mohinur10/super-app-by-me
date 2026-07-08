import React, { type ReactNode } from 'react';

interface TopHeaderProps {
  title: string;
  rightElement?: ReactNode;
  showBack?: boolean;
}

export const TopHeader: React.FC<TopHeaderProps> = ({ title, rightElement, showBack }) => {
  return (
    <div className="sticky top-0 z-50 bg-background flex items-center justify-between px-4 h-[56px]">
      <div className="flex-1 flex items-center">
        {showBack && (
          <button className="mr-4 p-1">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        )}
      </div>
      <h1 className="text-xl font-bold text-white tracking-wide absolute left-1/2 transform -translate-x-1/2">
        {title}
      </h1>
      <div className="flex-1 flex justify-end items-center text-sm text-muted">
        {rightElement}
      </div>
    </div>
  );
};
