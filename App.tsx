
import React from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { ICONS } from './constants';
import Dashboard from './components/Dashboard';
import LeadManager from './components/LeadManager';
import CampaignManager from './components/CampaignManager';
import SequenceBuilder from './components/SequenceBuilder';
import TemplateManager from './components/TemplateManager';
import LinkedInScraper from './components/LinkedInScraper';
import Settings from './components/Settings';
import LandingPage from './components/LandingPage';
import GoogleAuthModal from './components/GoogleAuthModal';
import { AppProvider } from './context/AppContext';

const SidebarLink: React.FC<{ to: string; icon: any; label: string; active: boolean }> = ({ to, icon: Icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active 
        ? 'bg-indigo-600 text-white shadow-md' 
        : 'text-slate-600 hover:bg-slate-100 hover:text-indigo-600'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2 mb-8 group">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:bg-indigo-700 transition-colors">
              L
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              LeadFlow AI
            </h1>
          </Link>

          <nav className="space-y-1">
            <SidebarLink to="/dashboard" icon={ICONS.Dashboard} label="Dashboard" active={currentPath === '/dashboard'} />
            <SidebarLink to="/leads" icon={ICONS.Leads} label="Leads" active={currentPath === '/leads'} />
            <SidebarLink to="/scraper" icon={ICONS.Linkedin} label="Lead Scraper" active={currentPath === '/scraper'} />
            <SidebarLink to="/campaigns" icon={ICONS.Campaigns} label="Campaigns" active={currentPath === '/campaigns'} />
            <SidebarLink to="/sequences" icon={ICONS.Sequences} label="Sequences" active={currentPath === '/sequences'} />
            <SidebarLink to="/templates" icon={ICONS.Templates} label="Templates" active={currentPath === '/templates'} />
            <SidebarLink to="/settings" icon={ICONS.Settings} label="Settings" active={currentPath === '/settings'} />
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <img src="https://picsum.photos/seed/user/100/100" className="w-10 h-10 rounded-full border border-slate-200" alt="Avatar" />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-900 truncate">Alex Rivera</p>
              <p className="text-xs text-slate-500 truncate">Pro Account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8 transition-all">
        {children}
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <GoogleAuthModal />
        <Routes>
          {/* Landing Page at Root */}
          <Route path="/" element={<LandingPage />} />

          {/* All Dashboard routes wrapped in DashboardLayout */}
          <Route path="/dashboard" element={<DashboardLayout><Dashboard /></DashboardLayout>} />
          <Route path="/leads" element={<DashboardLayout><LeadManager /></DashboardLayout>} />
          <Route path="/scraper" element={<DashboardLayout><LinkedInScraper /></DashboardLayout>} />
          <Route path="/campaigns" element={<DashboardLayout><CampaignManager /></DashboardLayout>} />
          <Route path="/sequences" element={<DashboardLayout><SequenceBuilder /></DashboardLayout>} />
          <Route path="/templates" element={<DashboardLayout><TemplateManager /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />

          {/* Catch-all redirect to Landing Page */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AppProvider>
  );
};

export default App;
