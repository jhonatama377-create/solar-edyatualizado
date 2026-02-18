
import React, { useState, useMemo } from 'react';
import type { Project, ProjectStatus } from '../types';
import { BuildingIcon, FileIcon, PencilIcon, GoogleDriveIcon, SearchIcon, SunIcon, SolarPanelIcon, EnergyIcon, FinancialIcon, WhatsAppIcon, DownloadIcon, SpinnerIcon } from './IconComponents';
import { statusStyles } from '../constants';

// Declarations for JSZip and FileSaver, which are loaded from CDN
declare const JSZip: any;
declare const saveAs: any;

const TechDetail: React.FC<{ icon: React.ReactNode; label: string; value: string | number | undefined; unit?: string }> = ({ icon, label, value, unit }) => {
    if (value === undefined || value === null || value === '') return null;
    return (
        <div className="flex items-center text-slate-600" title={label}>
            <div className="flex-shrink-0 w-5 h-5 mr-2">{icon}</div>
            <div className="text-sm">
                <span className="font-semibold">{value}</span>
                {unit && <span className="ml-1 text-xs text-slate-500">{unit}</span>}
            </div>
        </div>
    );
};

const FinancialDetail: React.FC<{ value: number | undefined }> = ({ value }) => {
    if (value === undefined || value === null) return null;
    return (
        <div className="col-span-2 flex items-center text-slate-700" title="Valor do Orçamento">
            <FinancialIcon className="flex-shrink-0 w-5 h-5 mr-2 text-green-600" />
            <div className="text-sm">
                <span className="font-semibold">{value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
            </div>
        </div>
    );
};


export const ProjectCard: React.FC<{ project: Project; onEdit: () => void }> = ({ project, onEdit }) => {
  const { 
      status, projectName, clientName, clientPhone, startDate, endDate, files, isSyncedToDrive, 
      projectValue, systemPower,
      panelManufacturer, panelModel, panelQuantity,
      inverterManufacturer, inverterModel, inverterQuantity 
  } = project;
  const style = statusStyles[status];
  const [searchQuery, setSearchQuery] = useState('');
  const [showFiles, setShowFiles] = useState(false);
  const [isZipping, setIsZipping] = useState(false);

  const formatPhoneNumberForWhatsApp = (phone: string): string => {
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length >= 10) {
        return `55${digitsOnly}`;
    }
    return phone; // fallback
  };

  const filteredFiles = useMemo(() => {
    if (!searchQuery) return files;
    return files.filter(file => file.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [files, searchQuery]);

  const panelInfo = [panelManufacturer, panelModel].filter(Boolean).join(' ');
  const inverterInfo = [inverterManufacturer, inverterModel].filter(Boolean).join(' ');

  const handleDownloadAll = async () => {
    if (files.length === 0 || isZipping) return;

    setIsZipping(true);
    try {
        const JSZip = (window as any).JSZip;
        const saveAs = (window as any).saveAs;
        
        if (!JSZip || !saveAs) {
            console.error("JSZip or FileSaver not loaded!");
            alert("Erro: A funcionalidade de download não está disponível.");
            return;
        }

        const zip = new JSZip();

        const filePromises = files.map(async (file) => {
            const response = await fetch(file.url);
            if (!response.ok) {
                console.warn(`Failed to fetch file: ${file.name}, skipping.`);
                return; // Skip failed files instead of throwing
            }
            const blob = await response.blob();
            zip.file(file.name, blob);
        });

        await Promise.all(filePromises);

        const content = await zip.generateAsync({ type: 'blob' });
        const zipFileName = `${clientName.replace(/ /g, '_')}-${projectName.replace(/ /g, '_')}.zip`;
        saveAs(content, zipFileName);

    } catch (error) {
        console.error("Error creating zip file:", error);
        alert("Ocorreu um erro ao baixar os arquivos.");
    } finally {
        setIsZipping(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col flex-grow-0">
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between">
          <div className="flex items-center min-w-0">
            <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full">
              <BuildingIcon className="w-6 h-6 text-blue-700" />
            </div>
            <div className="ml-4 min-w-0">
              <h3 className="text-lg font-bold text-blue-900 truncate" title={projectName}>{projectName}</h3>
              <p className="text-sm text-slate-500 truncate" title={clientName}>Cliente: {clientName}</p>
            </div>
          </div>
          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text} flex-shrink-0 ml-2`}>
            <span className={`w-2 h-2 mr-1.5 rounded-full ${style.dot}`}></span>
            {status.replace('_', ' ')}
          </span>
        </div>

         <div className="mt-4 border-t border-slate-200 pt-4 flex items-center justify-between">
            <span className="text-sm text-slate-600">{clientPhone}</span>
             <a 
                href={`https://wa.me/${formatPhoneNumberForWhatsApp(clientPhone)}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Conversar no WhatsApp"
                className="p-2 rounded-full text-green-600 bg-green-100 hover:bg-green-200 transition-colors"
                onClick={(e) => e.stopPropagation()} // Prevent card click event
            >
                <WhatsAppIcon className="w-5 h-5" />
            </a>
        </div>
        
        <div className="mt-4 border-t border-slate-200 pt-4">
             <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <FinancialDetail value={projectValue} />
                <TechDetail icon={<SunIcon className="text-orange-500" />} label="Potência do Sistema" value={systemPower} unit="kWp" />

                <div className="col-span-2 flex items-start text-slate-600">
                    <SolarPanelIcon className="flex-shrink-0 w-5 h-5 mr-2 text-blue-800 mt-0.5" />
                    <div className="text-sm min-w-0">
                        <p className="font-semibold">{panelQuantity || 'N/A'} Módulos</p>
                        {panelInfo && <p className="text-xs text-slate-500 truncate" title={panelInfo}>{panelInfo}</p>}
                    </div>
                </div>

                <div className="col-span-2 flex items-start text-slate-600">
                    <EnergyIcon className="flex-shrink-0 w-5 h-5 mr-2 text-green-500 mt-0.5" />
                    <div className="text-sm min-w-0">
                        <p className="font-semibold">{inverterQuantity || 'N/A'} Inversor(es)</p>
                        {inverterInfo && <p className="text-xs text-slate-500 truncate" title={inverterInfo}>{inverterInfo}</p>}
                    </div>
                </div>

            </div>
        </div>

        <div className="mt-4 border-t border-slate-200 pt-4">
          <div className="flex justify-between text-sm text-slate-600">
            <div>
              <p className="font-semibold">Início:</p>
              <p>{new Date(startDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">Previsão/Término:</p>
              <p>{endDate ? new Date(endDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : 'A definir'}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-200 pt-4 flex justify-between items-center flex-wrap gap-2">
            <div className="flex items-center gap-4">
                {files.length > 0 ? (
                    <button 
                        onClick={() => setShowFiles(!showFiles)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800"
                    >
                        {showFiles ? 'Ocultar' : `Ver ${files.length} Arquivo(s)`}
                    </button>
                ) : (
                    <div className="text-sm text-slate-400">Nenhum arquivo anexado</div>
                )}
                {files.length > 0 && (
                    <button
                        onClick={handleDownloadAll}
                        disabled={isZipping}
                        className="inline-flex items-center px-2.5 py-1 border border-slate-300 text-xs font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isZipping ? (
                            <>
                                <SpinnerIcon className="w-4 h-4 mr-1.5" />
                                Baixando...
                            </>
                        ) : (
                            <>
                                <DownloadIcon className="w-4 h-4 mr-1.5" />
                                Baixar ZIP
                            </>
                        )}
                    </button>
                )}
            </div>
            {isSyncedToDrive && (
                <div title="Sincronizado com Google Drive" className="flex items-center text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                    <GoogleDriveIcon className="w-4 h-4 mr-1.5 text-gray-600" />
                    <span>Sincronizado</span>
                </div>
            )}
        </div>

        {showFiles && files.length > 0 && (
            <div className="mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                <div className="relative">
                    <input 
                        type="text"
                        placeholder="Pesquisar arquivo..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <SearchIcon className="w-5 h-5 text-slate-400" />
                    </div>
                </div>

                <ul className="mt-3 max-h-40 overflow-y-auto space-y-1">
                    {filteredFiles.length > 0 ? filteredFiles.map(file => (
                        <li key={file.id}>
                           <a
                             href={file.url}
                             target="_blank"
                             rel="noopener noreferrer"
                             className="flex items-center p-2 rounded-md hover:bg-slate-100"
                           >
                               <FileIcon className="w-4 h-4 mr-2 text-slate-500 shrink-0" />
                               <span className="text-sm text-slate-700 truncate" title={file.name}>{file.name}</span>
                           </a>
                        </li>
                    )) : (
                        <li className="text-center text-sm text-slate-500 py-4">
                            Nenhum arquivo encontrado.
                        </li>
                    )}
                </ul>
            </div>
        )}

      </div>
      <div className="bg-slate-50 px-6 py-3 border-t border-slate-200">
        <button
          onClick={onEdit}
          className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <PencilIcon className="w-4 h-4 mr-2" />
          Editar Obra
        </button>
      </div>
    </div>
  );
};
