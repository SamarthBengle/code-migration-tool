import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  console.log('Token from localStorage:', token ? token.substring(0, 20) + '...' : 'No token');
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);


export interface MigrationResponse {
  success: boolean;
  original: string;
  migrated: string;
  analysis: {
    patterns_found: Array<{
      type: string;
      line: number;
      description: string;
      benefit: string;
    }>;
    complexity_score: number;
    migration_confidence: string;
  };
  report: string;
  error?: string;
  migration_id?: number;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    email: string;
    username: string;
  };
}

export interface HistoryItem {
  id: number;
  original_code: string;
  migrated_code: string;
  created_at: string;
  analysis: any;
}

// Auth APIs
export const register = async (email: string, username: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/api/auth/register', {
    email,
    username,
    password,
  });
  return response.data;
};

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const response = await api.post('/api/auth/login', {
    email,
    password,
  });
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await api.get('/api/auth/me');
  return response.data;
};

// Migration APIs
export const migrateCode = async (code: string): Promise<MigrationResponse> => {
  const response = await api.post('/api/migrate', {
    code,
  });
  return response.data;
};

export const migrateFile = async (file: File): Promise<MigrationResponse> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post('/api/migrate/file', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// History APIs
export const getHistory = async (limit = 20, offset = 0) => {
  const response = await api.get('/api/history', {
    params: { limit, offset },
  });
  return response.data;
};

export const getMigrationDetail = async (id: number): Promise<MigrationResponse> => {
  const response = await api.get(`/api/history/${id}`);
  return response.data;
};

export const checkHealth = async () => {
  const response = await api.get('/api/health');
  return response.data;
};

export const deleteMigration = async (id: number) => {
  const response = await api.delete(`/api/history/${id}`);
  return response.data;
};