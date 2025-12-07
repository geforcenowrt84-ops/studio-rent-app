import { USE_MOCK_API } from '@/config/constants';
import { mockApi } from '@/lib/mock';
import { apiClient } from './client';
import type { Studio, GetStudiosRequest, GetStudiosResponse, DayAvailability } from '@/types';

const realApi = {
  getAll: async (params?: GetStudiosRequest): Promise<GetStudiosResponse> => {
    return await apiClient.get('/studios', { params });
  },

  getById: async (id: string): Promise<Studio> => {
    return await apiClient.get(`/studios/${id}`);
  },

  getAvailability: async (id: string, date: string): Promise<DayAvailability> => {
    return await apiClient.get(`/studios/${id}/availability`, { params: { date } });
  },
};

export const studiosApi = {
  getAll: USE_MOCK_API ? mockApi.studios.getAll : realApi.getAll,
  getById: USE_MOCK_API ? mockApi.studios.getById : realApi.getById,
  getAvailability: USE_MOCK_API ? mockApi.studios.getAvailability : realApi.getAvailability,
};
