
import React, { useState, useEffect } from 'react';
import { ICONS } from '../constants';
import { useApp } from '../context/AppContext';

const GoogleAuthModal: React.FC = () => {
  const { showAuthModal, setShowAuthModal, connectWorkspace } = useApp();
  const [step, setStep] = useState<'loading' | 'account' | 'add-account' | 'permissions'>('loading');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<any>(null);
  const [customEmail, setCustomEmail] = useState('');

  const enterpriseAccounts = [
    { email: 'admin@workspace-enterprise.com', name: 'IT Admin (Workspace)', image: 'https://picsum.photos/seed/admin/100/100', org: 'Enterprise Global' },
    { email: 'growth@startup-labs.io', name: 'Growth Team', image: 'https://picsum.photos/seed/growth/100/100', org: 'Startup Labs' },
    { email: 'marketing-lead@corp-outreach.net', name: 'Sarah Marketing', image: 'https://picsum.photos/seed/sarah/100/100', org: 'Corp Outreach' }
  ];

  useEffect(() => {
    if (showAuthModal) {
      setStep('loading');
      const timer = setTimeout(() => setStep('account'), 1000);
      return () => clearTimeout(timer);
    }
  }, [showAuthModal]);

  if (!showAuthModal) return null;

  const handleSelectAccount = (acc: any) => {
    setSelectedAccount(acc);
    setStep('permissions');
  };

  const handleAddCustomAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customEmail.includes('@')) return;
    
    const newAcc = { 
      email: customEmail, 
      name: customEmail.split('@')[0], 
      image: `https://ui-avatars.com/api/?name=${customEmail}&background=6366f1&color=fff`,
      org: 'External Workspace'
    };
    setSelectedAccount(newAcc);
    setStep('permissions');
  };

  const handleAllow = () => {
    setIsAuthenticating(true);
    setTimeout(() => {
      connectWorkspace(selectedAccount?.email || 'admin@workspace-enterprise.com');
      setIsAuthenticating(false);
      setShowAuthModal(false);
      setStep('account');
      setSelectedAccount(null);
      setCustomEmail('');
    }, 2000);
  };

  const handleBack = () => {
    setStep('account');
    setSelectedAccount(null);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[999] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-white rounded-[28px] w-full max-w-[440px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-200">
        
        {step === 'loading' ? (
          <div className="p-24 flex flex-col items-center justify-center space-y-8">
            <div className="relative">
              <div className="w-16 h-16 border-[5px] border-slate-100 border-t-indigo-600 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center text-indigo-600">
                <ICONS.Globe size={24} />
              </div>
            </div>
            <div className="text-center">
              <p className="text-sm font-black text-slate-800 tracking-tight uppercase mb-1">Authenticating</p>
              <p className="text-xs text-slate-500">Checking active Google sessions...</p>
            </div>
          </div>
        ) : (
          <>
            <div className="p-10 pb-8 text-center">
              <div className="flex justify-center mb-6">
                <svg viewBox="0 0 24 24" className="w-10 h-10">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-slate-900 mb-1">Sign in with Google</h2>
              <p className="text-slate-600 text-[15px]">to continue to <span className="font-bold text-indigo-600">LeadFlow AI</span></p>
            </div>

            <div className="px-8 pb-10">
              {step === 'account' && (
                <div className="space-y-4 animate-in fade-in duration-300">
                  <h3 className="text-sm font-bold text-slate-700 ml-1">Choose an account</h3>
                  <div className="space-y-2">
                    {enterpriseAccounts.map((acc) => (
                      <button
                        key={acc.email}
                        onClick={() => handleSelectAccount(acc)}
                        className="w-full flex items-center gap-4 p-4 rounded-2xl border border-slate-100 hover:bg-slate-50 hover:border-indigo-200 transition-all text-left group"
                      >
                        <div className="relative">
                          <img src={acc.image} className="w-10 h-10 rounded-full ring-2 ring-white shadow-sm" alt={acc.name} />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
                        </div>
                        <div className="flex-1 overflow-hidden">
                          <p className="text-sm font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">{acc.name}</p>
                          <p className="text-xs text-slate-500 truncate">{acc.email}</p>
                        </div>
                        <div className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-1 rounded-md uppercase tracking-tighter">
                          {acc.org.split(' ')[0]}
                        </div>
                      </button>
                    ))}
                    
                    <button 
                      onClick={() => setStep('add-account')}
                      className="w-full flex items-center gap-4 p-4 rounded-2xl border border-dashed border-slate-200 hover:bg-indigo-50 hover:border-indigo-300 transition-all text-left group"
                    >
                      <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-white group-hover:text-indigo-600 transition-all">
                        <ICONS.Plus size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-slate-600 group-hover:text-indigo-600 transition-colors">Use another account</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">Add workspace</p>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {step === 'add-account' && (
                <div className="animate-in slide-in-from-right-4 duration-300">
                  <button 
                    onClick={() => setStep('account')}
                    className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-indigo-600 mb-6 transition-colors"
                  >
                    <ICONS.Copy size={14} className="rotate-180" /> Back to accounts
                  </button>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Connect Your Account</h3>
                  <p className="text-xs text-slate-500 mb-6">Enter your Google Workspace or Gmail address to begin authorization.</p>
                  
                  <form onSubmit={handleAddCustomAccount} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                      <input 
                        type="email" 
                        required
                        autoFocus
                        placeholder="you@your-company.com"
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all font-medium"
                        value={customEmail}
                        onChange={(e) => setCustomEmail(e.target.value)}
                      />
                    </div>
                    <button 
                      type="submit"
                      disabled={!customEmail.includes('@')}
                      className="w-full py-3 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all disabled:opacity-50"
                    >
                      Next Step
                    </button>
                  </form>
                </div>
              )}

              {step === 'permissions' && (
                <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100 mb-2">
                    <img src={selectedAccount?.image} className="w-7 h-7 rounded-full shadow-sm" alt="User" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-black text-slate-900 truncate">{selectedAccount?.email}</p>
                    </div>
                    <button 
                      onClick={handleBack}
                      className="text-[10px] font-bold text-indigo-600 bg-white border border-indigo-100 px-2.5 py-1 rounded-lg hover:bg-indigo-50 transition-colors"
                    >
                      Switch
                    </button>
                  </div>

                  <h3 className="text-[15px] font-black text-slate-900 leading-tight">LeadFlow AI wants to access your Workspace</h3>
                  
                  <div className="space-y-4">
                    <div className="flex gap-4 items-start group">
                      <div className="mt-1 p-2 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-100 transition-colors">
                        <ICONS.Sheets size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">Automated Spreadsheet Creation</p>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">
                          Allow LeadFlow to create and write to Google Sheets in your dedicated Drive folder.
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4 items-start group border-t border-slate-100 pt-4">
                      <div className="mt-1 p-2 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-100 transition-colors">
                        <ICONS.Mail size={18} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">Contact Sync & Metadata</p>
                        <p className="text-[11px] text-slate-500 mt-0.5 leading-normal">
                          Enable profile enrichment using your existing workspace contacts for higher verification accuracy.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3">
                    <ICONS.CheckCircle size={14} className="text-amber-600 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-amber-900 leading-relaxed font-bold">
                      Verified Enterprise Partner. LeadFlow AI has passed the Google Cloud security assessment for Workspace Tier 1.
                    </p>
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <button 
                      onClick={handleBack}
                      disabled={isAuthenticating}
                      className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleAllow}
                      disabled={isAuthenticating}
                      className="min-w-[140px] px-8 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-black hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isAuthenticating ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Finalizing...</span>
                        </>
                      ) : (
                        'Allow Access'
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
            
            <div className="p-5 bg-slate-50 border-t border-slate-100 flex items-center justify-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <span className="flex items-center gap-1"><ICONS.CheckCircle size={12} className="text-indigo-400" /> SSL Secured</span>
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Support</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default GoogleAuthModal;
