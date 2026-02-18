
import React from 'react';
import { Logo } from './Logo';
import { BuildingIcon, UserPlusIcon, CrmIcon, DollarSignIcon, CameraIcon, LogoutIcon, DashboardIcon, CalendarIcon, XIcon } from './IconComponents';
import type { AdminView } from '../types';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeView: AdminView;
  setActiveView: (view: AdminView) => void;
  onLogout: () => void;
}

const MobileNavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  const baseClasses = 'flex items-center w-full px-4 py-3 text-base font-medium transition-all duration-200 ease-in-out rounded-lg';
  const activeClasses = 'bg-white text-blue-900 shadow-lg font-semibold';
  const inactiveClasses = 'text-blue-200 hover:bg-blue-700 hover:text-white';

  return (
    <li>
      <button onClick={onClick} className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}>
        {icon}
        <span className="ml-4">{label}</span>
      </button>
    </li>
  );
};

export const MobileSidebar: React.FC<MobileSidebarProps> = ({ isOpen, onClose, activeView, setActiveView, onLogout }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300 md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      ></div>

      {/* Sidebar Panel */}
      <aside 
        className={`fixed top-0 left-0 h-full w-64 bg-blue-900 shadow-xl z-40 transform transition-transform duration-300 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between px-6 py-4 border-b border-blue-800">
                <div className="w-32">
                    <Logo textColor="white" />
                </div>
                <button onClick={onClose} className="p-2 text-blue-300 rounded-full hover:bg-blue-700 hover:text-white">
                    <XIcon className="w-6 h-6"/>
                </button>
            </div>
            <nav className="flex-1 px-4 py-6">
                <ul className="space-y-2">
                <MobileNavItem
                    icon={<DashboardIcon className="w-6 h-6" />}
                    label="Dashboard"
                    isActive={activeView === 'dashboard'}
                    onClick={() => setActiveView('dashboard')}
                />
                <MobileNavItem
                    icon={<CalendarIcon className="w-6 h-6" />}
                    label="Agenda"
                    isActive={activeView === 'agenda'}
                    onClick={() => setActiveView('agenda')}
                />
                <MobileNavItem
                    icon={<BuildingIcon className="w-6 h-6" />}
                    label="Gerenciar Obras"
                    isActive={activeView === 'projects'}
                    onClick={() => setActiveView('projects')}
                />
                <MobileNavItem
                    icon={<DollarSignIcon className="w-6 h-6" />}
                    label="CRM de Vendas"
                    isActive={activeView === 'sales-crm'}
                    onClick={() => setActiveView('sales-crm')}
                />
                <MobileNavItem
                    icon={<CrmIcon className="w-6 h-6" />}
                    label="Tabela de Obras"
                    isActive={activeView === 'projects-table'}
                    onClick={() => setActiveView('projects-table')}
                />
                <MobileNavItem
                    icon={<UserPlusIcon className="w-6 h-6" />}
                    label="Cadastrar Lead"
                    isActive={activeView === 'register'}
                    onClick={() => setActiveView('register')}
                />
                <MobileNavItem
                    icon={<CameraIcon className="w-6 h-6" />}
                    label="Vistoria"
                    isActive={activeView === 'inspection'}
                    onClick={() => setActiveView('inspection')}
                />
                </ul>
            </nav>
            <div className="px-4 py-4">
                <button
                    onClick={onLogout}
                    className="flex items-center w-full px-4 py-3 text-base font-medium text-blue-200 hover:bg-red-500 hover:text-white rounded-lg transition-colors"
                >
                    <LogoutIcon className="w-6 h-6" />
                    <span className="ml-4">Sair</span>
                </button>
            </div>
        </div>
      </aside>
    </>
  );
};
