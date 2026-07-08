import { useQuery } from '@tanstack/react-query';
import { apiClient as client } from './client';

export interface Story {
  id: string;
  title: string;
  image_url: string;
  images: string[];
  content: string;
  deeplink: string;
  duration_seconds: number;
  order: number;
  is_active: boolean;
  is_pinned: boolean;
  created_at: string;
  updated_at: string;
}

export const useStories = () => {
  return useQuery({
    queryKey: ['stories'],
    queryFn: async () => {
      const HARDCODED_STORIES: Story[] = [
        {
          id: '1', title: 'Bloom', image_url: 'https://ui-avatars.com/api/?name=Bloom&background=ff4d4f&color=fff&rounded=true&bold=true',
          images: [], content: `<div class="w-full h-full bg-pink-100 flex flex-col items-center justify-center p-8 text-center"><img src="https://ui-avatars.com/api/?name=Bloom&background=ff4d4f&color=fff&rounded=true&bold=true&size=128" class="rounded-full mb-6 shadow-xl object-cover bg-white p-2"/><h2 class="text-4xl font-bold text-pink-600 mb-4">Bloom</h2><p class="text-xl text-gray-700">Go'zallik va parvarish uchun eng sara mahsulotlar.</p></div>`, deeplink: '', duration_seconds: 5, order: 1, is_active: true, is_pinned: false, created_at: '', updated_at: ''
        },
        {
          id: '2', title: 'Korzinka', image_url: 'https://ui-avatars.com/api/?name=Korzinka&background=e11d48&color=fff&rounded=true&bold=true',
          images: [], content: `<div class="w-full h-full bg-red-50 flex flex-col items-center justify-center p-8 text-center"><img src="https://ui-avatars.com/api/?name=Korzinka&background=e11d48&color=fff&rounded=true&bold=true&size=128" class="w-32 h-32 rounded-full mb-6 shadow-xl object-cover bg-white p-2"/><h2 class="text-4xl font-bold text-red-600 mb-4">Korzinka</h2><p class="text-xl text-gray-700">Yaqin, arzon va sifatli. Barcha oziq-ovqat mahsulotlari shu yerda.</p></div>`, deeplink: 'https://korzinka.uz', duration_seconds: 5, order: 2, is_active: true, is_pinned: false, created_at: '', updated_at: ''
        },
        {
          id: '3', title: 'Uzum', image_url: 'https://ui-avatars.com/api/?name=Uzum&background=7e22ce&color=fff&rounded=true&bold=true',
          images: [], content: `<div class="w-full h-full bg-purple-50 flex flex-col items-center justify-center p-8 text-center"><img src="https://ui-avatars.com/api/?name=Uzum&background=7e22ce&color=fff&rounded=true&bold=true&size=128" class="w-32 h-32 rounded-full mb-6 shadow-xl object-cover bg-white p-2"/><h2 class="text-4xl font-bold text-purple-600 mb-4">Uzum Market</h2><p class="text-xl text-gray-700">1 kunda yetkazib berish. Keng turdagi mahsulotlar to'plami.</p></div>`, deeplink: 'https://uzum.uz', duration_seconds: 5, order: 3, is_active: true, is_pinned: false, created_at: '', updated_at: ''
        },
        {
          id: '4', title: 'Safia', image_url: 'https://ui-avatars.com/api/?name=Safia&background=fadb14&color=fff&rounded=true&bold=true',
          images: [], content: `<div class="w-full h-full bg-yellow-50 flex flex-col items-center justify-center p-8 text-center"><img src="https://ui-avatars.com/api/?name=Safia&background=fadb14&color=fff&rounded=true&bold=true&size=128" class="rounded-full mb-6 shadow-xl object-cover bg-white p-2"/><h2 class="text-4xl font-bold text-yellow-600 mb-4">Safia</h2><p class="text-xl text-gray-700">Eng mazali shirinliklar va tortlar sizning xizmatingizda.</p></div>`, deeplink: '', duration_seconds: 5, order: 4, is_active: true, is_pinned: false, created_at: '', updated_at: ''
        },
        {
          id: '5', title: 'Alif Shop', image_url: 'https://ui-avatars.com/api/?name=Alif+Shop&background=0284c7&color=fff&rounded=true&bold=true',
          images: [], content: `<div class="w-full h-full bg-blue-50 flex flex-col items-center justify-center p-8 text-center"><img src="https://ui-avatars.com/api/?name=Alif+Shop&background=0284c7&color=fff&rounded=true&bold=true&size=128" class="w-32 h-32 rounded-full mb-6 shadow-xl object-cover bg-white p-2"/><h2 class="text-4xl font-bold text-blue-600 mb-4">Alif Shop</h2><p class="text-xl text-gray-700">Muddatli to'lov asosida maishiy texnika va elektronika.</p></div>`, deeplink: 'https://alifshop.uz', duration_seconds: 5, order: 5, is_active: true, is_pinned: false, created_at: '', updated_at: ''
        },
        {
          id: '6', title: 'Taklif', image_url: 'https://ui-avatars.com/api/?name=Support&background=004b36&color=fff&rounded=true&bold=true',
          images: [], content: `<div class="w-full h-full bg-[#004b36] flex flex-col items-center justify-center p-8 text-center"><h2 class="text-4xl md:text-5xl font-medium text-white mb-8 leading-tight">Taklif va savollaringiz<br/>bormi? 🤔</h2><a href="https://t.me/savat_support" target="_blank" class="text-4xl md:text-6xl font-bold text-white mb-12 hover:underline tracking-wider">t.me/savat_support</a><p class="text-2xl md:text-3xl text-green-100">Siz uchun 24/7 aloqadamiz</p></div>`, deeplink: '', duration_seconds: 10, order: 6, is_active: true, is_pinned: false, created_at: '', updated_at: ''
        }
      ];

      try {
        const { data } = await client.get<{ data: Story[] }>('/stories');
        const apiStories = data.data || [];
        return apiStories.length > 0 ? apiStories : HARDCODED_STORIES;
      } catch {
        return HARDCODED_STORIES;
      }
    },
    staleTime: 5 * 60 * 1000,
  });
};
