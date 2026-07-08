import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { TopHeader } from '../components/layout/TopHeader';
import { useCart } from '../context/CartContext';
import { useMarkets } from '../api/markets';
import { useCreateOrder } from '../api/orders';
import { PaymentModal } from '../components/PaymentModal';
import clsx from 'clsx';

export const Cart: React.FC = () => {
  const { items, updateQuantity, clearCart, totalPrice } = useCart();
  const { data: markets = [] } = useMarkets();
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  const navigate = useNavigate();
  const { mutateAsync: createOrder, isPending } = useCreateOrder();

  const handleCheckout = () => {
    if (items.length > 0) {
      setShowPayment(true);
    }
  };

  const handleConfirmPayment = async (method: 'cash' | 'card') => {
    try {
      if (method === 'card') {
        alert("Siz Payme/Click tizimiga yo'naltirilyapsiz...");
      }
      await createOrder({
        items: items.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        })),
        total_price: totalPrice,
        payment_method: method
      });
      alert(method === 'card' ? "To'lov Payme orqali muvaffaqiyatli qabul qilindi!" : "Buyurtmangiz qabul qilindi! Kuryerga naqd pul orqali to'laysiz.");
      clearCart();
      setShowPayment(false);
      navigate('/');
    } catch {
      alert("Xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.");
    }
  };

  // Derive unique market IDs from cart items
  const cartMarketIds = useMemo(() => {
    const ids = new Set(items.map(item => item.product.market_id));
    return Array.from(ids);
  }, [items]);

  const filteredItems = useMemo(() => {
    if (!selectedMarketId) return items;
    return items.filter(item => item.product.market_id === selectedMarketId);
  }, [items, selectedMarketId]);

  const getMarket = (id: string) => markets.find(m => m.id === id);

  return (
    <Layout>
      <TopHeader 
        title="Savat" 
        rightElement={
          <button onClick={clearCart} className="p-2 hover:bg-[#2c2c2e] rounded-full transition-colors">
            <Trash2 size={20} className="text-white" />
          </button>
        } 
      />

      <div className="flex-1 overflow-y-auto pb-[100px]">
        {/* Filter Chips */}
        {cartMarketIds.length > 0 && (
          <div className="flex px-4 py-3 space-x-2 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setSelectedMarketId(null)}
              className={clsx(
                "whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-colors shrink-0",
                selectedMarketId === null 
                  ? "bg-primary-dark text-white" 
                  : "bg-surface text-white hover:bg-[#2c2c2e]"
              )}
            >
              Hammasi
            </button>
            {cartMarketIds.map(marketId => {
              const market = getMarket(marketId);
              if (!market) return null;
              return (
                <button
                  key={marketId}
                  onClick={() => setSelectedMarketId(marketId)}
                  className={clsx(
                    "flex items-center space-x-2 whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors shrink-0",
                    selectedMarketId === marketId 
                      ? "bg-primary-dark text-white" 
                      : "bg-surface text-white hover:bg-[#2c2c2e]"
                  )}
                >
                  <img src={market.img} alt={market.title} className="w-4 h-4 rounded-full bg-white object-cover" />
                  <span>{market.title}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Cart Items */}
        <div className="px-4 space-y-3 pb-4">
          {filteredItems.length === 0 ? (
            <div className="text-center text-muted mt-10">Savat bo'sh</div>
          ) : (
            filteredItems.map(item => {
              const market = getMarket(item.product.market_id);
              return (
                <div key={item.product.id} className="bg-surface rounded-2xl p-3 shadow-sm">
                  {market && (
                    <div className="flex items-center space-x-2 mb-3">
                      <img src={market.img} alt={market.title} className="w-4 h-4 rounded-full bg-white object-cover" />
                      <span className="text-sm font-medium text-white">{market.title}</span>
                    </div>
                  )}
                  <div className="flex space-x-3">
                    <div className="w-[72px] h-[72px] rounded-xl bg-white overflow-hidden shrink-0">
                      <img 
                        src={item.product.main_image} 
                        alt={item.product.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-[14px] leading-snug font-medium text-white line-clamp-2">
                          {item.product.title}
                        </h3>
                        {item.product.brand && (
                          <span className="text-xs text-muted mt-0.5 block">{item.product.brand}</span>
                        )}
                        <div className="flex items-end space-x-2 mt-1">
                          <span className="text-[#2bb673] font-bold text-[15px]">
                            {item.product.price.toLocaleString()} {item.product.currency}
                          </span>
                          {item.product.discount_price && item.product.discount_price !== item.product.price && (
                            <span className="text-xs text-muted line-through mb-[2px]">
                              {item.product.discount_price.toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center mt-3">
                        <div className="flex items-center bg-[#2c2c2e] rounded-full p-0.5">
                          <button 
                            onClick={() => updateQuantity(item.product.id, -1)}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#3c3c3e] text-white transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-white">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.product.id, 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#3c3c3e] text-white transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Floating Summary Bar */}
      {items.length > 0 && (
        <div className="fixed bottom-[70px] left-4 right-4 z-40 bg-[#1c1c1e] rounded-[24px] p-2 pr-2 pl-5 flex items-center justify-between shadow-lg border border-border">
          <div>
            <div className="text-[11px] text-muted">Jami</div>
            <div className="text-lg font-bold text-white leading-tight">
              {totalPrice.toLocaleString()}
            </div>
          </div>
          <button 
            onClick={handleCheckout}
            className="bg-[#198754] text-white font-medium text-[15px] px-6 py-3 rounded-full hover:bg-[#146c43] transition-colors active:scale-95"
          >
            Buyurtma ber...
          </button>
        </div>
      )}

      {showPayment && (
        <PaymentModal
          totalPrice={totalPrice}
          onClose={() => setShowPayment(false)}
          onConfirm={handleConfirmPayment}
          isPending={isPending}
        />
      )}
    </Layout>
  );
};
