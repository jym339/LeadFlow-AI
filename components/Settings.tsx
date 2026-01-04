
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { useApp } from '../context/AppContext';

const Settings: React.FC = () => {
  const { notify, workspaceAccount, setShowAuthModal, disconnectWorkspace } = useApp();
  const [isGmailConnected, setIsGmailConnected] = useState(true);
  const [trackingEnabled, setTrackingEnabled] = useState(true);

  const handleGmailConnect = () => {
    if (isGmailConnected) {
      if (confirm(`Disconnect Gmail?`)) {
        setIsGmailConnected(false);
        notify(`Gmail disconnected`);
      }
    } else {
      notify(`Connecting to Gmail...`);
      setTimeout(() => {
        setIsGmailConnected(true);
        notify(`Gmail connected successfully`, 'success');
      }, 1500);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Manage your profile, integrations, and email configuration.</p>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Connected Accounts</h3>
          <p className="text-sm text-slate-500">Integrate your sales stack for seamless data flow.</p>
        </div>
        
        <div className="divide-y divide-slate-100">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <ICONS.Mail size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">GSuite / Gmail</p>
                <p className="text-sm text-slate-500">{isGmailConnected ? 'Connected as alex@techflow.io' : 'Not connected'}</p>
              </div>
            </div>
            <button 
              onClick={handleGmailConnect}
              className={`text-sm font-bold transition-colors ${isGmailConnected ? 'text-red-600 hover:text-red-700' : 'text-indigo-600 hover:text-indigo-700'}`}
            >
              {isGmailConnected ? 'Disconnect' : 'Connect'}
            </button>
          </div>

          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                <ICONS.Sheets size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Google Workspace</p>
                <p className="text-sm text-slate-500">
                  {workspaceAccount 
                    ? `Connected as ${workspaceAccount.email}` 
                    : 'Enable direct exports to Google Sheets and Drive.'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => {
                if (workspaceAccount) {
                  disconnectWorkspace();
                } else {
                  setShowAuthModal(true);
                }
              }}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                workspaceAccount ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
              }`}
            >
              {workspaceAccount ? 'Disconnect' : 'Connect Workspace'}
            </button>
          </div>

          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600">
                <ICONS.Download size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Salesforce CRM</p>
                <p className="text-sm text-slate-500">Push qualified leads directly to your pipeline.</p>
              </div>
            </div>
            <button 
              onClick={() => notify('Salesforce integration requires Enterprise plan', 'error')}
              className="px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors"
            >
              Setup
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Sending Preferences</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">Daily Sending Limit</p>
              <p className="text-sm text-slate-500">The maximum number of emails sent per 24 hours.</p>
            </div>
            <select className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none" onChange={() => notify('Limit updated', 'success')}>
              <option>100 emails/day</option>
              <option>250 emails/day</option>
              <option defaultValue="500">500 emails/day</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-slate-900">Tracking</p>
              <p className="text-sm text-slate-500">Track opens, clicks, and replies for your emails.</p>
            </div>
            <div 
              onClick={() => {
                setTrackingEnabled(!trackingEnabled);
                notify(`Tracking ${!trackingEnabled ? 'enabled' : 'disabled'}`);
              }}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${trackingEnabled ? 'bg-indigo-600' : 'bg-slate-200'}`}
            >
              <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${trackingEnabled ? 'translate-x-5' : 'translate-x-0'}`}></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
