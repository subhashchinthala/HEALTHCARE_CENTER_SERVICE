import axios, { AxiosResponse } from 'axios';
import { 
  AuthResponse, 
  Patient, 
  Doctor, 
  PatientDoctorMapping, 
  ApiResponse, 
  PaginatedResponse,
  PatientFormData,
  DoctorFormData,
  MappingFormData
} from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response: AxiosResponse<AuthResponse> = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  register: async (name: string, email: string, password: string): Promise<AuthResponse> => {
    const response: AxiosResponse<AuthResponse> = await api.post('/auth/register', {
      name,
      email,
      password,
    });
    return response.data;
  },
};

// Patients API
export const patientsAPI = {
  getAll: async (page = 1, limit = 10, search = ''): Promise<PaginatedResponse<Patient>> => {
    const response: AxiosResponse<PaginatedResponse<Patient>> = await api.get('/patients', {
      params: { page, limit, search },
    });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Patient>> => {
    const response: AxiosResponse<ApiResponse<Patient>> = await api.get(`/patients/${id}`);
    return response.data;
  },

  create: async (data: PatientFormData): Promise<ApiResponse<Patient>> => {
    const response: AxiosResponse<ApiResponse<Patient>> = await api.post('/patients', data);
    return response.data;
  },

  update: async (id: string, data: Partial<PatientFormData>): Promise<ApiResponse<Patient>> => {
    const response: AxiosResponse<ApiResponse<Patient>> = await api.put(`/patients/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response: AxiosResponse<ApiResponse<null>> = await api.delete(`/patients/${id}`);
    return response.data;
  },
};

// Doctors API
export const doctorsAPI = {
  getAll: async (page = 1, limit = 10, search = '', specialization = ''): Promise<PaginatedResponse<Doctor>> => {
    const response: AxiosResponse<PaginatedResponse<Doctor>> = await api.get('/doctors', {
      params: { page, limit, search, specialization },
    });
    return response.data;
  },

  getById: async (id: string): Promise<ApiResponse<Doctor>> => {
    const response: AxiosResponse<ApiResponse<Doctor>> = await api.get(`/doctors/${id}`);
    return response.data;
  },

  create: async (data: DoctorFormData): Promise<ApiResponse<Doctor>> => {
    const response: AxiosResponse<ApiResponse<Doctor>> = await api.post('/doctors', data);
    return response.data;
  },

  update: async (id: string, data: Partial<DoctorFormData>): Promise<ApiResponse<Doctor>> => {
    const response: AxiosResponse<ApiResponse<Doctor>> = await api.put(`/doctors/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response: AxiosResponse<ApiResponse<null>> = await api.delete(`/doctors/${id}`);
    return response.data;
  },
};

// Mappings API
export const mappingsAPI = {
  getAll: async (page = 1, limit = 10, status = '', patientId = '', doctorId = ''): Promise<PaginatedResponse<PatientDoctorMapping>> => {
    const response: AxiosResponse<PaginatedResponse<PatientDoctorMapping>> = await api.get('/mappings', {
      params: { page, limit, status, patientId, doctorId },
    });
    return response.data;
  },

  getByPatientId: async (patientId: string): Promise<ApiResponse<PatientDoctorMapping[]>> => {
    const response: AxiosResponse<ApiResponse<PatientDoctorMapping[]>> = await api.get(`/mappings/${patientId}`);
    return response.data;
  },

  create: async (data: MappingFormData): Promise<ApiResponse<PatientDoctorMapping>> => {
    const response: AxiosResponse<ApiResponse<PatientDoctorMapping>> = await api.post('/mappings', data);
    return response.data;
  },

  update: async (id: string, data: { status?: string; notes?: string }): Promise<ApiResponse<PatientDoctorMapping>> => {
    const response: AxiosResponse<ApiResponse<PatientDoctorMapping>> = await api.put(`/mappings/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<ApiResponse<null>> => {
    const response: AxiosResponse<ApiResponse<null>> = await api.delete(`/mappings/${id}`);
    return response.data;
  },
};

export default api;
