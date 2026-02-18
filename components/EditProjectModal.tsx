
import React, { useState, useEffect } from 'react';
import type { Project, ProjectStatus } from '../types';
import { XIcon, WhatsAppIcon } from './IconComponents';
import { StatusStepper } from './StatusStepper';

interface EditProjectModalProps {
  project: Project;
  onClose: () => void;
  onSave: (project: Project) => void;
}

export const EditProjectModal: React.FC<EditProjectModalProps> = ({ project, onClose, onSave }) => {
  const [currentProject, setCurrentProject] = useState<Project>(project);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);
  
  const handleStatusChange = (newStatus: ProjectStatus) => {
    setCurrentProject(prev => ({ ...prev, status: newStatus }));
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value, type } = e.target;
      setCurrentProject(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value) || '' : value }));
  };

  const formatPhoneNumberForWhatsApp = (phone: string): string => {
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length >= 10) {
        return `55${digitsOnly}`;
    }
    return phone; // fallback
  };

  const handleSave = () => {
    onSave({ ...currentProject, endDate: currentProject.endDate || null });
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl transform transition-transform duration-300 scale-100 overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-200 flex-shrink-0">
          <h2 id="modal-title" className="text-xl font-bold text-blue-900">Editar Obra</h2>
          <button onClick={onClose} className="p-1 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800">
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
            <div className="p-4 border border-slate-200 rounded-lg">
                <h3 className="font-semibold text-slate-800 mb-3">Informações Gerais</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="projectName" className="block text-sm font-medium text-slate-700">Nome da Obra</label>
                        <input type="text" id="projectName" name="projectName" value={currentProject.projectName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                     <div>
                        <label htmlFor="clientName" className="block text-sm font-medium text-slate-700">Nome do Cliente</label>
                        <input type="text" id="clientName" name="clientName" value={currentProject.clientName} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="clientEmail" className="block text-sm font-medium text-slate-700">Email do Cliente</label>
                        <input type="email" id="clientEmail" name="clientEmail" value={currentProject.clientEmail} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="clientPhone" className="block text-sm font-medium text-slate-700">Telefone do Cliente</label>
                        <div className="flex items-center gap-2 mt-1">
                            <input type="tel" id="clientPhone" name="clientPhone" value={currentProject.clientPhone} onChange={handleInputChange} className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                            <a 
                                href={`https://wa.me/${formatPhoneNumberForWhatsApp(currentProject.clientPhone)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Conversar no WhatsApp"
                                className="p-2 rounded-md text-green-600 bg-green-100 hover:bg-green-200 transition-colors"
                            >
                                <WhatsAppIcon className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="startDate" className="block text-sm font-medium text-slate-700">Data de Início</label>
                        <input type="date" id="startDate" name="startDate" value={currentProject.startDate} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="endDate" className="block text-sm font-medium text-slate-700">Data de Término</label>
                        <input type="date" id="endDate" name="endDate" value={currentProject.endDate || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                     <div className="md:col-span-2">
                        <label htmlFor="projectValue" className="block text-sm font-medium text-slate-700">Valor do Orçamento (R$)</label>
                        <input type="number" id="projectValue" name="projectValue" value={currentProject.projectValue || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                </div>
            </div>

            <div className="p-4 border border-slate-200 rounded-lg space-y-4">
                <h3 className="font-semibold text-slate-800">Detalhes Técnicos do Sistema Solar</h3>
                
                <fieldset className="border border-slate-300 rounded-lg p-4">
                    <legend className="px-2 text-sm font-semibold text-slate-600">Módulos Fotovoltaicos</legend>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label htmlFor="panelManufacturer" className="block text-sm font-medium text-slate-700">Fabricante</label>
                            <input type="text" id="panelManufacturer" name="panelManufacturer" value={currentProject.panelManufacturer || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="panelModel" className="block text-sm font-medium text-slate-700">Modelo</label>
                            <input type="text" id="panelModel" name="panelModel" value={currentProject.panelModel || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="panelQuantity" className="block text-sm font-medium text-slate-700">Quantidade</label>
                            <input type="number" id="panelQuantity" name="panelQuantity" value={currentProject.panelQuantity || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                    </div>
                </fieldset>

                <fieldset className="border border-slate-300 rounded-lg p-4">
                    <legend className="px-2 text-sm font-semibold text-slate-600">Inversor</legend>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label htmlFor="inverterManufacturer" className="block text-sm font-medium text-slate-700">Fabricante</label>
                            <input type="text" id="inverterManufacturer" name="inverterManufacturer" value={currentProject.inverterManufacturer || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="inverterModel" className="block text-sm font-medium text-slate-700">Modelo</label>
                            <input type="text" id="inverterModel" name="inverterModel" value={currentProject.inverterModel || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                         <div>
                            <label htmlFor="inverterQuantity" className="block text-sm font-medium text-slate-700">Quantidade</label>
                            <input type="number" id="inverterQuantity" name="inverterQuantity" value={currentProject.inverterQuantity || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                    </div>
                </fieldset>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div>
                        <label htmlFor="systemPower" className="block text-sm font-medium text-slate-700">Potência do Sistema (kWp)</label>
                        <input type="number" step="0.1" id="systemPower" name="systemPower" value={currentProject.systemPower || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="estimatedGeneration" className="block text-sm font-medium text-slate-700">Geração Estimada (kWh/mês)</label>
                        <input type="number" id="estimatedGeneration" name="estimatedGeneration" value={currentProject.estimatedGeneration || ''} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Status da Obra</label>
                <StatusStepper currentStatus={currentProject.status} onStatusChange={handleStatusChange} />
            </div>
        </div>

        <div className="flex justify-end items-center p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-3 flex-shrink-0">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400"
            >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
};