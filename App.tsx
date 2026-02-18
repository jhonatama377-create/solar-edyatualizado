

import React, { useState, useCallback, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileSidebar } from './components/MobileSidebar';
import { ProjectList } from './components/ProjectList';
import { ClientForm } from './components/ClientForm';
import { ProjectTableView } from './components/ProjectTableView';
import { SalesCrmView } from './components/SalesCrmView';
import { EditProjectModal } from './components/EditProjectModal';
import { LoginScreen } from './components/LoginScreen';
import { InspectionLoginScreen } from './components/InspectionLoginScreen';
import { InspectionView } from './components/InspectionView';
import { ProjectInspectionHistory } from './components/ProjectInspectionHistory';
import { UploadModal } from './components/UploadModal';
import { Toast } from './components/Toast';
import { Logo } from './components/Logo';
import { Header } from './components/Header';
import { LogoutIcon, CameraIcon } from './components/IconComponents';
import { Dashboard } from './components/Dashboard';
import { AgendaView } from './components/AgendaView';
import { AddEventModal } from './components/AddEventModal';
import type { Project, Deal, SalesStatus, AdminView, CalendarEvent, InspectionFile, ToastState, Notification } from './types';
import { STATUS_CHANGE_MESSAGES } from './constants';
import { supabase } from './supabaseClient';
import type { Session } from '@supabase/supabase-js';

export interface ManualSyncData {
    clientName: string;
    projectName: string;
    email: string;
    phone: string;
    files: File[];
    projectValue?: number;
    systemPower?: number;
    panelManufacturer?: string;
    panelModel?: string;
    panelQuantity?: number;
    inverterManufacturer?: string;
    inverterModel?: string;
    inverterQuantity?: number;
    estimatedGeneration?: number;
}


