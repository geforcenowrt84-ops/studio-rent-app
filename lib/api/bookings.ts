import { USE_MOCK_API } from '@/config/constants';
import { mockApi } from '@/lib/mock';
import { apiClient } from './client';
import type { Booking, CreateBookingRequest } from '@/types';

const realApi = {
  getAll: async (): Promise<Booking[]> => {
    return await apiClient.get('/bookings');
  },

  getById: async (id: string): Promise<Booking> => {
    return await apiClient.get(`/bookings/${id}`);
  },

  create: async (data: CreateBookingRequest): Promise<Booking> => {
    return await apiClient.post('/bookings', data);
  },

  update: async (id: string, data: Partial<Booking>): Promise<Booking> => {
    return await apiClient.patch(`/bookings/${id}`, data);
  },

  cancel: async (id: string): Promise<void> => {
    return await apiClient.delete(`/bookings/${id}`);
  },
};

export const bookingsApi = {
  getAll: USE_MOCK_API ? mockApi.bookings.getAll : realApi.getAll,
  getById: USE_MOCK_API ? mockApi.bookings.getById : realApi.getById,
  create: USE_MOCK_API ? mockApi.bookings.create : realApi.create,
  update: USE_MOCK_API ? mockApi.bookings.create : realApi.update,
  cancel: USE_MOCK_API ? mockApi.bookings.cancel : realApi.cancel,
};
