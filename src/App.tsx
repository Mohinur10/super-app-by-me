import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CartProvider } from './context/CartContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Home } from './pages/Home';
import { Markets } from './pages/Markets';
import { Cart } from './pages/Cart';
import { MapPage } from './pages/Map';
import { Profile } from './pages/Profile';
import { ProductDetail } from './pages/ProductDetail';
import { LanguagePage } from './pages/LanguagePage';
import { FavoritesPage } from './pages/FavoritesPage';
import { MarketDetailsPage } from './pages/MarketDetailsPage';

import { ProfileEditPage } from './pages/ProfileEditPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { PremiumPage } from './pages/PremiumPage';
import { AddressesPage } from './pages/AddressesPage';
import { FamilyPage } from './pages/FamilyPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { hasSelectedLanguage } = useLanguage();
  if (!hasSelectedLanguage) {
    return <Navigate to="/language" replace />;
  }
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <CartProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/language" element={<LanguagePage />} />
              <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
              <Route path="/markets" element={<ProtectedRoute><Markets /></ProtectedRoute>} />
              <Route path="/markets/:id" element={<ProtectedRoute><MarketDetailsPage /></ProtectedRoute>} />
              <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
              <Route path="/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
              <Route path="/map" element={<ProtectedRoute><MapPage /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/profile/edit" element={<ProtectedRoute><ProfileEditPage /></ProtectedRoute>} />
              <Route path="/profile/premium" element={<ProtectedRoute><PremiumPage /></ProtectedRoute>} />
              <Route path="/profile/addresses" element={<ProtectedRoute><AddressesPage /></ProtectedRoute>} />
              <Route path="/profile/family" element={<ProtectedRoute><FamilyPage /></ProtectedRoute>} />
              <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
              <Route path="/product/:id" element={<ProtectedRoute><ProductDetail /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
          </CartProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
};

export default App;
