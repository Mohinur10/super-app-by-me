import { useMutation } from '@tanstack/react-query';
import { apiClient as client } from './client';

interface AuthResponse {
  data: {
    access_token: string;
    refresh_token: string;
    user: {
      id: string;
      phone: string;
      role: string;
    };
  };
}

export const useAuth = () => {
  return useMutation({
    mutationFn: async ({ phone, code }: { phone: string; code: string }) => {
      // Formatting the phone properly for the backend
      const formattedPhone = `+998${phone}`;
      
      try {
        // Try to login first
        const { data } = await client.post<AuthResponse>('/auth/login', {
          phone: formattedPhone,
          password: code,
        });
        return data.data;
      } catch (error: any) {
        // If login fails (e.g. 401 or 400), try register
        if (error.response?.status === 401 || error.response?.status === 400 || error.response?.status === 404) {
          const { data } = await client.post<AuthResponse>('/auth/register', {
            phone: formattedPhone,
            password: code,
          });
          return data.data;
        }
        throw error;
      }
    },
    onSuccess: (data) => {
      localStorage.setItem('savat_token', data.access_token);
      window.dispatchEvent(new Event('storage')); // Trigger update across tabs/components
    },
  });
};

export const logout = () => {
  localStorage.removeItem('savat_token');
  window.dispatchEvent(new Event('storage'));
};

export const getAuthToken = () => localStorage.getItem('savat_token');

import { useState, useEffect } from 'react';

export const useAuthStatus = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!getAuthToken());

  useEffect(() => {
    const handleStorageChange = () => {
      setIsAuthenticated(!!getAuthToken());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return { isAuthenticated };
};
