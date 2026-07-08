import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, X } from 'lucide-react';

export const ProfileEditPage: React.FC = () => {
  const navigate = useNavigate();
  
  // Isolated inert UI state representing the provided screenshot
  const [firstName, setFirstName] = useState('Mehmon');
  const [lastName, setLastName] = useState('Toshev');
  const [username, setUsername] = useState('+998905992411');
  const [bio, setBio] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Intentionally inert: Backend contract unverified.
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col">
      {/* Header */}
      <div className="flex items-center px-4 py-4 relative bg-[#1C1C1E] border-b border-white/5">
        <button onClick={() => navigate(-1)} className="absolute left-4 p-2 hover:bg-white/10 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg">Profilni tahrirlash</h1>
      </div>

      {/* Form Content */}
      <div className="px-4 mt-6 flex-1">
        <form onSubmit={handleSave} className="space-y-6">
          
          <div className="space-y-2">
            <label className="text-sm text-muted font-medium ml-1">Ism</label>
            <div className="relative">
              <input 
                type="text" 
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full bg-[#1C1C1E] text-white rounded-xl py-3.5 px-4 focus:outline-none focus:ring-1 focus:ring-[#2bb673] transition-all pr-10"
              />
              {firstName && (
                <button type="button" onClick={() => setFirstName('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted hover:text-white">
                  <X size={16} className="bg-white/10 rounded-full p-0.5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted font-medium ml-1">Familiya</label>
            <div className="relative">
              <input 
                type="text" 
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full bg-[#1C1C1E] text-white rounded-xl py-3.5 px-4 focus:outline-none focus:ring-1 focus:ring-[#2bb673] transition-all pr-10"
              />
              {lastName && (
                <button type="button" onClick={() => setLastName('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted hover:text-white">
                  <X size={16} className="bg-white/10 rounded-full p-0.5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted font-medium ml-1">Foydalanuvchi nomi</label>
            <div className="relative flex items-center bg-[#1C1C1E] rounded-xl overflow-hidden focus-within:ring-1 focus-within:ring-[#2bb673]">
              <span className="pl-4 text-muted">@</span>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-transparent text-white py-3.5 px-2 focus:outline-none"
              />
              {username && (
                <button type="button" onClick={() => setUsername('')} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted hover:text-white">
                  <X size={16} className="bg-white/10 rounded-full p-0.5" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-muted font-medium ml-1">Tavsif</label>
            <textarea 
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="O'zingiz haqingizda bir necha so'z"
              maxLength={160}
              className="w-full bg-[#1C1C1E] text-white rounded-xl py-3.5 px-4 h-32 resize-none focus:outline-none focus:ring-1 focus:ring-[#2bb673] transition-all"
            />
            <p className="text-xs text-muted ml-1">160 belgigacha.</p>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full bg-[#2bb673] text-white font-bold py-3.5 rounded-xl transition-opacity hover:opacity-90"
            >
              Saqlash
            </button>
          </div>

          <div className="pt-2 flex justify-center">
            <button type="button" className="text-muted text-sm hover:text-white transition-colors">
              Akkauntimni o'chirish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
