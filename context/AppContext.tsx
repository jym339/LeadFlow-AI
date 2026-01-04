
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Lead, EmailTemplate, Campaign, Sequence } from '../types';
import { MOCK_LEADS, MOCK_TEMPLATES } from '../constants';

interface WorkspaceAccount {
  email: string;
  name: string;
}

interface AppContextType {
  leads: Lead[];
  templates: EmailTemplate[];
  campaigns: any[];
  workspaceAccount: WorkspaceAccount | null;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  addLead: (lead: Lead) => void;
  addLeads: (leads: Lead[]) => void;
  deleteLeads: (ids: string[]) => void;
  saveTemplate: (template: EmailTemplate) => void;
  deleteTemplate: (id: string) => void;
  connectWorkspace: (email: string) => void;
  disconnectWorkspace: () => void;
  notify: (message: string, type?: 'success' | 'error') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [templates, setTemplates] = useState<EmailTemplate[]>(MOCK_TEMPLATES);
  const [workspaceAccount, setWorkspaceAccount] = useState<WorkspaceAccount | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [campaigns, setCampaigns] = useState<any[]>([
    { name: 'SaaS Q4 Decision Makers', status: 'active', sent: 842, opened: 512, replied: 84, progress: 65 },
    { name: 'Growth Agencies Pilot', status: 'active', sent: 120, opened: 90, replied: 12, progress: 15 },
  ]);
  const [toast, setToast] = useState<{ message: string; type: string } | null>(null);

  const addLead = (lead: Lead) => setLeads(prev => [lead, ...prev]);

  const addLeads = (newLeads: Lead[]) => {
    setLeads(prev => [...newLeads, ...prev]);
    notify(`Added ${newLeads.length} leads successfully`, 'success');
  };
  
  const deleteLeads = (ids: string[]) => {
    setLeads(prev => prev.filter(l => !ids.includes(l.id)));
    notify(`Deleted ${ids.length} lead(s)`, 'success');
  };

  const saveTemplate = (template: EmailTemplate) => {
    setTemplates(prev => {
      const exists = prev.find(t => t.id === template.id);
      if (exists) return prev.map(t => t.id === template.id ? template : t);
      return [template, ...prev];
    });
    notify('Template saved successfully', 'success');
  };

  const deleteTemplate = (id: string) => {
    setTemplates(prev => prev.filter(t => t.id !== id));
    notify('Template deleted', 'success');
  };

  const connectWorkspace = (email: string) => {
    notify('Completing authentication...', 'success');
    setWorkspaceAccount({ email, name: email.split('@')[0] });
    notify(`Workspace connected to ${email}`, 'success');
    setShowAuthModal(false);
  };

  const disconnectWorkspace = () => {
    setWorkspaceAccount(null);
    notify('Google Workspace disconnected');
  };

  const notify = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AppContext.Provider value={{ 
      leads, 
      templates, 
      campaigns, 
      workspaceAccount, 
      showAuthModal,
      setShowAuthModal,
      addLead, 
      addLeads, 
      deleteLeads, 
      saveTemplate, 
      deleteTemplate, 
      connectWorkspace, 
      disconnectWorkspace, 
      notify 
    }}>
      {children}
      {toast && (
        <div className={`fixed bottom-8 right-8 z-[100] px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-bottom-4 duration-300 ${
          toast.type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
        }`}>
          <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span className="font-bold text-sm">{toast.message}</span>
        </div>
      )}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
