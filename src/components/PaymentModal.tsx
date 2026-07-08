import React, { useState } from 'react';
import { X, CreditCard, Banknote, Loader2 } from 'lucide-react';

interface PaymentModalProps {
  totalPrice: number;
  onClose: () => void;
  onConfirm: (method: 'cash' | 'card') => void;
  isPending: boolean;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ 
  totalPrice, 
  onClose, 
  onConfirm,
  isPending
}) => {
  const [method, setMethod] = useState<'cash' | 'card'>('card');

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center backdrop-blur-sm">
      <div className="w-full sm:max-w-md bg-[#1C1C1E] rounded-t-3xl sm:rounded-3xl p-6 transform transition-all shadow-2xl">
        <div className="w-12 h-1 bg-[#2C2C2E] rounded-full mx-auto mb-6" />
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-lg font-bold">To'lov turi</h2>
          <button 
            onClick={onClose}
            disabled={isPending}
            className="p-2 bg-[#2C2C2E] rounded-full text-white active:scale-95 transition-transform"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mb-6 bg-[#2C2C2E] rounded-2xl p-4 flex justify-between items-center">
          <span className="text-muted">Jami to'lov:</span>
          <span className="text-xl font-bold text-white">{totalPrice.toLocaleString()} UZS</span>
        </div>

        <div className="space-y-3 mb-8">
          <button
            onClick={() => setMethod('card')}
            disabled={isPending}
            className={`w-full flex items-center p-4 rounded-xl border-2 transition-all ${
              method === 'card' ? 'border-[#198754] bg-[#198754]/10' : 'border-transparent bg-[#2C2C2E]'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
              method === 'card' ? 'bg-[#198754] text-white' : 'bg-[#3C3C3E] text-muted'
            }`}>
              <CreditCard size={20} />
            </div>
            <div className="text-left flex-1">
              <div className="text-white font-medium">Plastik karta</div>
              <div className="text-muted text-sm mt-0.5">Payme, Click, Uzcard, Humo</div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              method === 'card' ? 'border-[#198754]' : 'border-muted'
            }`}>
              {method === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-[#198754]" />}
            </div>
          </button>

          <button
            onClick={() => setMethod('cash')}
            disabled={isPending}
            className={`w-full flex items-center p-4 rounded-xl border-2 transition-all ${
              method === 'cash' ? 'border-[#198754] bg-[#198754]/10' : 'border-transparent bg-[#2C2C2E]'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${
              method === 'cash' ? 'bg-[#198754] text-white' : 'bg-[#3C3C3E] text-muted'
            }`}>
              <Banknote size={20} />
            </div>
            <div className="text-left flex-1">
              <div className="text-white font-medium">Naqd pul</div>
              <div className="text-muted text-sm mt-0.5">Kuryerga yetkazilganda</div>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              method === 'cash' ? 'border-[#198754]' : 'border-muted'
            }`}>
              {method === 'cash' && <div className="w-2.5 h-2.5 rounded-full bg-[#198754]" />}
            </div>
          </button>
        </div>

        <button 
          onClick={() => onConfirm(method)}
          disabled={isPending}
          className="w-full bg-[#198754] text-white font-bold py-4 rounded-xl active:scale-95 transition-transform flex justify-center items-center"
        >
          {isPending ? (
            <Loader2 className="animate-spin text-white" size={24} />
          ) : (
            `To'lash`
          )}
        </button>
      </div>
    </div>
  );
};