const App: React.FC = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isInspectionTeamAuthenticated, setIsInspectionTeamAuthenticated] = useState(false);
  
  const [activeView, setActiveView] = useState<AdminView>('dashboard');
  
  const [projects, setProjects] = useState<Project[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [projectForUpload, setProjectForUpload] = useState<Project | null>(null);
  const [isAddEventModalOpen, setIsAddEventModalOpen] = useState(false);
  const [selectedProjectForHistory, setSelectedProjectForHistory] = useState<Project | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setIsAuthenticated(session?.user?.email === 'solar.edy.energia@gmail.com');
      setIsInspectionTeamAuthenticated(session?.user?.email === 'vistoria@solaredy.com');
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setIsAuthenticated(session?.user?.email === 'solar.edy.energia@gmail.com');
      setIsInspectionTeamAuthenticated(session?.user?.email === 'vistoria@solaredy.com');
    });

    return () => subscription.unsubscribe();
  }, []);
  
   useEffect(() => {
    if (!session) return;

    const fetchInitialData = async () => {
        const [projectsRes, dealsRes, eventsRes] = await Promise.all([
            supabase.from('projects').select('*').order('created_at', { ascending: false }),
            supabase.from('deals').select('*').order('created_at', { ascending: false }),
            supabase.from('events').select('*')
        ]);
        
        if (projectsRes.data) setProjects(projectsRes.data);
        if (dealsRes.data) setDeals(dealsRes.data);
        if (eventsRes.data) setEvents(eventsRes.data);
    };

    fetchInitialData();

    // Set up realtime subscriptions
    const projectChannel = supabase.channel('public:projects')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'projects' }, (payload) => {
            if (payload.eventType === 'INSERT') setProjects(p => [payload.new as Project, ...p]);
            if (payload.eventType === 'UPDATE') setProjects(p => p.map(proj => proj.id === payload.new.id ? payload.new as Project : proj));
            if (payload.eventType === 'DELETE') setProjects(p => p.filter(proj => proj.id !== payload.old.id));
        }).subscribe();
        
    const dealChannel = supabase.channel('public:deals')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'deals' }, (payload) => {
            if (payload.eventType === 'INSERT') setDeals(d => [payload.new as Deal, ...d]);
            if (payload.eventType === 'UPDATE') setDeals(d => d.map(deal => deal.id === payload.new.id ? payload.new as Deal : deal));
            if (payload.eventType === 'DELETE') setDeals(d => d.filter(deal => deal.id !== payload.old.id));
        }).subscribe();

    const eventChannel = supabase.channel('public:events')
       .on('postgres_changes', { event: '*', schema: 'public', table: 'events' }, (payload) => {
            if (payload.eventType === 'INSERT') setEvents(e => [...e, payload.new as CalendarEvent]);
            if (payload.eventType === 'UPDATE') setEvents(e => e.map(evt => evt.id === payload.new.id ? payload.new as CalendarEvent : evt));
            if (payload.eventType === 'DELETE') setEvents(e => e.filter(evt => evt.id !== payload.old.id));
       }).subscribe();

    return () => {
        supabase.removeChannel(projectChannel);
        supabase.removeChannel(dealChannel);
        supabase.removeChannel(eventChannel);
    };
  }, [session]);


  const handleLogin = useCallback(async (email: string, pass: string): Promise<string | null> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) {
        console.error('Login error:', error.message);
        return error.message;
    }
    setActiveView('dashboard');
    return null;
  }, []);
  
  const handleInspectionLogin = useCallback(async (user: string, pass: string): Promise<string | null> => {
    const email = 'vistoria@solaredy.com';
     if (user !== 'vistoria') {
        return "Usuário inválido. Use 'vistoria'.";
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) {
        console.error('Inspection login error:', error.message);
        return error.message;
    }
    return null;
  }, []);
  
  const handleLogout = useCallback(async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
    setIsInspectionTeamAuthenticated(false);
    setActiveView('dashboard');
    setSelectedProjectForHistory(null);
  }, []);

  const addNotification = useCallback((message: string, linkId: string, linkName: string) => {
    // This can be adapted to use a Supabase table for notifications later
    const newNotification: Notification = {
        id: `notif-${Date.now()}-${Math.random()}`,
        message,
        linkId,
        linkName,
        timestamp: new Date().toISOString(),
        read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, []);
  
   // FIX: Changed function to accept a parentId to correctly form the file path.
   const uploadFiles = async (files: File[], parentId: string): Promise<InspectionFile[]> => {
    const uploadPromises = files.map(async (file) => {
      const filePath = `public/${parentId}/${Date.now()}-${file.name}`;
      const { error: uploadError } = await supabase.storage.from('project_files').upload(filePath, file);

      if (uploadError) {
        throw uploadError;
      }
      
      const { data: { publicUrl } } = supabase.storage.from('project_files').getPublicUrl(filePath);
      
      return {
        id: filePath,
        name: file.name,
        type: file.type,
        size: file.size,
        uploadDate: new Date().toISOString(),
        url: publicUrl,
      };
    });
    return Promise.all(uploadPromises);
  };

  // FIX: Refactored to first create the lead to get an ID, then upload files.
  const handleAddLead = useCallback(async (leadData: ManualSyncData) => {
    const newDealPartial = {
      clientName: leadData.clientName,
      email: leadData.email,
      phone: leadData.phone,
      projectName: leadData.projectName,
      dealValue: leadData.projectValue,
      files: [] as InspectionFile[],
      status: 'LEAD' as SalesStatus,
      creationDate: new Date().toISOString().split('T')[0],
      systemPower: leadData.systemPower,
      panelManufacturer: leadData.panelManufacturer,
      panelModel: leadData.panelModel,
      panelQuantity: leadData.panelQuantity,
      inverterManufacturer: leadData.inverterManufacturer,
      inverterModel: leadData.inverterModel,
      inverterQuantity: leadData.inverterQuantity,
      estimatedGeneration: leadData.estimatedGeneration,
    };

    const { data, error } = await supabase.from('deals').insert([newDealPartial]).select();
    if (error || !data || !data[0]) {
      setToast({ message: `Erro ao criar lead: ${error?.message}`, type: 'error' });
      return;
    }
    
    const createdDeal = data[0];

    if (leadData.files.length > 0) {
      try {
        const newFiles = await uploadFiles(leadData.files, createdDeal.id);
        const { error: updateError } = await supabase.from('deals').update({ files: newFiles }).eq('id', createdDeal.id);
        if (updateError) {
          throw updateError;
        }
      } catch (uploadError: any) {
        setToast({ message: `Lead criado, mas erro ao enviar arquivos: ${uploadError.message}`, type: 'error' });
      }
    }
    
    setActiveView('sales-crm');
    addNotification('Novo lead cadastrado:', createdDeal.id, createdDeal.projectName);
  }, [addNotification]);
  
  const handleUpdateDealStatus = useCallback(async (dealId: string, newStatus: SalesStatus) => {
      const { error } = await supabase.from('deals').update({ status: newStatus }).eq('id', dealId);
      
      if (!error) {
        setDeals(prevDeals => prevDeals.map(deal => 
            deal.id === dealId ? { ...deal, status: newStatus } : deal
        ));
      } else {
        setToast({ message: `Erro ao atualizar status: ${error.message}`, type: 'error' });
      }
  }, []);

  const handleWinDeal = useCallback(async (dealId: string) => {
    const dealToConvert = deals.find(d => d.id === dealId);
    if (!dealToConvert) return;

    const newProject = {
      clientName: dealToConvert.clientName,
      clientEmail: dealToConvert.email,
      clientPhone: dealToConvert.phone,
      projectName: dealToConvert.projectName,
      status: 'DOCUMENTOS' as const,
      startDate: new Date().toISOString().split('T')[0],
      endDate: null,
      files: dealToConvert.files,
      isSyncedToDrive: false,
      projectValue: dealToConvert.dealValue,
      systemPower: dealToConvert.systemPower,
      panelManufacturer: dealToConvert.panelManufacturer,
      panelModel: dealToConvert.panelModel,
      panelQuantity: dealToConvert.panelQuantity,
      inverterManufacturer: dealToConvert.inverterManufacturer,
      inverterModel: dealToConvert.inverterModel,
      inverterQuantity: dealToConvert.inverterQuantity,
      estimatedGeneration: dealToConvert.estimatedGeneration,
    };

    const { data: projectData, error: projectError } = await supabase.from('projects').insert([newProject]).select();
    
    if (projectError || !projectData) {
        setToast({ message: `Erro ao converter negócio: ${projectError?.message}`, type: 'error' });
        return;
    }
    
    await supabase.from('deals').delete().eq('id', dealId);

    setActiveView('projects');
    addNotification('Negócio ganho! Nova obra criada:', projectData[0].id, projectData[0].projectName);
  }, [deals, addNotification]);

  const handleUpdateProject = useCallback(async (updatedProject: Project) => {
    const originalProject = projects.find(p => p.id === updatedProject.id);
    const { id, ...updateData } = updatedProject;
    
    const { error } = await supabase.from('projects').update(updateData).eq('id', id);

    if (error) {
      setToast({ message: `Erro ao atualizar: ${error.message}`, type: 'error' });
      return;
    }
    setEditingProject(null);
    if (originalProject && originalProject.status !== updatedProject.status) {
        const message = STATUS_CHANGE_MESSAGES[updatedProject.status];
        if (message) setToast({ message, type: 'success' });
        addNotification(`Status alterado para "${updatedProject.status.replace('_', ' ')}" em`, updatedProject.id, updatedProject.projectName);
    }
  }, [projects, addNotification]);

  // FIX: Updated to pass the projectId to the `uploadFiles` function.
  const handleAttachFilesToProject = useCallback(async (projectId: string, newFiles: File[]) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    
    const uploadedFiles = await uploadFiles(newFiles, projectId);
    const updatedFiles = [...project.files, ...uploadedFiles];
    await supabase.from('projects').update({ files: updatedFiles }).eq('id', projectId);

    setProjectForUpload(null);
    setToast({ message: 'Documentos enviados para vistoria com sucesso!', type: 'success' });
    addNotification(`Novos arquivos de vistoria adicionados à obra`, project.id, project.projectName);
  }, [projects, addNotification]);


  const handleMarkAsRead = useCallback((id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n)), []);
  const handleMarkAllAsRead = useCallback(() => setNotifications(prev => prev.map(n => ({ ...n, read: true }))), []);
  const handleClearAll = useCallback(() => setNotifications([]), []);
  const handleOpenEditModal = useCallback((project: Project) => setEditingProject(project), []);
  const handleCloseEditModal = useCallback(() => setEditingProject(null), []);
  const handleSaveEvent = useCallback(async (newEvent: Omit<CalendarEvent, 'id'>) => {
    await supabase.from('events').insert([newEvent]);
    setIsAddEventModalOpen(false);
  }, []);
  const handleSetActiveView = (view: AdminView) => {
    setActiveView(view);
    setIsMobileMenuOpen(false);
  }

  const renderAdminContent = () => {
    switch(activeView) {
      case 'dashboard': return <Dashboard projects={projects} deals={deals} />;
      case 'agenda': return <AgendaView events={events} projects={projects} deals={deals} onAddEvent={() => setIsAddEventModalOpen(true)} />;
      case 'projects': return <ProjectList projects={projects} onEditProject={handleOpenEditModal} />;
      case 'register': return <ClientForm onAddLead={handleAddLead} />;
      case 'projects-table': return <ProjectTableView projects={projects} onEditProject={handleOpenEditModal} />;
      case 'sales-crm': return <SalesCrmView deals={deals} onWinDeal={handleWinDeal} onUpdateDealStatus={handleUpdateDealStatus} />;
      case 'inspection':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
              <CameraIcon className="w-12 h-12 mx-auto text-blue-500 mb-4" />
              <h2 className="text-xl font-bold text-slate-800">Portal de Vistoria</h2>
              <p className="mt-2 text-slate-600">
                Esta área é de acesso exclusivo para a equipe de campo. Para acessar, por favor, saia da sua conta de administrador e use o login de vistoria na tela inicial.
              </p>
            </div>
          </div>
        );
      default: return <Dashboard projects={projects} deals={deals} />;
    }
  }
  
  if (isInspectionTeamAuthenticated) {
    const inspectionContent = selectedProjectForHistory ? (
        <ProjectInspectionHistory 
            project={selectedProjectForHistory}
            onBack={() => setSelectedProjectForHistory(null)}
            onAddFiles={() => setProjectForUpload(selectedProjectForHistory)}
        />
    ) : (
        <InspectionView 
            projects={projects} 
            onSelectProject={setSelectedProjectForHistory} 
        />
    );
    return (
        <div className="flex flex-col h-screen bg-slate-100 font-sans">
            <header className="flex-shrink-0 bg-white border-b border-slate-200 p-4 flex justify-between items-center shadow-sm">
                <div className="w-32 sm:w-40"><Logo /></div>
                <h1 className="hidden sm:block text-xl font-bold text-slate-700">Portal de Vistoria</h1>
                <button onClick={handleLogout} className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-red-700 bg-red-100 hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors">
                    <LogoutIcon className="w-5 h-5 sm:mr-2" />
                    <span className="hidden sm:inline">Sair</span>
                </button>
            </header>
            <main className="flex-1 flex flex-col overflow-y-auto p-4 sm:p-6 lg:p-8">{inspectionContent}</main>
             {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            {projectForUpload && (
                <UploadModal project={projectForUpload} onClose={() => setProjectForUpload(null)} onUpload={handleAttachFilesToProject} />
            )}
        </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="flex h-screen bg-slate-100 font-sans">
        <Sidebar activeView={activeView} setActiveView={setActiveView} onLogout={handleLogout} />
        <MobileSidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} activeView={activeView} setActiveView={handleSetActiveView} onLogout={handleLogout} />
        <div className="flex-1 flex flex-col overflow-hidden">
             <Header activeView={activeView} notifications={notifications} onMarkAsRead={handleMarkAsRead} onMarkAllAsRead={handleMarkAllAsRead} onClearAll={handleClearAll} onMenuToggle={() => setIsMobileMenuOpen(true)} />
            <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">{renderAdminContent()}</main>
        </div>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
        {editingProject && <EditProjectModal project={editingProject} onClose={handleCloseEditModal} onSave={handleUpdateProject} />}
        {isAddEventModalOpen && <AddEventModal projects={projects} deals={deals} onClose={() => setIsAddEventModalOpen(false)} onSave={handleSaveEvent} />}
      </div>
    );
  }

  if (activeView === 'inspection') {
    return <InspectionLoginScreen onLogin={handleInspectionLogin} onGoToAdminLogin={() => setActiveView('dashboard')} />;
  }

  return <LoginScreen onLogin={handleLogin} onGoToInspectionLogin={() => setActiveView('inspection')} />;
};

export default App;