
import React, { useMemo } from 'react';
import type { Project, Deal, ProjectStatus, SalesStatus } from '../types';
import { statusStyles, salesStatusStyles, PROJECT_STATUS_ORDER, SALES_STATUS_ORDER } from '../constants';
import { BuildingIcon, DollarSignIcon, TrophyIcon, ArrowRightIcon, SolarPanelIcon, EnergyIcon, XCircleIcon } from './IconComponents';

const KpiCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; description: string; }> = ({ title, value, icon, description }) => (
    <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200 flex items-start">
        <div className="flex-shrink-0 bg-blue-100 p-4 rounded-full mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <p className="text-3xl font-bold text-blue-900">{value}</p>
            <p className="text-xs text-slate-400 mt-1">{description}</p>
        </div>
    </div>
);

const ChartBar: React.FC<{ label: string; value: number; maxValue: number; bgColor: string; textColor: string; }> = ({ label, value, maxValue, bgColor, textColor }) => {
    const heightPercentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
    return (
        <div className="flex flex-col items-center flex-1">
            <div className="w-full h-48 flex items-end justify-center">
                <div 
                    className={`w-10 rounded-t-lg transition-all duration-500 ${bgColor}`} 
                    style={{ height: `${heightPercentage}%` }}
                    title={`${value} item(s)`}
                ></div>
            </div>
            <div className={`mt-2 text-xs font-bold text-center ${textColor}`}>{label}</div>
            <div className="text-sm font-black text-slate-700">{value}</div>
        </div>
    );
};

