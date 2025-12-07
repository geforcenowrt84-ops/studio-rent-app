import { USE_MOCK_API } from '@/config/constants';
import { mockApi } from '@/lib/mock';
import { apiClient } from './client';
import type { User, RegisterData, LoginResponse } from '@/types';

const realApi = {
  register: async (data: RegisterData): Promise<LoginResponse> => {
    return await apiClient.post('/auth/register', data);
  },

  login: async (email: string, password: string): Promise<LoginResponse> => {
    return await apiClient.post('/auth/login', { email, password });
  },

  logout: async (): Promise<void> => {
    return await apiClient.post('/auth/logout');
  },

  getCurrentUser: async (): Promise<User> => {
    return await apiClient.get('/auth/me');
  },

  updateProfile: async (data: Partial<User>): Promise<User> => {
    return await apiClient.patch('/auth/profile', data);
  },
};

export const authApi = {
  register: USE_MOCK_API ? mockApi.auth.register : realApi.register,
  login: USE_MOCK_API ? mockApi.auth.login : realApi.login,
  logout: USE_MOCK_API ? mockApi.auth.logout : realApi.logout,
  getCurrentUser: USE_MOCK_API ? mockApi.auth.getCurrentUser : realApi.getCurrentUser,
  updateProfile: USE_MOCK_API ? mockApi.auth.getCurrentUser : realApi.updateProfile,
};
