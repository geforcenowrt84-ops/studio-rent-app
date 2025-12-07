import { USE_MOCK_API } from '@/config/constants';
import { mockApi } from '@/lib/mock';
import { apiClient } from './client';
import type { Payment, CreatePaymentRequest } from '@/types';

const realApi = {
  create: async (data: CreatePaymentRequest): Promise<Payment> => {
    return await apiClient.post('/payments', data);
  },

  getById: async (id: string): Promise<Payment> => {
    return await apiClient.get(`/payments/${id}`);
  },

  checkStatus: async (id: string): Promise<{ status: string }> => {
    return await apiClient.get(`/payments/${id}/status`);
  },
};

export const paymentsApi = {
  create: USE_MOCK_API ? mockApi.payments.create : realApi.create,
  getById: USE_MOCK_API ? mockApi.payments.getById : realApi.getById,
  checkStatus: USE_MOCK_API ? mockApi.payments.checkStatus : realApi.checkStatus,
};
