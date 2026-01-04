
import React, { useState, useMemo } from 'react';
import { ICONS } from '../constants';
import { EmailTemplate } from '../types';
import { useApp } from '../context/AppContext';

const TemplateManager: React.FC = () => {
  const { templates, saveTemplate, deleteTemplate, notify } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState<Partial<EmailTemplate> | null>(null);

  const filteredTemplates = useMemo(() => {
    return templates.filter(t => 
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      t.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [templates, searchTerm]);

  const handleCreate = () => {
    setCurrentTemplate({
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      subject: '',
      body: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    setIsEditing(true);
  };

  const handleEdit = (template: EmailTemplate) => {
    setCurrentTemplate({ ...template });
    setIsEditing(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this template?')) {
      deleteTemplate(id);
    }
  };

  const handleSave = () => {
    if (!currentTemplate?.name || !currentTemplate?.subject) {
      notify('Please fill in name and subject.', 'error');
      return;
    }

    const savedTemplate = {
      ...currentTemplate,
      updatedAt: new Date().toISOString()
    } as EmailTemplate;

    saveTemplate(savedTemplate);
    setIsEditing(false);
    setCurrentTemplate(null);
  };

  const insertToken = (token: string) => {
    if (!currentTemplate) return;
    const textarea = document.getElementById('template-body') as HTMLTextAreaElement;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const body = currentTemplate.body || '';
    const newBody = body.substring(0, start) + token + body.substring(end);
    
    setCurrentTemplate({ ...currentTemplate, body: newBody });
    
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + token.length, start + token.length);
    }, 0);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Email Templates</h1>
          <p className="text-slate-500">Standardize your outreach with reusable message components.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-sm transition-all"
        >
          <ICONS.Plus size={16} /> Create Template
        </button>
      </header>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <ICONS.Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search templates..." 
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="divide-y divide-slate-100">
          {filteredTemplates.map(template => (
            <div key={template.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                  <ICONS.Templates size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{template.name}</h3>
                  <p className="text-sm text-slate-500 truncate max-w-md">Subject: {template.subject}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleEdit(template)}
                  className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
                  title="Edit"
                >
                  <ICONS.Edit size={18} />
                </button>
                <button 
                  onClick={() => notify('Template duplicated')}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg"
                  title="Duplicate"
                >
                  <ICONS.Copy size={18} />
                </button>
                <button 
                  onClick={() => handleDelete(template.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                  title="Delete"
                >
                  <ICONS.Trash size={18} />
                </button>
              </div>
            </div>
          ))}
          {filteredTemplates.length === 0 && (
            <div className="p-20 text-center text-slate-400">
              <ICONS.Search size={48} className="mx-auto mb-4 opacity-20" />
              <p>No templates found.</p>
            </div>
          )}
        </div>
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                {currentTemplate?.id && templates.some(t => t.id === currentTemplate.id) ? 'Edit Template' : 'New Template'}
              </h2>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600">
                <ICONS.XCircle size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Template Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Cold Outreach - Version A"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={currentTemplate?.name || ''}
                  onChange={e => setCurrentTemplate({...currentTemplate, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Subject Line</label>
                <div className="flex gap-2 mb-2 flex-wrap">
                  {['{{firstName}}', '{{company}}'].map(token => (
                    <button 
                      key={token}
                      onClick={() => setCurrentTemplate({...currentTemplate, subject: (currentTemplate?.subject || '') + token})}
                      className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded border border-slate-200 hover:bg-slate-200"
                    >
                      + {token}
                    </button>
                  ))}
                </div>
                <input 
                  type="text" 
                  placeholder="The subject line recipients will see"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={currentTemplate?.subject || ''}
                  onChange={e => setCurrentTemplate({...currentTemplate, subject: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email Body</label>
                <div className="bg-slate-50 border border-slate-200 border-b-0 rounded-t-lg p-2 flex items-center gap-2 flex-wrap">
                  <div className="flex gap-1 border-r border-slate-200 pr-2 mr-1">
                    <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" onClick={() => notify('Rich text coming soon')}><ICONS.Bold size={16} /></button>
                    <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" onClick={() => notify('Rich text coming soon')}><ICONS.Italic size={16} /></button>
                    <button className="p-1.5 hover:bg-slate-200 rounded text-slate-600" onClick={() => notify('Rich text coming soon')}><ICONS.Link size={16} /></button>
                  </div>
                  <div className="flex gap-1">
                    {['{{firstName}}', '{{company}}', '{{jobTitle}}', '{{industry}}'].map(token => (
                      <button 
                        key={token}
                        onClick={() => insertToken(token)}
                        className="text-[10px] bg-white border border-slate-200 text-indigo-600 px-2 py-1 rounded hover:bg-indigo-50 font-semibold"
                      >
                        {token}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea 
                  id="template-body"
                  rows={10}
                  className="w-full bg-white border border-slate-200 rounded-b-lg px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none min-h-[250px] font-mono leading-relaxed"
                  value={currentTemplate?.body || ''}
                  onChange={e => setCurrentTemplate({...currentTemplate, body: e.target.value})}
                  placeholder="Start writing your email message here..."
                ></textarea>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end gap-3">
              <button 
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
              >
                Cancel
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md transition-all"
              >
                Save Template
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateManager;
