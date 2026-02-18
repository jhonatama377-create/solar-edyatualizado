
import React from 'react';
import { Logo } from './Logo';
import { BuildingIcon, UserPlusIcon, CrmIcon, DollarSignIcon, CameraIcon, LogoutIcon, DashboardIcon, CalendarIcon } from './IconComponents';
import type { AdminView } from '../types';

interface SidebarProps {
  activeView: AdminView;
  setActiveView: (view: AdminView) => void;
  onLogout: () => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  const baseClasses = 'flex items-center w-full px-4 py-3 text-sm font-medium transition-all duration-200 ease-in-out rounded-lg';
  const activeClasses = 'bg-white text-blue-900 shadow-lg font-semibold';
  const inactiveClasses = 'text-blue-200 hover:bg-blue-700 hover:text-white';

  return (
    <li>
      <button onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
        {icon}
        <span className="ml-3">{label}</span>
      </button>
    </li>
  );
};

export const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, onLogout }) => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-blue-900 border-r border-blue-800 shadow-sm">
      <div className="px-8 py-4 border-b border-blue-800">
        <Logo textColor="white" />
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          <NavItem
            icon={<DashboardIcon className="w-5 h-5" />}
            label="Dashboard"
            isActive={activeView === 'dashboard'}
            onClick={() => setActiveView('dashboard')}
          />
          <NavItem
            icon={<CalendarIcon className="w-5 h-5" />}
            label="Agenda"
            isActive={activeView === 'agenda'}
            onClick={() => setActiveView('agenda')}
          />
          <NavItem
            icon={<BuildingIcon className="w-5 h-5" />}
            label="Gerenciar Obras"
            isActive={activeView === 'projects'}
            onClick={() => setActiveView('projects')}
          />
          <NavItem
            icon={<DollarSignIcon className="w-5 h-5" />}
            label="CRM de Vendas"
            isActive={activeView === 'sales-crm'}
            onClick={() => setActiveView('sales-crm')}
          />
           <NavItem
            icon={<CrmIcon className="w-5 h-5" />}
            label="Tabela de Obras"
            isActive={activeView === 'projects-table'}
            onClick={() => setActiveView('projects-table')}
          />
          <NavItem
            icon={<UserPlusIcon className="w-5 h-5" />}
            label="Cadastrar Lead"
            isActive={activeView === 'register'}
            onClick={() => setActiveView('register')}
          />
           <NavItem
            icon={<CameraIcon className="w-5 h-5" />}
            label="Vistoria"
            isActive={activeView === 'inspection'}
            onClick={() => setActiveView('inspection')}
          />
        </ul>
      </nav>
      <div className="px-4 py-4">
        <button
            onClick={onLogout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-blue-200 hover:bg-red-500 hover:text-white rounded-lg transition-colors"
        >
            <LogoutIcon className="w-5 h-5" />
            <span className="ml-3">Sair</span>
        </button>
      </div>
      <div className="px-6 py-4 text-center text-xs text-blue-400">
        <p>&copy; {new Date().getFullYear()} Solar Edy</p>
        <p>Todos os direitos reservados.</p>
      </div>
    </aside>
  );
};
