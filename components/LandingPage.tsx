
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ICONS } from '../constants';

const FeatureCard: React.FC<{ icon: any; title: string; description: string }> = ({ icon: Icon, title, description }) => (
  <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1">
    <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-6">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-600 leading-relaxed">{description}</p>
  </div>
);

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
            L
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">LeadFlow AI</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Features</a>
          <a href="#pricing" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Pricing</a>
          <a href="#testimonials" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Customers</a>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="text-slate-900 font-bold hover:text-indigo-600 transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
          >
            Start Free Trial
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-50 rounded-full blur-[120px] opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-sm font-bold mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            New: AI-Powered Sequence Optimization is here
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-8 tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-1000">
            Scale your outreach <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">without losing the human touch.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000">
            Automate your B2B sales funnel with smart sequences, personalized templates, and deep analytics. Import thousands of leads in seconds.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-700 shadow-xl shadow-indigo-200 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
              Get Started for Free <ICONS.ExternalLink size={20} />
            </button>
            <button className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
              Book a Demo
            </button>
          </div>

          <div className="mt-20 relative animate-in fade-in zoom-in duration-1000">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" 
              alt="Dashboard Preview" 
              className="rounded-2xl shadow-2xl border border-slate-200 w-full max-w-5xl mx-auto"
            />
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-400 font-bold uppercase tracking-widest text-xs mb-10">Trusted by over 2,000+ scaling companies</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="text-2xl font-black text-slate-400">STRIPE</div>
             <div className="text-2xl font-black text-slate-400">SLACK</div>
             <div className="text-2xl font-black text-slate-400">AIRBNB</div>
             <div className="text-2xl font-black text-slate-400">HUBSPOT</div>
             <div className="text-2xl font-black text-slate-400">ZENDESK</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Powerful Features</h2>
            <p className="text-4xl font-bold text-slate-900">Everything you need to close more deals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={ICONS.Upload} 
              title="Massive Data Import" 
              description="Upload CSV or Excel files with up to 10,000 records. Our system automatically cleans and normalizes your lead data."
            />
            <FeatureCard 
              icon={ICONS.Sequences} 
              title="Smart Sequences" 
              description="Build multi-step email campaigns with automated follow-ups. Set custom delays and branching logic based on behavior."
            />
            <FeatureCard 
              icon={ICONS.Mail} 
              title="Deep Personalization" 
              description="Use dynamic tokens like {{firstName}} and {{company}} to make every automated email feel like a manual 1-to-1 message."
            />
            <FeatureCard 
              icon={ICONS.BarChart} 
              title="Advanced Analytics" 
              description="Track open rates, click-throughs, and replies in real-time. Know exactly which sequences are driving revenue."
            />
            <FeatureCard 
              icon={ICONS.Leads} 
              title="Lead Management" 
              description="A powerful searchable database with custom filters, tags, and status tracking to keep your pipeline organized."
            />
            <FeatureCard 
              icon={ICONS.CheckCircle} 
              title="Compliance Built-in" 
              description="Stay safe with automatic unsubscribe handling, bounce detection, and daily sending limits to protect your domain."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-slate-600">Start for free and upgrade as your sales team grows.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic */}
            <div className="bg-white p-10 rounded-2xl border border-slate-200 flex flex-col">
              <h3 className="text-xl font-bold mb-2">Starter</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> 100 Leads</li>
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> 1 Active Sequence</li>
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> Basic Analytics</li>
              </ul>
              <button onClick={() => navigate('/dashboard')} className="w-full py-3 rounded-full border border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-50 transition-all">Get Started</button>
            </div>
            {/* Pro */}
            <div className="bg-indigo-600 p-10 rounded-2xl border border-indigo-600 shadow-2xl shadow-indigo-200 flex flex-col relative overflow-hidden transform md:scale-105">
              <div className="absolute top-0 right-0 bg-white/20 text-white px-4 py-1 text-xs font-black uppercase">Most Popular</div>
              <h3 className="text-xl font-bold mb-2 text-white">Pro</h3>
              <div className="flex items-baseline gap-1 mb-6 text-white">
                <span className="text-4xl font-bold">$49</span>
                <span className="text-indigo-100">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-2 text-white"><ICONS.CheckCircle size={16} className="text-white" /> 5,000 Leads</li>
                <li className="flex items-center gap-2 text-white"><ICONS.CheckCircle size={16} className="text-white" /> Unlimited Sequences</li>
                <li className="flex items-center gap-2 text-white"><ICONS.CheckCircle size={16} className="text-white" /> CRM Integrations</li>
                <li className="flex items-center gap-2 text-white"><ICONS.CheckCircle size={16} className="text-white" /> Priority Support</li>
              </ul>
              <button onClick={() => navigate('/dashboard')} className="w-full py-3 rounded-full bg-white text-indigo-600 font-bold hover:bg-indigo-50 shadow-lg transition-all">Start 14-Day Free Trial</button>
            </div>
            {/* Enterprise */}
            <div className="bg-white p-10 rounded-2xl border border-slate-200 flex flex-col">
              <h3 className="text-xl font-bold mb-2">Enterprise</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">$129</span>
                <span className="text-slate-500">/mo</span>
              </div>
              <ul className="space-y-4 mb-10 flex-1">
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> Unlimited Leads</li>
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> AI Optimization</li>
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> Team Collaboration</li>
                <li className="flex items-center gap-2 text-slate-600"><ICONS.CheckCircle size={16} className="text-indigo-600" /> Custom Training</li>
              </ul>
              <button onClick={() => navigate('/dashboard')} className="w-full py-3 rounded-full border border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-50 transition-all">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold">L</div>
              <span className="text-xl font-bold">LeadFlow AI</span>
            </div>
            <p className="text-slate-400 max-w-xs mb-8">The ultimate outreach engine for modern B2B teams who care about deliverability and results.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"><ICONS.ExternalLink size={18} /></a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-indigo-600 transition-colors"><ICONS.ExternalLink size={18} /></a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-20 mt-20 border-t border-slate-800 text-center text-slate-500 text-sm">
          <p>© 2023 LeadFlow AI. All rights reserved. Made for scaling teams everywhere.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
