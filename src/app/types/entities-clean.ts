// Tipos para resolver conflictos de nombres
export interface MaterialEntity {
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

export interface ConstruccionEntity {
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

export interface TipoConstruccionEntity {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  complejidad: 'baja' | 'media' | 'alta';
  tiempoEstimado: number;
  costoBase: number;
  materialesRequeridos: string[];
  normativas: string[];
  activo: boolean;
  fechaCreacion?: string;
}

export interface SolicitudEntity {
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