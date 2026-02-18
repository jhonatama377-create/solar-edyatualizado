
import React, { useState, useMemo } from 'react';
import type { Project } from '../types';
import { statusStyles, PROJECT_STATUS_ORDER } from '../constants';
import { PencilIcon, SearchIcon, WhatsAppIcon } from './IconComponents';

const SortableHeader: React.FC<{
    label: string;
    sortKey: keyof Project;
    sortConfig: { key: keyof Project; direction: 'ascending' | 'descending' } | null;
    requestSort: (key: keyof Project) => void;
    className?: string;
}> = ({ label, sortKey, sortConfig, requestSort, className = '' }) => {
    const isSorted = sortConfig?.key === sortKey;
    const directionIcon = isSorted ? (sortConfig.direction === 'ascending' ? '▲' : '▼') : '';

    return (
        <th scope="col" className={`px-6 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider cursor-pointer ${className}`} onClick={() => requestSort(sortKey)}>
            <div className="flex items-center">
                <span>{label}</span>
                <span className="ml-2 w-4">{directionIcon}</span>
            </div>
        </th>
    );
};

export const ProjectTableView: React.FC<{ projects: Project[], onEditProject: (project: Project) => void }> = ({ projects, onEditProject }) => {
    const [filterText, setFilterText] = useState('');
    const [sortConfig, setSortConfig] = useState<{ key: keyof Project; direction: 'ascending' | 'descending' } | null>({ key: 'clientName', direction: 'ascending' });

    const requestSort = (key: keyof Project) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const formatPhoneNumberForWhatsApp = (phone: string): string => {
        const digitsOnly = phone.replace(/\D/g, '');
        if (digitsOnly.length >= 10) {
            return `55${digitsOnly}`;
        }
        return phone; // fallback
    };

    const filteredAndSortedProjects = useMemo(() => {
        let sortableItems = [...projects].filter(p =>
            p.clientName.toLowerCase().includes(filterText.toLowerCase()) ||
            p.projectName.toLowerCase().includes(filterText.toLowerCase())
        );

        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                const aValue = a[sortConfig.key];
                const bValue = b[sortConfig.key];

                if (aValue === undefined || aValue === null) return 1;
                if (bValue === undefined || bValue === null) return -1;
                
                if (sortConfig.key === 'status') {
                   const aIndex = PROJECT_STATUS_ORDER.indexOf(a.status);
                   const bIndex = PROJECT_STATUS_ORDER.indexOf(b.status);
                    if (aIndex < bIndex) {
                        return sortConfig.direction === 'ascending' ? -1 : 1;
                    }
                    if (aIndex > bIndex) {
                        return sortConfig.direction === 'ascending' ? 1 : -1;
                    }
                    return 0;
                }

                if (aValue < bValue) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (aValue > bValue) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }

        return sortableItems;
    }, [projects, filterText, sortConfig]);

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <div className="bg-white rounded-xl shadow-md border border-slate-200 mb-6 p-4 flex justify-end items-center flex-shrink-0">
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

            <div className="flex-grow overflow-y-auto bg-white rounded-xl shadow-md border border-slate-200">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50 sticky top-0 z-10">
                            <tr>
                                <SortableHeader label="Cliente" sortKey="clientName" sortConfig={sortConfig} requestSort={requestSort} />
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">Obra</th>
                                <SortableHeader label="Valor" sortKey="projectValue" sortConfig={sortConfig} requestSort={requestSort} />
                                <SortableHeader label="Status" sortKey="status" sortConfig={sortConfig} requestSort={requestSort} />
                                <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">Datas</th>
                                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Ações</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {filteredAndSortedProjects.map(project => {
                                const style = statusStyles[project.status];
                                return (
                                    <tr key={project.id} className="hover:bg-slate-50 transition-colors duration-150">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-slate-900">{project.clientName}</div>
                                            <div className="text-sm text-slate-500">{project.clientEmail}</div>
                                            <div className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                                                <span>{project.clientPhone}</span>
                                                <a 
                                                    href={`https://wa.me/${formatPhoneNumberForWhatsApp(project.clientPhone)}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    title="Conversar no WhatsApp"
                                                    className="text-green-600 hover:text-green-800"
                                                >
                                                    <WhatsAppIcon className="w-4 h-4" />
                                                </a>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-slate-900">{project.projectName}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-800">
                                            {project.projectValue ? project.projectValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style.bg} ${style.text}`}>
                                                <span className={`w-2 h-2 mr-1.5 rounded-full ${style.dot}`}></span>
                                                {project.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                                            <div>Início: {new Date(project.startDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' })}</div>
                                            <div>Término: {project.endDate ? new Date(project.endDate).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : 'A definir'}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => onEditProject(project)} className="text-blue-600 hover:text-blue-900 flex items-center gap-1">
                                                <PencilIcon className="w-4 h-4" />
                                                Editar
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                             {filteredAndSortedProjects.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="text-center text-slate-500 py-10">
                                        Nenhum projeto encontrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
