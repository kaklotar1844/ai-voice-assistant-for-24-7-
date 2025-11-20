import React from 'react';
import { AgentCard } from './components/AgentCard';
import { AGENTS, AGENCY_NAME } from './constants';
import { AgentType } from './types';
import { Wrench, Clock, PhoneIncoming, ShieldCheck, Mic2, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      
      {/* Agency Preview Banner */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 text-center tracking-wide border-b border-slate-800">
        <span className="font-semibold text-white">{AGENCY_NAME} Client Demo</span> • Live Preview for <span className="text-blue-400 font-bold">Plumbit</span>
      </div>

      {/* Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-700 p-2 rounded-lg shadow-md">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-900 tracking-tight">Plumbit</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#demo" className="text-slate-600 hover:text-blue-700 font-medium transition-colors">Demo</a>
              <a href="#services" className="text-slate-600 hover:text-blue-700 font-medium transition-colors">Services</a>
              <a href="#about" className="text-slate-600 hover:text-blue-700 font-medium transition-colors">About</a>
            </div>
            <div>
              <button className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 shadow-md transition-all active:scale-95">
                Client Portal
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092921461-eab6245b0987?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-5"></div>
        <div className="relative max-w-7xl mx-auto pt-20 pb-24 px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-8">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Next-Gen AI Dispatching</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-tight">
            Never Miss a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Lead</span> or <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-orange-500">Emergency</span>.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500 leading-relaxed">
            Experience the future of plumbing operations. Plumbit's intelligent voice agents handle scheduling and dispatch 24/7, so you can focus on the job.
          </p>
          <div className="mt-10 flex justify-center space-x-4">
             <div className="flex items-center space-x-2 text-sm font-medium text-slate-500 bg-slate-100 px-4 py-2 rounded-lg">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Powered by Gemini 2.5 Flash</span>
             </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section id="demo" className="py-20 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Try Our Agents Live</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              We've configured two specialized agents for your workflow. Click "Call" to test their capabilities in real-time.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Front Desk Agent */}
            <AgentCard config={AGENTS[AgentType.FRONT_DESK]} />

            {/* Emergency Dispatch Agent */}
            <AgentCard config={AGENTS[AgentType.DISPATCH]} />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-bold text-slate-900">Why Automation Matters</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
              <div className="h-14 w-14 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">24/7 Availability</h3>
              <p className="text-slate-600 leading-relaxed">Our AI never sleeps. Capture late-night leaks and early morning appointments without paying overtime.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
              <div className="h-14 w-14 bg-indigo-100 text-indigo-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <PhoneIncoming className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Zero Wait Times</h3>
              <p className="text-slate-600 leading-relaxed">Customers get instant answers. No more voicemail tag. The AI schedules directly into your CRM.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
              <div className="h-14 w-14 bg-rose-100 text-rose-700 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Smart Triage</h3>
              <p className="text-slate-600 leading-relaxed">The AI distinguishes between a dripping tap and a burst pipe, prioritizing emergencies automatically.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-3 mb-4 md:mb-0">
            <div className="bg-blue-600 p-1.5 rounded-lg">
               <Wrench className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Plumbit</span>
          </div>
          <div className="text-sm text-slate-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Plumbit Services.
          </div>
          <div className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-full text-xs font-medium text-slate-400 border border-slate-700">
             <Mic2 className="w-3 h-3 text-blue-400" />
             <span>Voice AI by <strong className="text-slate-200">{AGENCY_NAME}</strong></span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;