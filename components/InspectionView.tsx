
import React, { useState, useMemo } from 'react';
import type { Project } from '../types';
import { SearchIcon, UploadIcon, BuildingIcon, WhatsAppIcon } from './IconComponents';

interface InspectionViewProps {
  projects: Project[];
  onSelectProject: (project: Project) => void;
}

export const InspectionView: React.FC<InspectionViewProps> = ({ projects, onSelectProject }) => {
  const [filterText, setFilterText] = useState('');
  
  const formatPhoneNumberForWhatsApp = (phone: string): string => {
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length >= 10) {
        return `55${digitsOnly}`;
    }
    return phone; // fallback
  };

  const filteredProjects = useMemo(() => {
    return projects.filter(p =>
      p.clientName.toLowerCase().includes(filterText.toLowerCase()) ||
      p.projectName.toLowerCase().includes(filterText.toLowerCase())
    );
  }, [projects, filterText]);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-6 bg-white rounded-xl shadow-md border border-slate-200 mb-6 flex-shrink-0">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-blue-900">Portal de Vistoria</h1>
            <p className="mt-1 text-slate-600">Selecione uma obra para anexar fotos e vídeos.</p>
          </div>
          <div className="relative w-full max-w-xs">
            <input
              type="text"
              placeholder="Buscar por cliente ou obra..."
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <SearchIcon className="w-5 h-5 text-slate-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex-grow overflow-y-auto bg-white rounded-xl shadow-md border border-slate-200 p-4">
        {filteredProjects.length > 0 ? (
          <ul className="space-y-3">
            {filteredProjects.map(project => (
              <li key={project.id} className="w-full flex items-center justify-between text-left p-4 bg-slate-50 border border-slate-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 focus-within:ring-2 focus-within:ring-blue-500 transition-all duration-200">
                <div className="flex items-center min-w-0">
                  <div className="flex-shrink-0 bg-slate-200 p-3 rounded-full mr-4">
                      <BuildingIcon className="w-6 h-6 text-slate-600"/>
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold text-slate-800 truncate">{project.projectName}</p>
                    <p className="text-sm text-slate-600 truncate">Cliente: {project.clientName}</p>
                  </div>
                </div>
                <div className="flex items-center ml-4 flex-shrink-0 gap-2">
                    <a 
                        href={`https://wa.me/${formatPhoneNumberForWhatsApp(project.clientPhone)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Conversar no WhatsApp"
                        className="p-3 rounded-full text-green-600 bg-white hover:bg-green-100 border border-slate-200 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <WhatsAppIcon className="w-5 h-5" />
                    </a>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="flex items-center text-blue-600 bg-white hover:bg-blue-100 border border-slate-200 p-3 rounded-full transition-all duration-200"
                      title="Anexar Arquivos"
                    >
                      <UploadIcon className="w-5 h-5" />
                    </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-500">Nenhuma obra encontrada.</p>
          </div>
        )}
      </div>
    </div>
  );
};