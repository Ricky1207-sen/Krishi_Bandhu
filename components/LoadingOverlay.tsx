
import React from 'react';
import { AgriBotLogoIcon, SpinnerIcon } from './icons/Icons';

interface LoadingOverlayProps {
  text?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ text }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white/60 backdrop-blur-2xl animate-fade-in">
      <div className="relative mb-8">
        {/* Pulsing ring background */}
        <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full scale-[2.5] animate-pulse"></div>
        
        <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl border border-border-light relative z-10 animate-bounce-slow">
            <AgriBotLogoIcon className="h-16 w-16 text-primary" strokeWidth="4" />
        </div>
        
        {/* Spinning indicator */}
        <div className="absolute -inset-4 border-4 border-primary/20 border-t-primary rounded-[3rem] animate-spin"></div>
      </div>
      
      <div className="text-center relative z-10 translate-y-4">
        <h2 className="text-2xl font-black text-text-primary tracking-tight mb-2 animate-pulse">
           {text || 'Thinking...'}
        </h2>
        <div className="flex items-center justify-center gap-1.5">
           {[0, 1, 2].map(i => (
             <div key={i} className="h-2 w-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }}></div>
           ))}
        </div>
      </div>
    </div>
  );
};
