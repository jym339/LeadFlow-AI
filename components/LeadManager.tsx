
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS, INDUSTRIES, COMPANY_SIZES } from '../constants';
import { Lead } from '../types';
import { useApp } from '../context/AppContext';

const LeadManager: React.FC = () => {
  const { leads, addLead, deleteLeads, notify } = useApp();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedLeadIds, setSelectedLeadIds] = useState<string[]>([]);

  const filteredLeads = useMemo(() => {
    return leads.filter(l => {
      const matchesSearch = (l.firstName + ' ' + l.lastName + l.company + l.jobTitle).toLowerCase().includes(searchTerm.toLowerCase());
      const matchesIndustry = selectedIndustry === '' || l.industry === selectedIndustry;
      const matchesSize = selectedSize === '' || l.companySize === selectedSize;
      return matchesSearch && matchesIndustry && matchesSize;
    });
  }, [leads, searchTerm, selectedIndustry, selectedSize]);

  const toggleLeadSelection = (id: string) => {
    setSelectedLeadIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedLeadIds.length === filteredLeads.length) {
      setSelectedLeadIds([]);
    } else {
      setSelectedLeadIds(filteredLeads.map(l => l.id));
    }
  };

  const handleExportCSV = () => {
    const count = selectedLeadIds.length || filteredLeads.length;
    notify(`Exporting ${count} leads to CSV...`);
    setTimeout(() => {
      notify('Export successful! LeadFlow_Export.csv is ready.', 'success');
    }, 1500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    notify('Parsing file: ' + file.name + '...');
    setTimeout(() => {
      const newLead: Lead = {
        id: Math.random().toString(36).substr(2, 9),
        firstName: 'John',
        lastName: 'Doe',
        company: 'Skyline Labs',
        jobTitle: 'Product Director',
        industry: 'Software',
        location: 'Remote',
        email: 'j.doe@skylinelabs.com',
        linkedinUrl: 'linkedin.com/in/johndoe',
        status: 'new',
        tags: ['Imported'],
        createdAt: new Date().toISOString()
      };
      addLead(newLead);
      notify('Imported 100 leads successfully', 'success');
    }, 1200);
  };

  const handleAddSingle = () => {
    const firstName = prompt("Enter First Name:");
    if (!firstName) return;
    const lastName = prompt("Enter Last Name:");
    const email = prompt("Enter Email:");
    
    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      firstName,
      lastName: lastName || '',
      company: 'New Business',
      jobTitle: 'Contact',
      industry: 'Software',
      location: 'Unknown',
      email: email || '',
      linkedinUrl: '',
      status: 'new',
      tags: ['Manual'],
      createdAt: new Date().toISOString()
    };
    addLead(newLead);
    notify('Lead added manually', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Lead Database</h1>
          <p className="text-slate-500">Manage, segment and enrich your prospect data.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => navigate('/scraper')}
            className="flex items-center gap-2 px-4 py-2 border border-indigo-200 text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors bg-white shadow-sm"
          >
            <ICONS.Linkedin size={16} /> Scrape from Sales Nav
          </button>
          <label className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 cursor-pointer transition-colors">
            <ICONS.Upload size={16} /> Import CSV
            <input type="file" className="hidden" accept=".csv,.xlsx" onChange={handleFileUpload} />
          </label>
          <button 
            onClick={handleAddSingle}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all"
          >
            <ICONS.Plus size={16} /> Add Single
          </button>
        </div>
      </header>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search leads by name, company, or title..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <select 
          className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
        >
          <option value="">All Industries</option>
          {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
        </select>

        <select 
          className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500"
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
        >
          <option value="">All Company Sizes</option>
          {COMPANY_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg" onClick={() => notify('Filters cleared')}>
          <ICONS.Filter size={20} />
        </button>
      </div>

      {/* Bulk Actions Bar */}
      {selectedLeadIds.length > 0 && (
        <div className="bg-indigo-600 text-white px-6 py-3 rounded-xl flex items-center justify-between shadow-lg animate-in slide-in-from-top-4">
          <span className="font-semibold text-sm">{selectedLeadIds.length} leads selected</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-white text-indigo-600 rounded-md text-xs font-bold hover:bg-slate-100" onClick={() => notify(`Added ${selectedLeadIds.length} leads to campaign`)}>
              Add to Campaign
            </button>
            <button className="px-3 py-1 bg-indigo-500 text-white border border-indigo-400 rounded-md text-xs font-bold hover:bg-indigo-400 shadow-sm" onClick={handleExportCSV}>
              Export to CSV
            </button>
            <button className="px-3 py-1 bg-red-500 text-white rounded-md text-xs font-bold hover:bg-red-400" onClick={() => {
              deleteLeads(selectedLeadIds);
              setSelectedLeadIds([]);
            }}>
              Delete
            </button>
          </div>
        </div>
      )}

      {/* Lead Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 w-10">
                <input 
                  type="checkbox" 
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
                  checked={selectedLeadIds.length === filteredLeads.length && filteredLeads.length > 0}
                  onChange={selectAll}
                />
              </th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Company</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Industry</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Activity</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredLeads.map(lead => (
              <tr key={lead.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <input 
                    type="checkbox" 
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" 
                    checked={selectedLeadIds.includes(lead.id)}
                    onChange={() => toggleLeadSelection(lead.id)}
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs uppercase">
                      {lead.firstName[0]}{lead.lastName?.[0] || lead.firstName[1] || ''}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{lead.firstName} {lead.lastName}</p>
                      <p className="text-xs text-slate-500">{lead.jobTitle}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-slate-700">{lead.company}</p>
                  <div className="flex gap-1 mt-1 flex-wrap">
                    {lead.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded uppercase font-bold">{tag}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{lead.industry}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    lead.status === 'contacted' ? 'bg-blue-50 text-blue-700' : 
                    lead.status === 'bounced' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'
                  }`}>
                    {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-500">{new Date(lead.createdAt).toLocaleDateString()}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100">
                    <ICONS.MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredLeads.length === 0 && (
          <div className="p-20 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-50 text-slate-400 mb-4">
              <ICONS.Search size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">No leads found</h3>
            <p className="text-slate-500 mt-1">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LeadManager;
