export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'patient';
  phone?: string;
  address?: string;
  date_of_birth?: string;
  gender?: string;
  profile_image?: string;
  roleId?: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Doctor {
  id: number;
  name: string;
  email: string;
  phone?: string;
  gender?: string;
  profile_image?: string;
  specialization: string;
  qualification: string;
  experience_years: number;
  bio?: string;
  consultation_fee: number;
  available_days?: string;
  available_time_start?: string;
  available_time_end?: string;
  department_name?: string;
  department_id?: number;
}

export interface Department {
  id: number;
  name: string;
  description?: string;
  icon?: string;
}

export interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  reason?: string;
  notes?: string;
  doctor_name?: string;
  patient_name?: string;
  specialization?: string;
  department?: string;
  created_at?: string;
}

export interface Prescription {
  id: number;
  appointment_id: number;
  doctor_id: number;
  patient_id: number;
  diagnosis: string;
  medicines: string;
  instructions: string;
  doctor_name?: string;
  specialization?: string;
  appointment_date?: string;
  created_at?: string;
}

export interface MedicalReport {
  id: number;
  patient_id: number;
  doctor_id?: number;
  title: string;
  file_path?: string;
  report_type?: string;
  notes?: string;
  doctor_name?: string;
  created_at?: string;
}

export interface Service {
  id: number;
  name: string;
  description?: string;
  icon?: string;
  is_active?: boolean;
}

export interface Feedback {
  id: number;
  patient_id: number;
  doctor_id?: number;
  rating: number;
  comment?: string;
  patient_name?: string;
  created_at?: string;
}
