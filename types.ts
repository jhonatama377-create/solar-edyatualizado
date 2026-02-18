
export type ProjectStatus = 'DOCUMENTOS' | 'PROJETO' | 'APROVADO' | 'EM VISTORIA' | 'VISTORIA REPROVADA' | 'HOMOLOGADA';
export type SalesStatus = 'LEAD' | 'PROPOSTA' | 'NEGOCIACAO' | 'PERDIDO';
export type AdminView = 'dashboard' | 'projects' | 'register' | 'projects-table' | 'sales-crm' | 'inspection' | 'agenda';
export type EventType = 'visita' | 'cronograma';
export type ToastType = 'success' | 'error';

export interface ToastState {
  message: string;
  type: ToastType;
}

export interface Notification {
  id: string;
  message: string;
  linkId: string; // The ID of the project or deal
  linkName: string; // The name of the project or deal
  timestamp: string; // ISO string
  read: boolean;
}

export interface InspectionFile {
  id: string;
  name: string;
  type: string;
  size: number;
  uploadDate: string; // ISO string
  url: string; // Supabase public URL
  fileObject?: File; // Only for client-side representation before upload
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectName: string;
  files: InspectionFile[];
  projectValue?: number;
}

export interface Deal {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  projectName: string;
  files: InspectionFile[];
  dealValue?: number; // Equivalent to projectValue
  status: SalesStatus;
  creationDate: string;
  created_at: string;
  // Solar-specific technical details
  systemPower?: number; // in kWp
  panelManufacturer?: string;
  panelModel?: string;
  panelQuantity?: number;
  inverterManufacturer?: string;
  inverterModel?: string;
  inverterQuantity?: number;
  estimatedGeneration?: number; // in kWh/month
}

export interface Project {
  id: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  projectName: string;
  status: ProjectStatus;
  startDate: string;
  endDate: string | null;
  files: InspectionFile[];
  isSyncedToDrive: boolean;
  projectValue?: number;
  created_at: string;
  // Solar-specific technical details
  systemPower?: number; // in kWp
  panelManufacturer?: string;
  panelModel?: string;
  panelQuantity?: number;
  inverterManufacturer?: string;
  inverterModel?: string;
  inverterQuantity?: number;
  estimatedGeneration?: number; // in kWh/month
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string; // ISO string date
  end: string;   // ISO string date
  type: EventType;
  linkedProjectId?: string; // ID of project or deal
}