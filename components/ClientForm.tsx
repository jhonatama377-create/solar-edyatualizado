
import React, { useState, useCallback } from 'react';
import type { ManualSyncData } from '../App';
import { UploadIcon, TrashIcon, SpinnerIcon } from './IconComponents';

interface ClientFormProps {
  onAddLead: (data: ManualSyncData) => Promise<void>;
}

const FileInput: React.FC<{
    id: string;
    label: string;
    accept: string;
    icon: React.ReactNode;
    helperText: string;
    onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}> = ({ id, label, accept, icon, helperText, onFileChange }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <label htmlFor={id} className="relative flex flex-col items-center justify-center w-full h-32 px-4 transition bg-white border-2 border-slate-300 border-dashed rounded-md appearance-none cursor-pointer hover:border-blue-500 focus:outline-none">
            {icon}
            <span className="mt-2 text-sm text-slate-600">
                <span className="font-semibold text-blue-600">Clique para enviar</span> ou arraste e solte
            </span>
            <span className="text-xs text-slate-500">{helperText}</span>
            <input id={id} accept={accept} type="file" multiple className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={onFileChange} />
        </label>
    </div>
);

const FilePill: React.FC<{ file: File; onRemove: () => void }> = ({ file, onRemove }) => (
    <div className="flex items-center justify-between bg-slate-100 text-slate-800 text-sm font-medium pl-3 pr-2 py-1 rounded-full">
        <span className="truncate max-w-xs">{file.name}</span>
        <button type="button" onClick={onRemove} className="ml-2 text-slate-500 hover:text-red-600">
            <TrashIcon className="w-4 h-4" />
        </button>
    </div>
);

interface FormData {
    clientName: string;
    projectName: string;
    email: string;
    phone: string;
    projectValue: number | '';
    files: File[];
    systemPower: number | '';
    panelManufacturer: string;
    panelModel: string;
    panelQuantity: number | '';
    inverterManufacturer: string;
    inverterModel: string;
    inverterQuantity: number | '';
    estimatedGeneration: number | '';
}

const initialFormData: FormData = {
    clientName: '',
    projectName: '',
    email: '',
    phone: '',
    projectValue: '',
    files: [],
    systemPower: '',
    panelManufacturer: '',
    panelModel: '',
    panelQuantity: '',
    inverterManufacturer: '',
    inverterModel: '',
    inverterQuantity: '',
    estimatedGeneration: '',
};

