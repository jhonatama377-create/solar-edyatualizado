
import React from 'react';
import type { AdminView, Notification } from '../types';
import { NotificationBell } from './NotificationBell';
import { MenuIcon } from './IconComponents';

interface HeaderProps {
    activeView: AdminView;
    notifications: Notification[];
    onMarkAsRead: (id: string) => void;
    onMarkAllAsRead: () => void;
    onClearAll: () => void;
    onMenuToggle: () => void;
}

const viewTitles: Record<AdminView, string> = {
    'dashboard': 'Dashboard',
    'projects': 'Gerenciamento de Obras',
    'register': 'Cadastro de Lead',
    'projects-table': 'Tabela de Obras',
    'sales-crm': 'CRM de Vendas',
    'inspection': 'Portal de Vistoria',
    'agenda': 'Agenda'
};

export const Header: React.FC<HeaderProps> = ({ activeView, notifications, onMarkAsRead, onMarkAllAsRead, onClearAll, onMenuToggle }) => {
    return (
        <header className="flex-shrink-0 bg-white/80 backdrop-blur-sm border-b border-slate-200 p-4 sm:p-6 flex justify-between items-center sticky top-0 z-20">
            <div className="flex items-center">
                <button
                    onClick={onMenuToggle}
                    className="md:hidden p-2 -ml-2 mr-2 rounded-full text-slate-500 hover:bg-slate-100"
                    aria-label="Abrir menu"
                >
                    <MenuIcon className="w-6 h-6"/>
                </button>
                <h1 className="text-xl sm:text-2xl font-bold text-blue-900">{viewTitles[activeView]}</h1>
            </div>
            <div className="flex items-center">
                <NotificationBell 
                    notifications={notifications}
                    onMarkAsRead={onMarkAsRead}
                    onMarkAllAsRead={onMarkAllAsRead}
                    onClearAll={onClearAll}
                />
            </div>
        </header>
    );
};
