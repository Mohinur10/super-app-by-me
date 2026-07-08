import React, { useState } from 'react';
import { X, ChevronRight, Loader2 } from 'lucide-react';
import { useAuth } from '../api/auth';

interface AuthModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose, onSuccess }) => {
  const [step, setStep] = useState<'phone' | 'code'>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  
  const { mutate: authenticate, isPending } = useAuth();

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 9) {
      setStep('code');
      setError('');
    }
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length >= 4) {
      setError('');
      authenticate({ phone, code }, {
        onSuccess: () => {
          onSuccess();
        },
        onError: () => {
          setError('Xatolik yuz berdi yoki kod noto\'g\'ri.');
        }
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center">
      <div className="bg-[#1C1C1E] w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 relative animate-in slide-in-from-bottom duration-300">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-[#2C2C2E] rounded-full text-muted hover:text-white transition-colors"
        >
          <X size={20} />
        </button>

        {step === 'phone' ? (
          <div>
            <h2 className="text-xl font-bold text-white mb-2 mt-4">Tizimga kirish</h2>
            <p className="text-muted text-sm mb-6">
              Davom etish uchun telefon raqamingizni kiriting
            </p>

            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white font-medium">
                  +998
                </span>
                <input
                  type="tel"
                  autoFocus
                  placeholder="00 000 00 00"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                  className="w-full bg-[#2C2C2E] text-white rounded-xl py-3.5 pl-16 pr-4 font-medium focus:outline-none focus:ring-1 focus:ring-[#198754]"
                />
              </div>

              <button 
                type="submit"
                disabled={phone.length < 9}
                className="w-full bg-[#198754] disabled:opacity-50 text-white font-bold py-3.5 rounded-xl flex items-center justify-center space-x-2 transition-opacity"
              >
                <span>Kodni olish</span>
                <ChevronRight size={18} />
              </button>
            </form>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold text-white mb-2 mt-4">Kodni tasdiqlash</h2>
            <p className="text-muted text-sm mb-6">
              +998 {phone} raqamiga yuborilgan kodni kiriting
            </p>

            <form onSubmit={handleCodeSubmit} className="space-y-4">
              <input
                type="text"
                autoFocus
                placeholder="00000"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 5))}
                className="w-full bg-[#2C2C2E] text-white text-center tracking-[0.5em] rounded-xl py-3.5 px-4 font-bold focus:outline-none focus:ring-1 focus:ring-[#198754]"
              />

              {error && <p className="text-red-500 text-sm text-center">{error}</p>}

              <button 
                type="submit"
                disabled={code.length < 4 || isPending}
                className="w-full bg-[#198754] disabled:opacity-50 text-white font-bold py-3.5 rounded-xl transition-opacity flex items-center justify-center space-x-2"
              >
                {isPending ? <Loader2 size={20} className="animate-spin" /> : <span>Tasdiqlash</span>}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
