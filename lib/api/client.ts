import axios, { AxiosError } from 'axios';
import { API_BASE_URL } from '@/config/constants';
import { toast } from 'sonner';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<any>) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    }

    if (error.response?.status === 403) {
      toast.error('You are not authorized to perform this action');
    }

    if (error.response?.status === 404) {
      toast.error('Resource not found');
    }

    if (error.response?.status === 500) {
      toast.error('Server error. Please try again later');
    }

    return Promise.reject(error);
  }
);

export const handleApiError = (error: any) => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const errorCode = error.response?.data?.error?.code;
    const message = error.response?.data?.error?.message;

    switch (status) {
      case 400:
        if (errorCode === 'VALIDATION_ERROR') {
          return error.response?.data?.error?.details;
        }
        toast.error(message || 'Invalid request');
        break;

      case 409:
        if (errorCode === 'BOOKING_CONFLICT') {
          toast.error('Time slot already booked. Please choose another time.');
        } else {
          toast.error(message || 'Conflict error');
        }
        break;

      default:
        toast.error(message || 'An error occurred');
    }
  } else {
    toast.error('Network error. Check your connection');
  }
};
