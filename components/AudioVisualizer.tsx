import React from 'react';

interface AudioVisualizerProps {
  isConnected: boolean;
  isSpeaking: boolean; // Model is speaking
  volume: number; // User input volume
  colorClass: string; // e.g., 'bg-blue-500'
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ 
  isConnected, 
  isSpeaking, 
  volume, 
  colorClass 
}) => {
  // Create 5 bars
  const bars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center justify-center space-x-1 h-16">
      {!isConnected ? (
        <div className="text-slate-400 text-sm font-medium">Offline</div>
      ) : (
        bars.map((i) => {
          // If model is speaking, random animation. If user is speaking (volume > 0), scale based on volume.
          // If idle, small pulse.
          
          let height = 'h-2';
          let animationClass = '';
          
          if (isSpeaking) {
             // Model talking: simulate waveform
             animationClass = 'animate-wave';
             // Add some inline delay for randomness
          } else if (volume > 0.01) {
             // User talking
             const scale = Math.max(0.2, Math.min(1, volume * (1 + i % 3))); 
             // Simple fake visualization math
             const hPercent = Math.floor(scale * 100);
             // We can't easily change height via class dynamically without style, sticking to scale transform via style below
          }

          // Dynamic style for height based on state
          const style: React.CSSProperties = {};
          
          if (isSpeaking) {
             style.animationDelay = `${i * 0.1}s`;
          } else {
             // Map volume to height 
             // Base height 8px (h-2). Max height 64px (h-16).
             // Volume is 0-1.
             const effectiveVolume = Math.max(0.1, volume);
             const h = 8 + (effectiveVolume * 40 * (Math.random() * 0.5 + 0.5)); 
             style.height = `${h}px`;
             style.transition = 'height 0.1s ease-out';
          }

          return (
            <div
              key={i}
              className={`w-2 rounded-full ${colorClass} ${isSpeaking ? 'h-8' : ''} ${animationClass}`}
              style={style}
            />
          );
        })
      )}
    </div>
  );
};