import type { Project, ProjectStatus, Deal, SalesStatus, CalendarEvent, InspectionFile } from './types';

export const statusStyles: Record<ProjectStatus, { bg: string, text: string, dot: string }> = {
  'DOCUMENTOS': { bg: 'bg-slate-100', text: 'text-slate-800', dot: 'bg-slate-500' },
  'PROJETO': { bg: 'bg-cyan-100', text: 'text-cyan-800', dot: 'bg-cyan-500' },
  'APROVADO': { bg: 'bg-blue-100', text: 'text-blue-800', dot: 'bg-blue-500' },
  'EM VISTORIA': { bg: 'bg-yellow-100', text: 'text-yellow-800', dot: 'bg-yellow-500' },
  'HOMOLOGADA': { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500' },
  'VISTORIA REPROVADA': { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500' },
};

export const PROJECT_STATUS_ORDER: ProjectStatus[] = ['DOCUMENTOS', 'PROJETO', 'APROVADO', 'EM VISTORIA', 'HOMOLOGADA', 'VISTORIA REPROVADA'];

export const STATUS_CHANGE_MESSAGES: Record<ProjectStatus, string> = {
  'DOCUMENTOS': "Documentação recebida! Próximo passo: Iniciar o projeto de engenharia.",
  'PROJETO': "Projeto em andamento. Lembre-se de submetê-lo para aprovação da concessionária.",
  'APROVADO': "Projeto aprovado! Agende a vistoria de campo com a equipe.",
  'EM VISTORIA': "Obra em vistoria. Aguardando o envio de fotos e documentos pela equipe.",
  'VISTORIA REPROVADA': "Vistoria reprovada. Verifique as pendências e agende uma nova vistoria.",
  'HOMOLOGADA': "Obra homologada com sucesso! O projeto foi concluído.",
};

export const SALES_STATUS_ORDER: SalesStatus[] = ['LEAD', 'PROPOSTA', 'NEGOCIACAO', 'PERDIDO'];

export const salesStatusStyles: Record<SalesStatus, { bg: string, text: string, dot: string }> = {
  'LEAD': { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-500' },
  'PROPOSTA': { bg: 'bg-purple-100', text: 'text-purple-800', dot: 'bg-purple-500' },
  'NEGOCIACAO': { bg: 'bg-orange-100', text: 'text-orange-800', dot: 'bg-orange-500' },
  'PERDIDO': { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500' },
};

export const DUMMY_DEALS: Deal[] = [];

export const DUMMY_PROJECTS: Project[] = [];

export const DUMMY_EVENTS: CalendarEvent[] = [];