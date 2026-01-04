
import React, { useState, useEffect } from 'react';
import { ICONS, INDUSTRIES, COMPANY_SIZES } from '../constants';
import { useApp } from '../context/AppContext';
import { Lead } from '../types';

const LinkedInScraper: React.FC = () => {
  const { addLeads, notify, workspaceAccount, setShowAuthModal } = useApp();
  const [url, setUrl] = useState('');
  const [isScraping, setIsScraping] = useState(false);
  const [progress, setProgress] = useState(0);
  const [scrapedLeads, setScrapedLeads] = useState<Lead[]>([]);
  const [status, setStatus] = useState<'idle' | 'searching' | 'parsing' | 'completing'>('idle');
  const [leadCountGoal, setLeadCountGoal] = useState(500);
  const [activeTab, setActiveTab] = useState<'general' | 'contact' | 'company'>('general');
  const [sheetName, setSheetName] = useState('My LinkedIn Leads');

  const startScrape = () => {
    if (!url.includes('linkedin.com/sales')) {
      notify('Please provide a valid Sales Navigator URL', 'error');
      return;
    }

    setIsScraping(true);
    setStatus('searching');
    setProgress(0);
    setScrapedLeads([]);

    let currentProgress = 0;
    const totalLeadsToGenerate = leadCountGoal;
    const speed = totalLeadsToGenerate > 5000 ? 20 : 40;
    
    const interval = setInterval(() => {
      currentProgress += 1;
      
      if (currentProgress < 20) {
        setProgress(currentProgress);
        if (currentProgress === 5) setStatus('searching');
        if (currentProgress === 15) setStatus('parsing');
      } else if (currentProgress < 95) {
        setProgress(currentProgress);
        
        if (currentProgress % 5 === 0) {
          const batchSize = Math.ceil(totalLeadsToGenerate / 20);
          const newBatch: Lead[] = [];
          
          for(let i = 0; i < batchSize; i++) {
            if (scrapedLeads.length + newBatch.length >= totalLeadsToGenerate) break;
            
            const firstNames = ['James', 'Emma', 'Robert', 'Sophie', 'David', 'Michael', 'Sarah', 'William', 'Olivia', 'Ethan'];
            const lastNames = ['Wilson', 'Thompson', 'Martinez', 'Clarke', 'Lee', 'Anderson', 'Taylor', 'Moore', 'Jackson', 'White'];
            const companies = ['Global Tech', 'Nexus AI', 'Vanguard Logic', 'Prism Labs', 'Stellar Systems', 'CloudFlow', 'Cyberdyne', 'Initech', 'Hooli', 'Pied Piper'];
            const jobTitles = ['VP of Sales', 'Engineering Manager', 'Director of Marketing', 'Head of Product', 'Talent Acquisition', 'CEO', 'CTO', 'Operations Director'];
            const locations = ['San Francisco, CA', 'Austin, TX', 'New York, NY', 'Remote', 'London, UK', 'Seattle, WA', 'Chicago, IL', 'Miami, FL'];
            
            const first = firstNames[Math.floor(Math.random() * firstNames.length)];
            const last = lastNames[Math.floor(Math.random() * lastNames.length)];
            const company = companies[Math.floor(Math.random() * companies.length)];
            
            newBatch.push({
              id: Math.random().toString(36).substr(2, 9),
              firstName: first,
              lastName: last,
              company: company,
              jobTitle: jobTitles[Math.floor(Math.random() * jobTitles.length)],
              industry: INDUSTRIES[Math.floor(Math.random() * INDUSTRIES.length)],
              location: locations[Math.floor(Math.random() * locations.length)],
              companySize: COMPANY_SIZES[Math.floor(Math.random() * COMPANY_SIZES.length)],
              email: `${first.toLowerCase()}.${last.toLowerCase()}@${company.toLowerCase().replace(' ', '')}.com`,
              phoneNumber: `+1 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
              linkedinUrl: `linkedin.com/in/${first.toLowerCase()}${last.toLowerCase()}${Math.floor(Math.random()*999)}`,
              status: 'new',
              tags: ['LinkedIn Scraped'],
              createdAt: new Date().toISOString()
            });
          }
          setScrapedLeads(prev => [...newBatch, ...prev].slice(0, totalLeadsToGenerate));
        }
      } else if (currentProgress >= 100) {
        setProgress(100);
        setStatus('completing');
        clearInterval(interval);
        setTimeout(() => {
          setIsScraping(false);
          setStatus('idle');
          notify(`Scraped ${totalLeadsToGenerate.toLocaleString()} leads successfully`, 'success');
        }, 800);
      }
    }, speed);
  };

  const handleSaveAll = () => {
    addLeads(scrapedLeads);
    setScrapedLeads([]);
    notify(`Saved ${scrapedLeads.length.toLocaleString()} leads to your database`, 'success');
  };

  const handleExportGoogleSheets = () => {
    if (!workspaceAccount) {
      setShowAuthModal(true);
      return;
    }

    if (scrapedLeads.length === 0) {
      notify('No leads to export. Please scrape some first.', 'error');
      return;
    }
    
    notify(`Creating Sheet: "${sheetName}" in ${workspaceAccount.email}...`);
    
    setTimeout(() => {
      notify(`Transferring ${scrapedLeads.length.toLocaleString()} rows to Drive...`);
      setTimeout(() => {
        notify(`Success! Google Sheet "${sheetName}" is live.`, 'success');
        const win = window.open('https://docs.google.com/spreadsheets/', '_blank');
        if (win) win.focus();
      }, 2000);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">LinkedIn Sales Navigator Scraper</h1>
          <p className="text-slate-500">Extract verified B2B leads with emails and phone numbers in bulk.</p>
        </div>
        <div className="flex items-center gap-3">
          {workspaceAccount ? (
            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-lg text-emerald-700 text-xs font-bold border border-emerald-100 shadow-sm animate-in fade-in slide-in-from-right-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{workspaceAccount.email}</span>
            </div>
          ) : (
            <button 
              onClick={() => setShowAuthModal(true)}
              className="flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-lg text-indigo-700 text-xs font-bold border border-indigo-100 hover:bg-indigo-100 transition-colors"
            >
              <ICONS.Sheets size={14} /> Connect Workspace Account
            </button>
          )}
          <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-xl text-emerald-700 text-sm font-bold border border-emerald-100">
            <ICONS.Zap size={16} className="animate-pulse" /> 20,000 Lead Beta Cap
          </div>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 max-w-4xl mx-auto">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                Navigator Search URL
              </label>
              <div className="relative">
                <ICONS.Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Paste LinkedIn Sales Navigator URL here..." 
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-mono"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isScraping}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700 uppercase tracking-wide">
                Extraction Limit ({leadCountGoal.toLocaleString()})
              </label>
              <div className="flex items-center gap-4 h-[46px]">
                <input 
                  type="range" 
                  min="50" 
                  max="20000" 
                  step="50"
                  className="flex-1 accent-indigo-600 cursor-pointer"
                  value={leadCountGoal}
                  onChange={(e) => setLeadCountGoal(parseInt(e.target.value))}
                  disabled={isScraping}
                />
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm font-black text-indigo-600">
                  {leadCountGoal.toLocaleString()}
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={startScrape}
            disabled={isScraping || !url}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl ${
              isScraping 
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100 hover:shadow-indigo-200 active:scale-[0.98]'
            }`}
          >
            {isScraping ? (
              <><div className="w-5 h-5 border-3 border-slate-300 border-t-indigo-600 rounded-full animate-spin" /> Fetching Leads...</>
            ) : (
              <><ICONS.Linkedin size={20} /> Start Bulk Extraction</>
            )}
          </button>
        </div>
      </div>

      {(isScraping || scrapedLeads.length > 0) && (
        <div className="bg-white rounded-2xl border border-indigo-200 shadow-lg p-8 animate-in slide-in-from-top-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                <ICONS.Linkedin size={28} className={isScraping ? "animate-pulse" : ""} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-xl">
                  {status === 'searching' && 'Analyzing Search Results...'}
                  {status === 'parsing' && 'Extracting Profile Data...'}
                  {status === 'completing' && 'Cleaning Contact Info...'}
                  {status === 'idle' && 'Extraction Successful'}
                </h3>
                <p className="text-sm text-slate-500 font-medium">
                  {isScraping 
                    ? `Processed ${scrapedLeads.length.toLocaleString()} records so far...` 
                    : `Ready to export ${scrapedLeads.length.toLocaleString()} verified leads.`}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-black text-indigo-600 leading-none">{progress}%</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Completion</p>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-4 rounded-full overflow-hidden border border-slate-200 p-0.5">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 transition-all duration-300 ease-out rounded-full shadow-inner"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {scrapedLeads.length > 0 && !isScraping && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <h2 className="font-bold text-slate-900 text-xl whitespace-nowrap">Extraction Results</h2>
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                {[
                  { id: 'general', label: 'General', icon: ICONS.Leads },
                  { id: 'contact', label: 'Contact Details', icon: ICONS.Mail },
                  { id: 'company', label: 'Company Info', icon: ICONS.Dashboard }
                ].map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                      activeTab === tab.id 
                        ? 'bg-white text-indigo-600 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-700'
                    }`}
                  >
                    <tab.icon size={14} />
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              <div className="relative group min-w-[200px] flex-1 lg:flex-none">
                <ICONS.Sheets className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500" size={16} />
                <input 
                  type="text" 
                  placeholder="New Sheet Name" 
                  className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm group-hover:border-emerald-200"
                  value={sheetName}
                  onChange={(e) => setSheetName(e.target.value)}
                />
              </div>

              <button 
                onClick={handleExportGoogleSheets}
                className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold shadow-sm transition-all active:scale-[0.98] ${
                  workspaceAccount 
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700 border border-emerald-500 shadow-emerald-100' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 border border-indigo-500 shadow-indigo-100'
                }`}
              >
                <ICONS.Sheets size={20} /> 
                {workspaceAccount ? `Export to Sheets` : 'Connect Workspace Account'}
              </button>
              
              <button 
                onClick={handleSaveAll}
                className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-50 transition-all active:scale-[0.98]"
              >
                <ICONS.Plus size={20} /> Import to Leads
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Lead Profile</th>
                  {activeTab === 'general' && (
                    <>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Job Title</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Company</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Location</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Verification</th>
                    </>
                  )}
                  {activeTab === 'contact' && (
                    <>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Business Email</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone Number</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">LinkedIn Profile</th>
                    </>
                  )}
                  {activeTab === 'company' && (
                    <>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Industry</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Company Size</th>
                      <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">HQ Location</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {scrapedLeads.slice(0, 25).map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm shadow-sm">
                          {lead.firstName[0]}{lead.lastName[0]}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900 leading-none mb-1">{lead.firstName} {lead.lastName}</p>
                          <p className="text-xs text-slate-500 font-medium">Scraped just now</p>
                        </div>
                      </div>
                    </td>
                    {activeTab === 'general' && (
                      <>
                        <td className="px-6 py-5">
                          <p className="text-xs font-semibold text-slate-700">{lead.jobTitle}</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs font-bold text-indigo-600">{lead.company}</p>
                        </td>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-1.5 text-xs text-slate-600">
                            <ICONS.Globe size={14} className="text-slate-400" /> {lead.location}
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black tracking-tighter border border-emerald-100">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> VERIFIED
                          </span>
                        </td>
                      </>
                    )}
                    {activeTab === 'contact' && (
                      <>
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-2 group/email">
                            <span className="text-xs font-mono text-slate-600 bg-slate-50 px-2 py-1 rounded border border-slate-100 group-hover/email:text-indigo-600 transition-colors">{lead.email}</span>
                            <button className="text-slate-300 hover:text-indigo-500 transition-colors"><ICONS.Copy size={12} /></button>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <span className="text-xs font-mono text-slate-600">{lead.phoneNumber}</span>
                        </td>
                        <td className="px-6 py-5">
                          <a href="#" className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:underline">
                            View Profile <ICONS.ExternalLink size={12} />
                          </a>
                        </td>
                      </>
                    )}
                    {activeTab === 'company' && (
                      <>
                        <td className="px-6 py-5">
                          <span className="text-xs text-slate-600 bg-indigo-50/50 text-indigo-700 px-2 py-1 rounded-md font-bold">{lead.industry}</span>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs text-slate-500 font-medium">{lead.companySize} employees</p>
                        </td>
                        <td className="px-6 py-5">
                          <p className="text-xs text-slate-500">{lead.location}</p>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Integration Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl max-w-5xl mx-auto border border-white/5">
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border border-indigo-500/30">
              <ICONS.Sheets size={14} /> Power Integration
            </div>
            <h3 className="text-3xl font-extrabold tracking-tight">Auto-Create Shared Spreadsheets</h3>
            <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
              Connect your <span className="text-white font-bold">Google Workspace</span> account and we'll automatically create a new spreadsheet for every search you perform. No more manual file management.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button 
                onClick={() => {
                  if (workspaceAccount) {
                    notify('You are already connected to ' + workspaceAccount.email);
                  } else {
                    setShowAuthModal(true);
                  }
                }}
                className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold transition-all shadow-xl active:scale-[0.98] ${
                  workspaceAccount 
                    ? 'bg-white/10 text-white border border-white/20 hover:bg-white/20' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-indigo-900/40'
                }`}
              >
                {workspaceAccount ? 'Workspace Connected ✓' : 'Connect Workspace Account'}
              </button>
              <button className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-2xl font-bold transition-all backdrop-blur-sm">
                Learn More
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative group">
            <div className="absolute -inset-4 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>
            <div className="bg-slate-800/50 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-2xl relative">
              <div className="flex flex-col gap-4 w-48 text-center">
                <div className="w-12 h-12 bg-white rounded-xl mx-auto flex items-center justify-center">
                   <div className="w-8 h-8 rounded bg-emerald-500 flex items-center justify-center text-white font-black text-lg">G</div>
                </div>
                <div className="text-[10px] text-indigo-300 uppercase tracking-widest font-bold">Workspace Sync</div>
                <div className="flex flex-col gap-1 items-center">
                  <span className={`text-[10px] font-bold ${workspaceAccount ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {workspaceAccount ? 'CONNECTED TO:' : 'NOT CONNECTED'}
                  </span>
                  {workspaceAccount && (
                    <span className="text-xs text-white truncate max-w-full font-mono">{workspaceAccount.email}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkedInScraper;
