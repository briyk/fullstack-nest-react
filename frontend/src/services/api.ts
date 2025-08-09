import axios, { type AxiosInstance, type AxiosResponse } from 'axios';
import type { AuthResponse, SignUpData, SignInData, User } from '../types/auth';

const API_BASE_URL = 'http://localhost:3000';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include auth token
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Add response interceptor for error handling
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = '/signin';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async signUp(data: SignUpData): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/signup', data);
    return response.data;
  }

  async signIn(data: SignInData): Promise<AuthResponse> {
    const response: AxiosResponse<AuthResponse> = await this.api.post('/auth/signin', data);
    return response.data;
  }

  async getProfile(): Promise<{ message: string; user: User }> {
    const response: AxiosResponse<{ message: string; user: User }> = await this.api.get('/auth/profile');
    return response.data;
  }

  // Health check
  async healthCheck(): Promise<{ message: string; status: string; timestamp: string }> {
    const response: AxiosResponse<{ message: string; status: string; timestamp: string }> = await this.api.get('/');
    return response.data;
  }
}

export const apiService = new ApiService();
