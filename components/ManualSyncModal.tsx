
import React, { useState, useCallback } from 'react';
import type { ManualSyncData } from '../App';
import { GoogleDriveIcon, ClipboardCopyIcon, DownloadIcon, SpinnerIcon, CheckCircleIcon } from './IconComponents';

// Declarations for JSZip and FileSaver, which are loaded from CDN
declare const JSZip: any;
declare const saveAs: any;

interface ManualSyncModalProps {
    syncData: ManualSyncData;
    onDone: (clientData: ManualSyncData) => void;
}

export const ManualSyncModal: React.FC<ManualSyncModalProps> = ({ syncData, onDone }) => {
    const { clientName, projectName, files } = syncData;
    const [isZipping, setIsZipping] = useState(false);
    const [copySuccess, setCopySuccess] = useState(false);

    const folderName = `${clientName} - ${projectName}`;
    const zipFileName = `${clientName.replace(/ /g, '_')}-${projectName.replace(/ /g, '_')}.zip`;

    const handleCopy = useCallback(() => {
        navigator.clipboard.writeText(folderName).then(() => {
            setCopySuccess(true);
            setTimeout(() => setCopySuccess(false), 2000);
        });
    }, [folderName]);

    const handleDownload = useCallback(async () => {
        if (files.length === 0) return;
        setIsZipping(true);
        try {
            const zip = new JSZip();
            files.forEach(file => {
                zip.file(file.name, file);
            });
            const content = await zip.generateAsync({ type: 'blob' });
            saveAs(content, zipFileName);
        } catch (error) {
            console.error("Error creating zip file:", error);
            alert("Ocorreu um erro ao gerar o pacote de arquivos.");
        } finally {
            setIsZipping(false);
        }
    }, [files, zipFileName]);

    const handleDone = () => {
        onDone(syncData);
    };

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
            aria-labelledby="manual-sync-title"
            role="dialog"
            aria-modal="true"
        >
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-transform duration-300 scale-100">
                <div className="flex items-center justify-start p-6 border-b border-slate-200">
                    <GoogleDriveIcon className="w-7 h-7 text-blue-800 mr-3" />
                    <h2 id="manual-sync-title" className="text-xl font-bold text-blue-900">Assistente de Sincronização Manual</h2>
                </div>

                <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600">Siga os passos abaixo para organizar os arquivos no Google Drive e finalizar o cadastro.</p>
                    
                    <div className="space-y-3 p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="flex items-center">
                            <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white font-bold rounded-full text-sm mr-3">1</span>
                            <div className="flex-1">
                                <p className="font-semibold text-slate-800">Copie o nome da pasta</p>
                                <div className="flex items-center mt-1 gap-2">
                                    <input type="text" readOnly value={folderName} className="flex-grow w-full px-2 py-1 bg-white border border-slate-300 rounded-md shadow-sm text-sm" />
                                    <button onClick={handleCopy} className="p-2 bg-slate-200 hover:bg-slate-300 rounded-md transition-colors">
                                        {copySuccess ? <CheckCircleIcon className="w-5 h-5 text-green-600" /> : <ClipboardCopyIcon className="w-5 h-5 text-slate-700" />}
                                    </button>
                                </div>
                                <p className="text-xs text-slate-500 mt-1">Crie uma nova pasta no seu Google Drive e cole este nome.</p>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <span className="flex items-center justify-center w-6 h-6 bg-blue-600 text-white font-bold rounded-full text-sm mr-3">2</span>
                            <div className="flex-1">
                                <p className="font-semibold text-slate-800">Baixe o pacote de arquivos</p>
                                <button
                                    onClick={handleDownload}
                                    disabled={isZipping || files.length === 0}
                                    className="w-full mt-1 inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400"
                                >
                                    {isZipping ? <SpinnerIcon className="w-5 h-5 mr-2" /> : <DownloadIcon className="w-5 h-5 mr-2" />}
                                    {isZipping ? 'Compactando...' : `Baixar Pacote (.zip)`}
                                </button>
                                <p className="text-xs text-slate-500 mt-1">Arraste o arquivo .zip baixado para a pasta que você criou no Drive.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end items-center p-6 bg-slate-50 border-t border-slate-200 rounded-b-xl">
                    <button
                        onClick={handleDone}
                        className="px-6 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-md shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                    >
                        Concluir e Salvar Lead
                    </button>
                </div>
            </div>
        </div>
    );
};