
import React, { useState } from 'react';
import { ICONS } from '../constants';
import { EmailStep, EmailTemplate } from '../types';
import { useApp } from '../context/AppContext';

const SequenceBuilder: React.FC = () => {
  const { templates, notify } = useApp();
  const [steps, setSteps] = useState<EmailStep[]>([
    { id: '1', subject: 'Inquiry regarding {{company}} expansion', body: 'Hi {{firstName}},\n\nI noticed that {{company}} is growing its engineering team...', delayHours: 0 },
    { id: '2', subject: 'Following up on my previous note', body: 'Hi {{firstName}},\n\nJust wanted to make sure this didn\'t get buried...', delayHours: 48 },
  ]);
  const [showTemplateLibrary, setShowTemplateLibrary] = useState<string | null>(null);

  const addStep = () => {
    const newStep: EmailStep = {
      id: Math.random().toString(),
      subject: 'New Step',
      body: 'Write your email here...',
      delayHours: 72
    };
    setSteps([...steps, newStep]);
  };

  const removeStep = (id: string) => {
    setSteps(steps.filter(s => s.id !== id));
  };

  const applyTemplate = (stepId: string, template: EmailTemplate) => {
    setSteps(prev => prev.map(s => 
      s.id === stepId 
        ? { ...s, subject: template.subject, body: template.body, templateId: template.id } 
        : s
    ));
    setShowTemplateLibrary(null);
    notify(`Applied template: ${template.name}`, 'success');
  };

  const handleSaveSequence = () => {
    notify('Sequence saved successfully', 'success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Email Sequence Builder</h1>
          <p className="text-slate-500">Create personalized, automated multi-step touchpoints.</p>
        </div>
        <button 
          onClick={handleSaveSequence}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md transition-all"
        >
          Save Sequence
        </button>
      </header>

      <div className="space-y-6 relative">
        <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-slate-200 -z-10"></div>
        
        {steps.map((step, index) => (
          <div key={step.id} className="relative pl-16">
            <div className="absolute left-4 top-4 w-8 h-8 rounded-full bg-white border-4 border-indigo-600 flex items-center justify-center font-bold text-slate-900 text-xs shadow-sm z-10">
              {index + 1}
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4 hover:border-indigo-300 transition-all">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  {index > 0 && (
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase">
                      <ICONS.Clock size={14} /> Wait {step.delayHours / 24} days after previous step
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setShowTemplateLibrary(step.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
                  >
                    <ICONS.Templates size={14} /> Load Template
                  </button>
                  {index > 0 && (
                    <button onClick={() => removeStep(step.id)} className="p-1.5 text-slate-300 hover:text-red-500 transition-colors">
                      <ICONS.XCircle size={18} />
                    </button>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Subject Line</label>
                  <input 
                    type="text" 
                    value={step.subject}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    onChange={(e) => {
                      const newSteps = [...steps];
                      newSteps[index].subject = e.target.value;
                      setSteps(newSteps);
                    }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Body</label>
                <div className="mb-2 flex gap-1">
                  {['{{firstName}}', '{{company}}', '{{jobTitle}}'].map(token => (
                    <button 
                      key={token} 
                      className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200 hover:bg-slate-200 font-bold transition-colors"
                      onClick={() => {
                        const newSteps = [...steps];
                        newSteps[index].body = (newSteps[index].body || '') + token;
                        setSteps(newSteps);
                      }}
                    >
                      {token}
                    </button>
                  ))}
                </div>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[120px] transition-all"
                  value={step.body}
                  onChange={(e) => {
                    const newSteps = [...steps];
                    newSteps[index].body = e.target.value;
                    setSteps(newSteps);
                  }}
                ></textarea>
              </div>
            </div>
          </div>
        ))}

        <div className="pl-16">
          <button 
            onClick={addStep}
            className="flex items-center justify-center gap-2 w-full py-4 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 font-bold hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
          >
            <ICONS.Plus size={20} /> Add Next Step
          </button>
        </div>
      </div>

      {showTemplateLibrary && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Choose a Template</h2>
              <button onClick={() => setShowTemplateLibrary(null)} className="text-slate-400 hover:text-slate-600">
                <ICONS.XCircle size={24} />
              </button>
            </div>
            <div className="p-4 max-h-[60vh] overflow-y-auto space-y-2">
              {templates.map(template => (
                <div 
                  key={template.id} 
                  className="p-4 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 cursor-pointer transition-all group"
                  onClick={() => applyTemplate(showTemplateLibrary, template)}
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-slate-900 group-hover:text-indigo-600">{template.name}</h4>
                    <span className="text-[10px] bg-white text-slate-400 px-2 py-0.5 rounded border border-slate-100">Ready to use</span>
                  </div>
                  <p className="text-sm text-slate-500 truncate">{template.subject}</p>
                </div>
              ))}
              {templates.length === 0 && (
                <div className="p-10 text-center text-slate-400">
                  <p>No saved templates found.</p>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl text-center">
              <button 
                onClick={() => notify('Rich analytics available in Pro')}
                className="text-sm font-bold text-indigo-600 hover:underline"
              >
                Go to Template Manager
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl flex gap-3">
        <div className="text-amber-600 mt-1"><ICONS.ExternalLink size={20} /></div>
        <div>
          <h4 className="text-sm font-bold text-amber-900">Compliance & Deliverability Tip</h4>
          <p className="text-sm text-amber-800">Ensure your sequence includes an unsubscribe link. Automated sequences are limited to 500 sends per day to protect your domain reputation.</p>
        </div>
      </div>
    </div>
  );
};

export default SequenceBuilder;
