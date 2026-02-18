
import React, { useState, useCallback, useEffect } from 'react';
import type { Project } from '../types';
import { XIcon, UploadIcon, TrashIcon, SpinnerIcon, FileIcon, PhotoIcon } from './IconComponents';

interface UploadModalProps {
  project: Project;
  onClose: () => void;
  onUpload: (projectId: string, files: File[]) => void;
}

const FilePreviewPill: React.FC<{ file: File; onRemove: () => void }> = ({ file, onRemove }) => (
    <div className="flex items-center justify-between bg-slate-100 p-2 rounded-lg">
        <div className="flex items-center min-w-0">
            {file.type.startsWith('image/') ? <PhotoIcon className="w-5 h-5 mr-2 text-slate-500 shrink-0"/> : <FileIcon className="w-5 h-5 mr-2 text-slate-500 shrink-0"/>}
            <span className="text-sm text-slate-800 truncate" title={file.name}>{file.name}</span>
        </div>
        <button type="button" onClick={onRemove} className="ml-2 text-slate-500 hover:text-red-600 shrink-0">
            <TrashIcon className="w-4 h-4" />
        </button>
    </div>
);

export const UploadModal: React.FC<UploadModalProps> = ({ project, onClose, onUpload }) => {
  const [stagedFiles, setStagedFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const handleFileChange = (files: FileList | null) => {
    if (files) {
      setStagedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };
  
  const handleDragEvents = (e: React.DragEvent<HTMLLabelElement>, over: boolean) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(over);
  }

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    handleDragEvents(e, false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileChange(files);
    }
  };

  const removeFile = (index: number) => {
    setStagedFiles(prev => prev.filter((_, i) => i !== index));
  };
  
  const handleUploadClick = () => {
      setIsUploading(true);
      // Simulate upload time
      setTimeout(() => {
          onUpload(project.id, stagedFiles);
          // onClose() will be called from the parent component after state update
      }, 1000);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
      aria-labelledby="upload-modal-title" role="dialog" aria-modal="true"
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-transform duration-300 scale-100 flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between p-6 border-b border-slate-200">
          <div>
            <h2 id="upload-modal-title" className="text-xl font-bold text-blue-900">Anexar Arquivos</h2>
            <p className="text-sm text-slate-600">Obra: {project.projectName}</p>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-slate-500 hover:bg-slate-100">
            <XIcon className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 space-y-4 overflow-y-auto">
            <label 
                htmlFor="file-upload" 
                className={`relative flex flex-col items-center justify-center w-full h-48 px-4 transition-colors bg-white border-2 border-slate-300 border-dashed rounded-md appearance-none cursor-pointer focus:outline-none ${isDragOver ? 'border-blue-500 bg-blue-50' : 'hover:border-blue-400'}`}
                onDragOver={(e) => handleDragEvents(e, true)}
                onDragLeave={(e) => handleDragEvents(e, false)}
                onDrop={handleDrop}
            >
                <UploadIcon className="w-10 h-10 text-slate-400" />
                <span className="mt-2 text-sm text-slate-600">
                    <span className="font-semibold text-blue-600">Clique para enviar</span> ou arraste e solte
                </span>
                <span className="text-xs text-slate-500">Fotos e vídeos da vistoria</span>
                <input id="file-upload" accept="image/*,video/*" type="file" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={(e) => handleFileChange(e.target.files)} />
            </label>

            {stagedFiles.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-slate-700 mb-2">Arquivos para enviar:</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {stagedFiles.map((file, index) => (
                    <FilePreviewPill key={`${file.name}-${index}`} file={file} onRemove={() => removeFile(index)} />
                  ))}
                </div>
              </div>
            )}
        </div>
        
        <div className="flex justify-end items-center p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl space-x-3">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md hover:bg-slate-50">
            Cancelar
          </button>
          <button
            onClick={handleUploadClick}
            disabled={stagedFiles.length === 0 || isUploading}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md shadow-sm hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed inline-flex items-center"
          >
            {isUploading ? <SpinnerIcon className="w-5 h-5 mr-2" /> : <UploadIcon className="w-5 h-5 mr-2" />}
            {isUploading ? 'Enviando...' : `Anexar ${stagedFiles.length} Arquivo(s)`}
          </button>
        </div>
      </div>
    </div>
  );
};
