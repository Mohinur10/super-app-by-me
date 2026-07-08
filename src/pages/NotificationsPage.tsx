import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Bell } from 'lucide-react';
import { useNotifications } from '../api/notifications';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: notifications = [], isLoading, isError } = useNotifications();

  return (
    <div className="min-h-screen bg-background text-white flex flex-col pb-20">
      <div className="flex items-center px-4 py-4 relative bg-[#1C1C1E] border-b border-white/5">
        <button onClick={() => navigate(-1)} className="absolute left-4 p-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg">Bildirishnomalar</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {isLoading ? (
          <p className="text-muted">Yuklanmoqda...</p>
        ) : isError || notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-20 h-20 bg-[#2C2C2E] rounded-full flex items-center justify-center">
              <Bell size={40} className="text-muted" />
            </div>
            <h2 className="text-xl font-bold">Bildirishnomalar yo'q</h2>
            <p className="text-sm text-muted max-w-[250px]">
              Hozircha sizda hech qanday bildirishnoma yo'q.
            </p>
          </div>
        ) : (
          <div className="w-full space-y-3">
             {notifications.map((notif: any, i: number) => (
                <div key={i} className="bg-[#1C1C1E] p-4 rounded-xl">
                  {/* Safely rendering fallback mapped keys if they exist */}
                  <h3 className="font-bold">{notif.title || 'Bildirishnoma'}</h3>
                  <p className="text-sm text-muted mt-1">{notif.body || notif.message || ''}</p>
                </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};
