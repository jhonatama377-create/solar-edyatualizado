
import React, { useMemo } from 'react';
import type { Project, InspectionFile } from '../types';
import { UploadIcon, BuildingIcon, FileIcon, PhotoIcon } from './IconComponents';

interface FilePreviewCardProps {
    file: InspectionFile;
}

const FilePreviewCard: React.FC<FilePreviewCardProps> = ({ file }) => {
    return (
        <a href={file.url} target="_blank" rel="noopener noreferrer" className="block group">
            <div className="relative aspect-square w-full bg-slate-100 rounded-lg overflow-hidden flex items-center justify-center border border-slate-200">
                {file.type.startsWith('image/') ? (
                    <img src={file.url} alt={file.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                ) : (
                    <FileIcon className="w-12 h-12 text-slate-400" />
                )}
                 <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300"></div>
            </div>
            <p className="mt-2 text-xs text-slate-700 font-medium truncate" title={file.name}>{file.name}</p>
        </a>
    );
};

interface ProjectInspectionHistoryProps {
  project: Project;
  onBack: () => void;
  onAddFiles: () => void;
}

export const ProjectInspectionHistory: React.FC<ProjectInspectionHistoryProps> = ({ project, onBack, onAddFiles }) => {

    const filesByDate = useMemo(() => {
        return project.files.reduce((acc, file) => {
            const date = new Date(file.uploadDate).toLocaleDateString('pt-BR', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            if (!acc[date]) {
                acc[date] = [];
            }
            acc[date].push(file);
            return acc;
        }, {} as Record<string, InspectionFile[]>);
    }, [project.files]);

    const sortedDates = useMemo(() => {
        return Object.keys(filesByDate).sort((a, b) => {
            const dateA = a.split('/').reverse().join('-');
            const dateB = b.split('/').reverse().join('-');
            return new Date(dateB).getTime() - new Date(dateA).getTime();
        });
    }, [filesByDate]);


    return (
    <div className="flex flex-col h-full">
        <div className="p-6 bg-white rounded-xl shadow-md border border-slate-200 mb-6 flex-shrink-0">
            <div className="flex justify-between items-start">
                <div>
                     <div className="flex items-center text-sm text-slate-500 mb-2">
                        <button onClick={onBack} className="hover:underline">&larr; Voltar para a Lista de Obras</button>
                     </div>
                     <div className="flex items-center">
                        <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full mr-4">
                            <BuildingIcon className="w-6 h-6 text-blue-700"/>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-blue-900">{project.projectName}</h1>
                            <p className="text-slate-600">Cliente: {project.clientName}</p>
                        </div>
                     </div>
                </div>
                <button
                    onClick={onAddFiles}
                    className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    <UploadIcon className="w-5 h-5 mr-2 -ml-1" />
                    Adicionar Vistoria
                </button>
            </div>
        </div>

        <div className="flex-grow overflow-y-auto bg-white rounded-xl shadow-md border border-slate-200 p-6">
            {sortedDates.length > 0 ? (
                <div className="space-y-8">
                    {sortedDates.map(date => (
                        <div key={date}>
                            <h2 className="text-lg font-semibold text-slate-800 pb-2 border-b border-slate-200 mb-4">{date}</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                               {filesByDate[date].map(file => (
                                   <FilePreviewCard key={file.id} file={file} />
                               ))}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                    <PhotoIcon className="w-16 h-16 text-slate-300 mb-4"/>
                    <h2 className="text-xl font-semibold text-slate-700">Nenhum Arquivo de Vistoria</h2>
                    <p className="text-slate-500 mt-2">Clique em "Adicionar Vistoria" para enviar as primeiras fotos ou documentos.</p>
                </div>
            )}
        </div>
    </div>
    );
};
