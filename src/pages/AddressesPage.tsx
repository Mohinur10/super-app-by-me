import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Navigation, Plus, Edit2, Trash2 } from 'lucide-react';
import { Layout } from '../components/layout/Layout';

interface Address {
  id: string;
  street: string;
  house: string;
  apartment: string;
  floor: string;
  entrance: string;
  city: string;
  region: string;
  country: string;
  instructions: string;
}

export const AddressesPage: React.FC = () => {
  const navigate = useNavigate();
  const [showAddForm, setShowAddForm] = useState(false);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Omit<Address, 'id'>>({
    street: '',
    house: '',
    apartment: '',
    floor: '',
    entrance: '',
    city: 'Toshkent',
    region: 'Toshkent viloyati',
    country: 'Uzbekiston',
    instructions: '',
  });

  useEffect(() => {
    const saved = localStorage.getItem('savat_addresses');
    if (saved) {
      try {
        setAddresses(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse addresses', e);
      }
    }
  }, []);

  const saveAddresses = (newAddresses: Address[]) => {
    setAddresses(newAddresses);
    localStorage.setItem('savat_addresses', JSON.stringify(newAddresses));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      street: '', house: '', apartment: '', floor: '', entrance: '', city: 'Toshkent', region: 'Toshkent viloyati', country: 'Uzbekiston', instructions: '',
    });
    setEditingId(null);
  };

  const handleSave = () => {
    if (!formData.street.trim() || !formData.house.trim()) {
      alert("Ko'cha va uy raqamini kiritish majburiy!");
      return;
    }

    if (editingId) {
      const updated = addresses.map(addr => addr.id === editingId ? { ...formData, id: editingId } : addr);
      saveAddresses(updated);
    } else {
      const newAddress = { ...formData, id: Date.now().toString() };
      saveAddresses([...addresses, newAddress]);
    }
    
    setShowAddForm(false);
    resetForm();
  };

  const handleEdit = (addr: Address) => {
    setFormData({
      street: addr.street,
      house: addr.house,
      apartment: addr.apartment,
      floor: addr.floor,
      entrance: addr.entrance,
      city: addr.city,
      region: addr.region,
      country: addr.country,
      instructions: addr.instructions,
    });
    setEditingId(addr.id);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Rostdan ham ushbu manzilni o'chirmoqchimisiz?")) {
      const updated = addresses.filter(addr => addr.id !== id);
      saveAddresses(updated);
    }
  };

  return (
    <Layout>
      <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background border-b border-border/50">
        <button 
          onClick={() => {
            if (showAddForm) {
              setShowAddForm(false);
              resetForm();
            } else {
              navigate(-1);
            }
          }}
          className="p-2 -ml-2 text-white hover:bg-[#2c2c2e] rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-white font-bold text-[16px]">
          {showAddForm ? (editingId ? "Manzilni tahrirlash" : "Yangi manzil") : "Yetkazib berish manzillari"}
        </h1>
        {showAddForm ? (
          <div className="w-10"></div>
        ) : (
          <button 
            onClick={() => {
              resetForm();
              setShowAddForm(true);
            }}
            className="p-2 -mr-2 text-white hover:bg-[#2c2c2e] rounded-full transition-colors"
          >
            <Plus size={24} />
          </button>
        )}
      </div>

      <div className="pt-16 pb-[140px] px-4 h-full flex flex-col justify-between overflow-y-auto">
        {showAddForm ? (
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted mb-1 block">Ko'cha *</label>
              <input 
                name="street"
                value={formData.street}
                onChange={handleInputChange}
                type="text" 
                placeholder="Amir Temur shoh ko'chasi"
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div className="flex space-x-3">
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Uy *</label>
                <input 
                  name="house"
                  value={formData.house}
                  onChange={handleInputChange}
                  type="text" 
                  placeholder="14A"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Xonadon</label>
                <input 
                  name="apartment"
                  value={formData.apartment}
                  onChange={handleInputChange}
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
                  name="floor"
                  value={formData.floor}
                  onChange={handleInputChange}
                  type="text" 
                  placeholder="4"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
              <div className="flex-1">
                <label className="text-xs text-muted mb-1 block">Pod'ezd</label>
                <input 
                  name="entrance"
                  value={formData.entrance}
                  onChange={handleInputChange}
                  type="text" 
                  placeholder="2"
                  className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Shahar</label>
              <input 
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                type="text" 
                placeholder="Toshkent"
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Viloyat</label>
              <input 
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                type="text" 
                placeholder="Toshkent viloyati"
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Mamlakat</label>
              <input 
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                type="text" 
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>

            <div>
              <label className="text-xs text-muted mb-1 block">Kuryerga ko'rsatma</label>
              <input 
                name="instructions"
                value={formData.instructions}
                onChange={handleInputChange}
                type="text" 
                placeholder="Eshik kodi, mo'ljal va h.k."
                className="w-full bg-[#1C1C1E] border border-[#2C2C2E] rounded-xl p-3 text-white text-sm focus:outline-none focus:border-[#198754]"
              />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            {addresses.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center -mt-20">
                <div className="w-16 h-16 bg-[#198754]/10 rounded-full flex items-center justify-center mb-4">
                  <Navigation size={28} className="text-[#198754]" />
                </div>
                <h2 className="text-white text-lg font-bold mb-2">Hali yetkazib berish manzillari yo'q</h2>
                <p className="text-muted text-sm text-center mb-6">
                  Buyurtmani tezlashtirish uchun manzil qo'shing.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {addresses.map((addr) => (
                  <div key={addr.id} className="bg-[#1C1C1E] rounded-xl p-4 border border-[#2C2C2E]">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-white font-medium">{addr.street}, {addr.house}-uy</h3>
                      <div className="flex space-x-2">
                        <button onClick={() => handleEdit(addr)} className="text-muted hover:text-[#2bb673]">
                          <Edit2 size={16} />
                        </button>
                        <button onClick={() => handleDelete(addr.id)} className="text-muted hover:text-red-500">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-muted">
                      {addr.apartment && `Xonadon: ${addr.apartment}, `}
                      {addr.floor && `Qavat: ${addr.floor}, `}
                      {addr.entrance && `Pod'ezd: ${addr.entrance}`}
                    </p>
                    <p className="text-sm text-muted">{addr.city}, {addr.region}</p>
                    {addr.instructions && (
                      <p className="text-xs text-muted mt-2 italic">"{addr.instructions}"</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="fixed bottom-[80px] left-0 right-0 p-4 bg-background border-t border-[#2C2C2E]">
          {showAddForm ? (
            <button 
              onClick={handleSave}
              className="w-full bg-[#198754] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform"
            >
              Saqlash
            </button>
          ) : (
            <button 
              onClick={() => {
                resetForm();
                setShowAddForm(true);
              }}
              className="w-full bg-[#198754] text-white font-bold py-3.5 rounded-xl active:scale-95 transition-transform"
            >
              Manzil qo'shish
            </button>
          )}
        </div>
      </div>
    </Layout>
  );
};
