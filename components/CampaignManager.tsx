
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { useApp } from '../context/AppContext';

const CampaignManager: React.FC = () => {
  const { notify } = useApp();
  const [showNewModal, setShowNewModal] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState('');

  const handleCreateCampaign = () => {
    if (!newCampaignName) {
      notify('Please enter a campaign name', 'error');
      return;
    }
    notify(`Campaign "${newCampaignName}" created as draft!`, 'success');
    setShowNewModal(false);
    setNewCampaignName('');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Outreach Campaigns</h1>
          <p className="text-slate-500">Track and manage your automated sales cycles.</p>
        </div>
        <button 
          onClick={() => setShowNewModal(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
        >
          <ICONS.Plus size={18} /> New Campaign
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {[
          { name: 'SaaS Q4 Decision Makers', status: 'active', sent: 842, opened: 512, replied: 84, progress: 65 },
          { name: 'Growth Agencies Pilot', status: 'active', sent: 120, opened: 90, replied: 12, progress: 15 },
          { name: 'Cold Connect: Fintech', status: 'paused', sent: 2350, opened: 1100, replied: 310, progress: 100 },
          { name: 'Conference Followup 2023', status: 'completed', sent: 412, opened: 320, replied: 105, progress: 100 },
        ].map((c, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center gap-8 group hover:border-indigo-300 transition-all">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{c.name}</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                  c.status === 'active' ? 'bg-green-100 text-green-700' : 
                  c.status === 'paused' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {c.status}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-1"><ICONS.Clock size={14} /> Created Oct 12</span>
                <span className="flex items-center gap-1"><ICONS.Leads size={14} /> {c.sent} Leads</span>
              </div>
              <div className="mt-4 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${c.status === 'active' ? 'bg-indigo-500' : 'bg-slate-300'}`} style={{ width: `${c.progress}%` }}></div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 md:border-l md:border-slate-100 md:pl-8">
              <div>
                <p className="text-2xl font-bold text-slate-900">{c.sent}</p>
                <p className="text-xs text-slate-500 uppercase font-semibold">Sent</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-indigo-600">{Math.round((c.opened/c.sent)*100)}%</p>
                <p className="text-xs text-slate-500 uppercase font-semibold">Open Rate</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600">{Math.round((c.replied/c.sent)*100)}%</p>
                <p className="text-xs text-slate-500 uppercase font-semibold">Reply Rate</p>
              </div>
            </div>

            <div className="flex gap-2">
              <button 
                onClick={() => notify(`Opening analytics for ${c.name}...`)}
                className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                title="Analytics"
              >
                <ICONS.BarChart size={20} />
              </button>
              <button 
                onClick={() => notify(`Opening settings for ${c.name}...`)}
                className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"
                title="Settings"
              >
                <ICONS.Settings size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Campaign Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900">Create New Campaign</h2>
              <button onClick={() => setShowNewModal(false)} className="text-slate-400 hover:text-slate-600 p-1">
                <ICONS.XCircle size={24} />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest">Campaign Name</label>
                <input 
                  type="text" 
                  autoFocus
                  placeholder="e.g. Q4 Growth Leaders Outreach"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  value={newCampaignName}
                  onChange={(e) => setNewCampaignName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateCampaign()}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2 tracking-widest">Select Sequence</label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                  <option>Initial Outreach Flow (Standard)</option>
                  <option>High Intensity Follow-up</option>
                  <option>Executive Personalization Track</option>
                </select>
              </div>

              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex gap-3">
                <div className="text-indigo-600"><ICONS.Zap size={20} /></div>
                <p className="text-xs text-indigo-700 leading-relaxed font-medium">
                  We'll automatically set this campaign to 'Draft' status. You can add leads from the Lead Database once created.
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button 
                onClick={() => setShowNewModal(false)}
                className="px-6 py-2.5 text-sm font-bold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button 
                onClick={handleCreateCampaign}
                className="px-8 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
              >
                Create Campaign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignManager;
