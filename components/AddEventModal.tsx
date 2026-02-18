
import React, { useState, useEffect } from 'react';
import type { CalendarEvent, Project, Deal, EventType } from '../types';
import { XIcon } from './IconComponents';

interface AddEventModalProps {
  projects: Project[];
  deals: Deal[];
  onClose: () => void;
  onSave: (event: Omit<CalendarEvent, 'id'>) => void;
}

export const AddEventModal: React.FC<AddEventModalProps> = ({ projects, deals, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [start, setStart] = useState(new Date().toISOString().split('T')[0]);
  const [end, setEnd] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<EventType>('visita');
  const [linkedProjectId, setLinkedProjectId] = useState('');

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !start || !end || !type) return;
    
    onSave({
      title,
      start,
      end,
      type,
      linkedProjectId: linkedProjectId || undefined,
    });
  };

  const combinedProjects = [...projects, ...deals].sort((a, b) => a.projectName.localeCompare(b.projectName));

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      aria-labelledby="add-event-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-transform duration-300 scale-100">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <h2 id="add-event-title" className="text-xl font-bold text-blue-900">Agendar Novo Evento</h2>
          <button onClick={onClose} className="p-1 rounded-full text-slate-500 hover:bg-slate-100">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
            <div className="p-6 space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-slate-700">Título do Evento</label>
                    <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="start" className="block text-sm font-medium text-slate-700">Data de Início</label>
                        <input type="date" id="start" value={start} onChange={e => setStart(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                    </div>
                    <div>
                        <label htmlFor="end" className="block text-sm font-medium text-slate-700">Data de Fim</label>
                        <input type="date" id="end" value={end} onChange={e => setEnd(e.target.value)} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"/>
                    </div>
                </div>
                <div>
                    <label htmlFor="type" className="block text-sm font-medium text-slate-700">Tipo de Evento</label>
                    <select id="type" value={type} onChange={e => setType(e.target.value as EventType)} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                        <option value="visita">Visita / Vistoria</option>
                        <option value="cronograma">Cronograma / Prazo</option>
                    </select>
                </div>
                 <div>
                    <label htmlFor="linkedProjectId" className="block text-sm font-medium text-slate-700">Vincular a Obra/Lead (Opcional)</label>
                    <select id="linkedProjectId" value={linkedProjectId} onChange={e => setLinkedProjectId(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md">
                        <option value="">Nenhum</option>
                        {combinedProjects.map(p => (
                            <option key={p.id} value={p.id}>{p.projectName} ({p.clientName})</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="flex justify-end items-center p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-3">
              <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">
                Cancelar
              </button>
              <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                Salvar Evento
              </button>
            </div>
        </form>
      </div>
    </div>
  );
};
