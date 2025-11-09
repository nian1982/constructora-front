// Archivo de tipos globales para la aplicación

export interface BaseEntity {
  id: number;
  fechaCreacion?: string;
  activo?: boolean;
}

export interface ApiResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface ErrorResponse {
  message: string;
  status: number;
  timestamp: string;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'date' | 'select' | 'textarea' | 'boolean';
  required?: boolean;
  placeholder?: string;
  options?: { value: any; label: string }[];
  validation?: any[];
}

export interface ActionConfig {
  label: string;
  action: string;
  icon: string;
  color?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning';
  requiresConfirmation?: boolean;
  confirmationMessage?: string;
}