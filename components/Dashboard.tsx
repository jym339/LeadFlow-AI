
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { useApp } from '../context/AppContext';

const data = [
  { name: 'Mon', sent: 400, opened: 240, replies: 24 },
  { name: 'Tue', sent: 300, opened: 139, replies: 18 },
  { name: 'Wed', sent: 200, opened: 980, replies: 45 },
  { name: 'Thu', sent: 278, opened: 390, replies: 30 },
  { name: 'Fri', sent: 189, opened: 480, replies: 48 },
  { name: 'Sat', sent: 239, opened: 380, replies: 38 },
  { name: 'Sun', sent: 349, opened: 430, replies: 43 },
];

const StatCard: React.FC<{ label: string; value: string; delta: string; icon: any; color: string }> = ({ label, value, delta, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className={`p-2 rounded-lg ${color} bg-opacity-10 text-${color.split('-')[1]}-600`}>
        <Icon size={24} />
      </div>
      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${delta.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
        {delta}
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{label}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { campaigns, notify } = useApp();

  const handleExportReport = () => {
    notify('Generating performance report...');
    setTimeout(() => {
      notify('Report generated! Your download will start shortly.', 'success');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex</h1>
          <p className="text-slate-500">Your outreach campaigns are performing 12% better this week.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExportReport}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm bg-white"
          >
            <ICONS.Download size={16} /> Export Report
          </button>
          <button 
            onClick={() => navigate('/sequences')}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
          >
            <ICONS.Plus size={16} /> New Campaign
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Total Leads" value="12,482" delta="+4.5%" icon={ICONS.Leads} color="bg-indigo-500" />
        <StatCard label="Emails Sent" value="8,291" delta="+12.1%" icon={ICONS.Mail} color="bg-blue-500" />
        <StatCard label="Open Rate" value="64.2%" delta="-1.2%" icon={ICONS.BarChart} color="bg-violet-500" />
        <StatCard label="Reply Rate" value="18.7%" delta="+2.3%" icon={ICONS.CheckCircle} color="bg-emerald-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-slate-900">Outreach Funnel Performance</h2>
            <select className="bg-slate-50 border-none text-sm font-medium rounded-lg px-3 py-1 outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="opened" stroke="#6366f1" fillOpacity={1} fill="url(#colorSent)" />
                <Area type="monotone" dataKey="replies" stroke="#10b981" fillOpacity={1} fill="url(#colorSent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Active Campaigns</h2>
          <div className="space-y-4 flex-1">
            {campaigns.map((c, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => navigate('/campaigns')}>
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${c.status === 'active' ? 'bg-green-500' : 'bg-slate-300'}`}></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                    <p className="text-xs text-slate-500">{c.leads || c.sent} leads</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-indigo-600">{Math.round((c.replied/c.sent)*100) || 15}%</p>
                  <p className="text-xs text-slate-400">reply rate</p>
                </div>
              </div>
            ))}
          </div>
          <button 
            onClick={() => navigate('/campaigns')}
            className="mt-6 w-full py-2 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            View All Campaigns
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
