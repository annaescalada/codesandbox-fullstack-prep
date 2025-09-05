// In src/services/api.ts
import axios from 'axios';
import type { AuthResponse, LoginCredentials, RegisterData } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Token management
export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    localStorage.setItem('token', token);
  } else {
    delete api.defaults.headers.common['Authorization'];
    localStorage.removeItem('token');
  }
};

// Initialize token from localStorage on app start
const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}

const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    console.log('Logging in with credentials:', credentials);
    const response = await api.post('/auth/login', credentials);
    console.log({response})
    return response.data;
  },
  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
  logout: async (): Promise<void> => {
    setAuthToken(null);
  },
};

export default authApi;
