import React from 'react';
import { AgentConfig } from '../types';
import { useGeminiLive } from '../hooks/useGeminiLive';
import { AudioVisualizer } from './AudioVisualizer';
import { Mic, Phone, PhoneOff, Activity } from 'lucide-react';

interface AgentCardProps {
  config: AgentConfig;
}

export const AgentCard: React.FC<AgentCardProps> = ({ config }) => {
  const { isConnected, isSpeaking, volume, error, connect, disconnect } = useGeminiLive({ agentConfig: config });

  const bgClass = `bg-${config.color}-50`;
  const borderClass = `border-${config.color}-200`;
  const textClass = `text-${config.color}-700`;
  const buttonBgClass = `bg-${config.color}-600`;
  const buttonHoverClass = `hover:bg-${config.color}-700`;
  const barColorClass = `bg-${config.color}-500`;

  return (
    <div className={`relative overflow-hidden rounded-2xl border ${borderClass} ${bgClass} p-6 shadow-sm transition-all duration-300 hover:shadow-md`}>
      
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className={`h-12 w-12 rounded-full ${barColorClass} flex items-center justify-center text-white font-bold text-xl shadow-inner`}>
             {config.name[0]}
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{config.name}</h3>
            <p className={`text-sm font-medium ${textClass}`}>{config.role}</p>
          </div>
        </div>
        {isConnected && (
          <span className="flex h-3 w-3 relative">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${barColorClass} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-3 w-3 ${barColorClass}`}></span>
          </span>
        )}
      </div>

      {/* Visualizer Area */}
      <div className="mb-8 h-24 flex items-center justify-center rounded-xl bg-white/60 backdrop-blur-sm border border-slate-100 shadow-inner">
        <AudioVisualizer 
          isConnected={isConnected} 
          isSpeaking={isSpeaking} 
          volume={volume} 
          colorClass={barColorClass} 
        />
      </div>

      {/* Description */}
      <div className="mb-8">
        <p className="text-slate-600 text-sm leading-relaxed">
           {config.type === 'FRONT_DESK' 
             ? "Handles scheduling, general inquiries, and quotes. Perfect for capturing leads during business hours."
             : "Handles urgent leaks, bursts, and dangerous situations. Provides immediate safety instructions and dispatch."}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col space-y-3">
        {!isConnected ? (
          <button
            onClick={connect}
            className={`w-full py-3 px-4 rounded-lg ${buttonBgClass} text-white font-semibold shadow-lg ${buttonHoverClass} transition-transform active:scale-95 flex items-center justify-center space-x-2`}
          >
            <Phone className="w-5 h-5" />
            <span>Call {config.name}</span>
          </button>
        ) : (
          <button
            onClick={disconnect}
            className="w-full py-3 px-4 rounded-lg bg-slate-800 text-white font-semibold shadow-lg hover:bg-slate-900 transition-transform active:scale-95 flex items-center justify-center space-x-2"
          >
            <PhoneOff className="w-5 h-5" />
            <span>End Call</span>
          </button>
        )}
        
        {error && (
           <div className="text-xs text-red-500 text-center mt-2 bg-red-50 p-2 rounded">
             {error}
           </div>
        )}
      </div>
      
      {/* Status Indicator text */}
      <div className="mt-4 text-center h-6">
         {isConnected && (
            <p className={`text-xs font-semibold ${textClass} uppercase tracking-wider animate-pulse`}>
               {isSpeaking ? "Agent Speaking..." : "Listening..."}
            </p>
         )}
      </div>
    </div>
  );
};