export const Dashboard: React.FC<{ projects: Project[], deals: Deal[] }> = ({ projects, deals }) => {
    
    const kpiData = useMemo(() => {
        const obrasAtivas = projects.filter(p => p.status !== 'HOMOLOGADA').length;
        const valorEmNegociacao = deals
            .filter(d => d.status === 'NEGOCIACAO' || d.status === 'PROPOSTA')
            .reduce((sum, d) => sum + (d.dealValue || 0), 0);
        
        const dealsPerdidos = deals.filter(d => d.status === 'PERDIDO').length;
        const totalOportunidades = projects.length + dealsPerdidos;
        const taxaConversao = totalOportunidades > 0 ? ((projects.length / totalOportunidades) * 100).toFixed(0) : 0;

        const totalPanelsSold = projects.reduce((sum, p) => sum + (p.panelQuantity || 0), 0);
        const totalInvertersSold = projects.reduce((sum, p) => sum + (p.inverterQuantity || 0), 0);
        
        const valorObrasGanha = projects.reduce((sum, p) => sum + (p.projectValue || 0), 0);
        const valorObrasPerdida = deals.filter(d => d.status === 'PERDIDO').reduce((sum, d) => sum + (d.dealValue || 0), 0);

        return { obrasAtivas, valorEmNegociacao, taxaConversao, totalPanelsSold, totalInvertersSold, valorObrasGanha, valorObrasPerdida };
    }, [projects, deals]);

    const projectsByStatus = useMemo(() => {
        return PROJECT_STATUS_ORDER.map(status => ({
            status,
            count: projects.filter(p => p.status === status).length,
        }));
    }, [projects]);
    
    const maxProjectCount = Math.max(...projectsByStatus.map(p => p.count), 1);

    const dealsByStatus = useMemo(() => {
        // We only care about the main funnel stages, not 'PERDIDO' for the visual chart
        const funnelStages: SalesStatus[] = ['LEAD', 'PROPOSTA', 'NEGOCIACAO'];
        return funnelStages.map(status => ({
            status,
            count: deals.filter(d => d.status === status).length,
        }));
    }, [deals]);

    const maxDealCount = Math.max(...dealsByStatus.map(d => d.count), 1);

    const recentActivities = useMemo(() => {
        const recentProjects = projects.slice(0, 2).map(p => ({ type: 'Obra Ganha', name: p.projectName, date: p.startDate }));
        const recentDeals = deals.slice(0, 3).map(d => ({ type: 'Novo Lead', name: d.projectName, date: d.creationDate }));
        return [...recentProjects, ...recentDeals].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);
    }, [projects, deals]);

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <KpiCard 
                    title="Obras Ativas" 
                    value={kpiData.obrasAtivas}
                    icon={<BuildingIcon className="w-6 h-6 text-blue-700" />}
                    description="Projetos em andamento"
                />
                <KpiCard 
                    title="Valor em Negociação" 
                    value={kpiData.valorEmNegociacao.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })}
                    icon={<DollarSignIcon className="w-6 h-6 text-green-700" />}
                    description="Soma de propostas e negociações"
                />
                <KpiCard 
                    title="Valor Obras Ganhas" 
                    value={kpiData.valorObrasGanha.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })}
                    icon={<TrophyIcon className="w-6 h-6 text-green-700" />}
                    description="Soma de todas as obras ganhas"
                />
                <KpiCard 
                    title="Valor Perdido" 
                    value={kpiData.valorObrasPerdida.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 })}
                    icon={<XCircleIcon className="w-6 h-6 text-red-700" />}
                    description="Soma de negócios perdidos"
                />
                <KpiCard 
                    title="Taxa de Conversão" 
                    value={`${kpiData.taxaConversao}%`}
                    icon={<TrophyIcon className="w-6 h-6 text-yellow-700" />}
                    description="De leads para obras ganhas"
                />
                <KpiCard 
                    title="Módulos Vendidos" 
                    value={kpiData.totalPanelsSold}
                    icon={<SolarPanelIcon className="w-6 h-6 text-slate-700" />}
                    description="Total de painéis em obras ganhas"
                />
                <KpiCard 
                    title="Inversores Vendidos" 
                    value={kpiData.totalInvertersSold}
                    icon={<EnergyIcon className="w-6 h-6 text-orange-700" />}
                    description="Total de inversores em obras ganhas"
                />
            </div>
            
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
                    <h3 className="font-bold text-blue-900 mb-4">Projetos por Status</h3>
                    <div className="flex items-end justify-around gap-4 h-56 pt-4">
                       {projectsByStatus.map(({ status, count }) => (
                           <ChartBar 
                                key={status}
                                label={status.replace('_', ' ')}
                                value={count}
                                maxValue={maxProjectCount}
                                bgColor={statusStyles[status].dot}
                                textColor={statusStyles[status].text}
                           />
                       ))}
                    </div>
                </div>
                 <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
                    <h3 className="font-bold text-blue-900 mb-4">Funil de Vendas</h3>
                    <div className="flex items-end justify-around gap-4 h-56 pt-4">
                       {dealsByStatus.map(({ status, count }) => (
                           <ChartBar 
                                key={status}
                                label={status}
                                value={count}
                                maxValue={maxDealCount}
                                bgColor={salesStatusStyles[status].dot}
                                textColor={salesStatusStyles[status].text}
                           />
                       ))}
                    </div>
                </div>
            </div>

            {/* Recent Activities */}
            <div className="bg-white p-6 rounded-xl shadow-md border border-slate-200">
                <h3 className="font-bold text-blue-900 mb-4">Atividades Recentes</h3>
                <ul className="divide-y divide-slate-200">
                    {recentActivities.map((activity, index) => (
                         <li key={index} className="py-3 flex items-center justify-between">
                            <div className="flex items-center">
                                <div className={`flex items-center justify-center w-8 h-8 rounded-full mr-3 ${activity.type === 'Obra Ganha' ? 'bg-green-100' : 'bg-purple-100'}`}>
                                    {activity.type === 'Obra Ganha' ? <TrophyIcon className="w-4 h-4 text-green-600"/> : <ArrowRightIcon className="w-4 h-4 text-purple-600"/>}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-800">{activity.type}: <span className="font-bold">{activity.name}</span></p>
                                    <p className="text-xs text-slate-500">{new Date(activity.date).toLocaleDateString('pt-BR', {day: '2-digit', month: 'long', year: 'numeric'})}</p>
                                </div>
                            </div>
                        </li>
                    ))}
                    {recentActivities.length === 0 && <p className="text-sm text-slate-500 text-center py-4">Nenhuma atividade recente.</p>}
                </ul>
            </div>
        </div>
    );
};