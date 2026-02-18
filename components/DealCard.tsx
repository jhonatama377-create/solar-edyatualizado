
import React from 'react';
import type { Deal, SalesStatus } from '../types';
import { salesStatusStyles, SALES_STATUS_ORDER } from '../constants';
import { FinancialIcon, UserPlusIcon, ArrowRightIcon, XCircleIcon, WhatsAppIcon, ReplyIcon, TrophyIcon } from './IconComponents';

interface DealCardProps {
  deal: Deal;
  isDragging: boolean;
  onDragStart: (dealId: string) => void;
  onUpdateStatus: (dealId: string, newStatus: SalesStatus) => void;
  onWinDeal: (dealId: string) => void;
}

export const DealCard: React.FC<DealCardProps> = ({ deal, isDragging, onDragStart, onUpdateStatus, onWinDeal }) => {
  const { id, clientName, projectName, phone, dealValue, status, creationDate } = deal;
  const style = salesStatusStyles[status];
  
  const currentStatusIndex = SALES_STATUS_ORDER.indexOf(status);
  const nextStatus = SALES_STATUS_ORDER[currentStatusIndex + 1];

  const formatPhoneNumberForWhatsApp = (phone: string): string => {
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length >= 10) {
        return `55${digitsOnly}`;
    }
    return phone; // fallback
  };

  return (
    <div 
      draggable="true"
      onDragStart={() => onDragStart(id)}
      className={`bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col cursor-grab active:cursor-grabbing ${isDragging ? 'opacity-50 ring-2 ring-blue-500' : ''}`}
    >
      <div className="p-5 flex-grow">
        <div className="flex items-start justify-between">
          <div className="flex items-center min-w-0">
             <div className="flex-shrink-0 bg-purple-100 p-3 rounded-full">
              <UserPlusIcon className="w-6 h-6 text-purple-700" />
            </div>
            <div className="ml-4 min-w-0">
              <h3 className="text-lg font-bold text-blue-900 truncate" title={projectName}>{projectName}</h3>
              <p className="text-sm text-slate-500 truncate" title={clientName}>Cliente: {clientName}</p>
            </div>
          </div>
           <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text} flex-shrink-0 ml-2`}>
            <span className={`w-2 h-2 mr-1.5 rounded-full ${style.dot}`}></span>
            {status}
          </span>
        </div>
        
        <div className="mt-4 border-t border-slate-200 pt-4 space-y-3">
             <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">{phone}</span>
                <a 
                    href={`https://wa.me/${formatPhoneNumberForWhatsApp(phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Conversar no WhatsApp"
                    className="p-2 rounded-full text-green-600 bg-green-100 hover:bg-green-200 transition-colors"
                >
                    <WhatsAppIcon className="w-5 h-5" />
                </a>
            </div>
            {dealValue && (
                 <div className="flex items-center text-slate-700" title="Valor da Proposta">
                    <FinancialIcon className="flex-shrink-0 w-5 h-5 mr-2 text-green-600" />
                    <div className="text-sm">
                        <span className="font-semibold">{dealValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                    </div>
                </div>
            )}
             <div className="text-sm text-slate-500">
              Registrado em: {new Date(creationDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}
            </div>
        </div>
      </div>
      <div className="bg-slate-50 px-4 py-3 border-t border-slate-200">
        {status === 'LEAD' || status === 'PROPOSTA' ? (
            <div className="grid grid-cols-2 gap-2">
                <button
                    onClick={() => onUpdateStatus(id, nextStatus)}
                    className="w-full flex items-center justify-center px-3 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                >
                    <ArrowRightIcon className="w-4 h-4 mr-2" />
                    Avançar Etapa
                </button>
                <button
                    onClick={() => onUpdateStatus(id, 'PERDIDO')}
                    className="w-full flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                >
                    <XCircleIcon className="w-4 h-4 mr-2" />
                    Marcar como Perdido
                </button>
            </div>
        ) : status === 'NEGOCIACAO' ? (
            <div className="grid grid-cols-2 gap-2">
                <button
                    onClick={() => onWinDeal(id)}
                    className="w-full flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                >
                    <TrophyIcon className="w-4 h-4 mr-2" />
                    Marcar como Ganho
                </button>
                <button
                    onClick={() => onUpdateStatus(id, 'PERDIDO')}
                    className="w-full flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                >
                    <XCircleIcon className="w-4 h-4 mr-2" />
                    Marcar como Perdido
                </button>
            </div>
        ) : status === 'PERDIDO' ? (
            <button
                onClick={() => onUpdateStatus(id, 'LEAD')}
                className="w-full flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
                <ReplyIcon className="w-4 h-4 mr-2" />
                Reativar Lead
            </button>
        ) : null}
      </div>
    </div>
  );
};