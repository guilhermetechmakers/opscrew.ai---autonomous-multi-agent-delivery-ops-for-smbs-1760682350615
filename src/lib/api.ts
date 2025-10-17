import axios, { type AxiosInstance, type AxiosError } from 'axios';
import type { ApiResponse } from '@/types';

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for auth tokens
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default apiClient;

// Type definitions
export class ApiError extends Error {
  status?: number;
  code?: string;

  constructor(message: string, status?: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

// Generic API functions
export const api = {
  get: <T>(endpoint: string) => apiClient.get<ApiResponse<T>>(endpoint),
  post: <T>(endpoint: string, data: unknown) => 
    apiClient.post<ApiResponse<T>>(endpoint, data),
  put: <T>(endpoint: string, data: unknown) => 
    apiClient.put<ApiResponse<T>>(endpoint, data),
  patch: <T>(endpoint: string, data: unknown) => 
    apiClient.patch<ApiResponse<T>>(endpoint, data),
  delete: <T>(endpoint: string) => 
    apiClient.delete<ApiResponse<T>>(endpoint),
};