export const ClientForm: React.FC<ClientFormProps> = ({ onAddLead }) => {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value, type } = e.target;
      setFormData(prev => ({ ...prev, [name]: type === 'number' ? (value === '' ? '' : parseFloat(value)) : value }));
  };
    
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFormData(prev => ({...prev, files: [...prev.files, ...Array.from(event.target.files!)] }));
    }
  }, []);
    
  const removeFile = (index: number) => {
    setFormData(prev => ({...prev, files: prev.files.filter((_, i) => i !== index)}));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isFormInvalid) return;

    setIsSubmitting(true);
    try {
        await onAddLead({
            ...formData,
            projectValue: formData.projectValue !== '' ? Number(formData.projectValue) : undefined,
            systemPower: formData.systemPower !== '' ? Number(formData.systemPower) : undefined,
            panelQuantity: formData.panelQuantity !== '' ? Number(formData.panelQuantity) : undefined,
            inverterQuantity: formData.inverterQuantity !== '' ? Number(formData.inverterQuantity) : undefined,
            estimatedGeneration: formData.estimatedGeneration !== '' ? Number(formData.estimatedGeneration) : undefined,
        });
        setFormData(initialFormData); // Reset form on success
    } catch (error) {
        console.error("Failed to add lead:", error);
        // An error toast would be shown by the App component
    } finally {
        setIsSubmitting(false);
    }
  };

  const isFormInvalid = !formData.clientName || !formData.email || !formData.phone || !formData.projectName || isSubmitting;

  return (
    <div className="max-w-4xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-md border border-slate-200">
            <div className="p-4 border border-slate-200 rounded-lg">
                <h3 className="font-semibold text-slate-800 mb-3">Informações Gerais</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="clientName" className="block text-sm font-medium text-slate-700">Nome do Cliente/Lead</label>
                        <input type="text" id="clientName" name="clientName" value={formData.clientName} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                     <div>
                        <label htmlFor="projectName" className="block text-sm font-medium text-slate-700">Nome da Oportunidade/Obra</label>
                        <input type="text" id="projectName" name="projectName" value={formData.projectName} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                     <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700">Telefone</label>
                        <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                     <div className="md:col-span-2">
                        <label htmlFor="projectValue" className="block text-sm font-medium text-slate-700">Valor da Proposta (R$)</label>
                        <input type="number" id="projectValue" name="projectValue" value={formData.projectValue} onChange={handleInputChange} placeholder="Ex: 25000" className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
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
                            <input type="text" id="panelManufacturer" name="panelManufacturer" value={formData.panelManufacturer} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="panelModel" className="block text-sm font-medium text-slate-700">Modelo</label>
                            <input type="text" id="panelModel" name="panelModel" value={formData.panelModel} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="panelQuantity" className="block text-sm font-medium text-slate-700">Quantidade</label>
                            <input type="number" id="panelQuantity" name="panelQuantity" value={formData.panelQuantity} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                    </div>
                </fieldset>

                <fieldset className="border border-slate-300 rounded-lg p-4">
                    <legend className="px-2 text-sm font-semibold text-slate-600">Inversor</legend>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label htmlFor="inverterManufacturer" className="block text-sm font-medium text-slate-700">Fabricante</label>
                            <input type="text" id="inverterManufacturer" name="inverterManufacturer" value={formData.inverterManufacturer} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                        <div>
                            <label htmlFor="inverterModel" className="block text-sm font-medium text-slate-700">Modelo</label>
                            <input type="text" id="inverterModel" name="inverterModel" value={formData.inverterModel} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                         <div>
                            <label htmlFor="inverterQuantity" className="block text-sm font-medium text-slate-700">Quantidade</label>
                            <input type="number" id="inverterQuantity" name="inverterQuantity" value={formData.inverterQuantity} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                        </div>
                    </div>
                </fieldset>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div>
                        <label htmlFor="systemPower" className="block text-sm font-medium text-slate-700">Potência do Sistema (kWp)</label>
                        <input type="number" step="0.1" id="systemPower" name="systemPower" value={formData.systemPower} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                    <div>
                        <label htmlFor="estimatedGeneration" className="block text-sm font-medium text-slate-700">Geração Estimada (kWh/mês)</label>
                        <input type="number" id="estimatedGeneration" name="estimatedGeneration" value={formData.estimatedGeneration} onChange={handleInputChange} className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
                    </div>
                </div>
            </div>

            <div>
                <FileInput 
                    id="files" 
                    label="Anexar Arquivos (Fotos, Vídeos, PDF)" 
                    accept="image/*,video/*,.pdf" 
                    icon={<UploadIcon className="w-10 h-10 text-slate-400" />} 
                    onFileChange={handleFileChange} 
                    helperText="PNG, JPG, MP4, PDF, etc."
                />
            </div>

            {formData.files.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-slate-700">Arquivos selecionados:</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.files.map((file, index) => <FilePill key={index} file={file} onRemove={() => removeFile(index)} />)}
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4 border-t border-slate-200">
                <button 
                    type="submit" 
                    disabled={isFormInvalid}
                    className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {isSubmitting ? <SpinnerIcon className="w-5 h-5 mr-3 -ml-1" /> : <UploadIcon className="w-5 h-5 mr-3 -ml-1" />}
                    {isSubmitting ? 'Salvando...' : 'Salvar Novo Lead'}
                </button>
            </div>
        </form>
    </div>
  );
};
