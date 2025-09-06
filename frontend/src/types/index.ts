export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    token: string;
  };
}

export interface Patient {
  _id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  medicalHistory: Array<{
    condition: string;
    diagnosedDate: string;
    notes: string;
  }>;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  createdBy: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Doctor {
  _id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber: string;
  experience: number;
  qualifications: Array<{
    degree: string;
    institution: string;
    year: number;
  }>;
  workingHours: {
    start: string;
    end: string;
  };
  availableDays: string[];
  consultationFee: number;
  hospital: {
    name: string;
    address: string;
  };
  isActive: boolean;
  createdBy: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PatientDoctorMapping {
  _id: string;
  patient: {
    _id: string;
    name: string;
    email: string;
    phone: string;
    gender?: string;
  };
  doctor: {
    _id: string;
    name: string;
    email: string;
    specialization: string;
    consultationFee: number;
    hospital?: {
      name: string;
      address: string;
    };
  };
  assignedDate: string;
  status: 'active' | 'inactive' | 'completed';
  notes?: string;
  createdBy: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  count?: number;
  totalPages?: number;
  currentPage?: number;
  errors?: Array<{
    msg: string;
    param: string;
  }>;
}

export interface PaginatedResponse<T> {
  success: boolean;
  count: number;
  totalPages: number;
  currentPage: number;
  data: T[];
}

export interface PatientFormData {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  medicalHistory: Array<{
    condition: string;
    diagnosedDate: string;
    notes: string;
  }>;
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
}

export interface DoctorFormData {
  name: string;
  email: string;
  phone: string;
  specialization: string;
  licenseNumber: string;
  experience: number;
  qualifications: Array<{
    degree: string;
    institution: string;
    year: number;
  }>;
  workingHours: {
    start: string;
    end: string;
  };
  availableDays: string[];
  consultationFee: number;
  hospital: {
    name: string;
    address: string;
  };
  isActive: boolean;
}

export interface MappingFormData {
  patient: string;
  doctor: string;
  notes?: string;
}

export const SPECIALIZATIONS = [
  'Cardiology', 'Dermatology', 'Emergency Medicine', 'Endocrinology',
  'Gastroenterology', 'General Practice', 'Neurology', 'Oncology',
  'Orthopedics', 'Pediatrics', 'Psychiatry', 'Radiology', 'Surgery'
] as const;

export const DAYS_OF_WEEK = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
] as const;
