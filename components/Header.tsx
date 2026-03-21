
import React from 'react';
import { 
  AgriBotLogoIcon, 
  BackIcon, 
  VolumeUpIcon, 
  VolumeOffIcon, 
  RefreshIcon 
} from './icons/Icons';

interface HeaderProps {
    isAutoPlayAudio: boolean;
    isSpeaking?: boolean;
    onToggleAudio: () => void;
    onNewChat: () => void;
    onBackToDashboard: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isAutoPlayAudio, onToggleAudio, onNewChat, onBackToDashboard }) => {
  return (
    <header className="bg-white/90 backdrop-blur-2xl border-b border-border-light py-4 px-6 flex items-center justify-between sticky top-0 z-40 shadow-sm animate-fade-in-down">
      <div className="flex items-center gap-4">
        <button 
          onClick={onBackToDashboard}
          className="p-3 rounded-2xl bg-background-light text-text-secondary hover:text-primary transition-all active:scale-90 border border-border-light hover:border-primary/20 shadow-sm"
          title="Back to Dashboard"
        >
          <BackIcon className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-3">
          <div className="relative">
            <AgriBotLogoIcon className="h-9 w-9 text-primary relative z-10" strokeWidth="4" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
          </div>
          <div>
             <h1 className="text-xl font-black text-text-primary tracking-tight leading-none">AI Assistant</h1>
             <div className="flex items-center gap-1.5 mt-1">
                <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-[10px] uppercase font-black tracking-widest text-text-tertiary">Online</span>
             </div>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <button 
          onClick={onNewChat}
          className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-primary text-white font-black text-sm shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95 group"
        >
          <RefreshIcon className="h-4 w-4 group-hover:rotate-180 transition-transform duration-500" />
          <span>New Session</span>
        </button>
        <button 
          onClick={onToggleAudio}
          className={`p-3 rounded-2xl transition-all active:scale-90 border shadow-sm ${
            isAutoPlayAudio 
            ? 'bg-primary/10 text-primary border-primary/20 hover:bg-primary/20' 
            : 'bg-background-light text-text-tertiary border-border-light hover:text-text-secondary'
          }`}
          title={isAutoPlayAudio ? "Mute Audio" : "Unmute Audio"}
        >
          {isAutoPlayAudio ? <VolumeUpIcon className="h-5 w-5" /> : <VolumeOffIcon className="h-5 w-5" />}
        </button>
      </div>
    </header>
  );
};
