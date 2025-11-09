// Tipos específicos para la aplicación de gestión de construcción

// Materiales
export interface Material {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  unidad: string;
  stock: number;
  categoria: string;
  proveedor?: string;
  fechaCreacion?: string;
  activo?: boolean;
}

// Construcciones
export interface Construccion {
  id: number;
  nombre: string;
  direccion: string;
  tipoConstruccion: string;
  fechaInicio: string;
  fechaFinEstimada: string;
  fechaFinReal?: string;
  presupuesto: number;
  costoActual: number;
  estado: 'planificada' | 'en_progreso' | 'completada' | 'cancelada';
  arquitecto: string;
  cliente: string;
  porcentajeCompletado: number;
}

// Tipos de Construcción
export interface TipoConstruccion {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  complejidad: 'baja' | 'media' | 'alta';
  tiempoEstimado: number; // en días
  costoBase: number;
  materialesRequeridos: string[];
  normativas: string[];
  activo: boolean;
  fechaCreacion?: string;
}

// Solicitudes
export interface Solicitud {
  id: number;
  cliente: string;
  email: string;
  telefono: string;
  tipoSolicitud: string;
  descripcion: string;
  fechaSolicitud: string;
  fechaEstimadaRespuesta: string;
  estado: 'pendiente' | 'en_revision' | 'aprobada' | 'rechazada' | 'completada';
  prioridad: 'baja' | 'media' | 'alta' | 'urgente';
  asignadoA?: string;
  notas?: string;
  documentos?: string[];
}

// Estados de aplicación
export type EntityType = 'materiales' | 'construcciones' | 'tipo-construccion' | 'solicitudes';

export type EntityState = 'idle' | 'loading' | 'loaded' | 'error' | 'creating' | 'updating' | 'deleting';

// Configuración de columnas para cada entidad
export interface EntityConfig {
  title: string;
  columns: TableColumn[];
  actions: TableAction[];
  apiEndpoint: string;
}

// Formularios
export interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'number' | 'date' | 'select' | 'textarea' | 'boolean' | 'currency';
  required?: boolean;
  placeholder?: string;
  options?: { value: any; label: string }[];
  validation?: any[];
  min?: number;
  max?: number;
  step?: number;
}

export interface FormConfig {
  title: string;
  fields: FormField[];
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

// Notificaciones
export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  dismissible?: boolean;
}

// Configuración de la aplicación
export interface AppConfig {
  apiBaseUrl: string;
  defaultPageSize: number;
  maxFileUploadSize: number;
  supportedFileTypes: string[];
  dateFormat: string;
  currency: string;
  language: string;
}