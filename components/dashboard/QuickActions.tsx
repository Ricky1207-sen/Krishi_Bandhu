
import React from 'react';
import { BoltIcon, QueryIcon, UploadIcon, MarketIcon, ExpertIcon } from '../icons/Icons';

interface QuickActionsProps {
  onNavigateToChat: () => void;
  onNavigateToImageUpload: () => void;
  onNavigateToMarketFinder: () => void;
  t: any; // Translation object
}

const ActionButton: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void; className: string; gradient: string }> = ({ icon, label, onClick, className, gradient }) => (
  <button 
    onClick={onClick} 
    className={`group flex flex-col items-center justify-center p-6 sm:p-8 rounded-[2.5rem] text-white font-black shadow-xl hover:shadow-2xl active:scale-95 lg:hover:-translate-y-2 transition-all duration-300 aspect-square sm:aspect-auto border-4 border-white/20 relative overflow-hidden ${gradient}`}
  >
    {/* Animated glow overlay */}
    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
    <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/20 rounded-full blur-2xl transition-all duration-500 group-hover:scale-150"></div>
    
    <div className="mb-4 transition-all duration-500 transform group-hover:scale-125 group-hover:rotate-6 bg-white/20 p-4 rounded-3xl shadow-lg border border-white/30 backdrop-blur-md">
        {icon}
    </div>
    <span className="text-sm sm:text-lg md:text-xl text-center leading-tight px-1 font-black tracking-tight drop-shadow-md">{label}</span>
  </button>
);

export const QuickActions: React.FC<QuickActionsProps> = ({ onNavigateToChat, onNavigateToImageUpload, onNavigateToMarketFinder, t }) => {
  const actions = [
    { label: "Ask AI 🌾", icon: <QueryIcon className="h-8 w-8 sm:h-10 sm:w-10" />, onClick: onNavigateToChat, className: 'bg-primary', gradient: 'bg-gradient-to-br from-green-600 to-green-800' },
    { label: "Upload Photo 🐛", icon: <UploadIcon className="h-8 w-8 sm:h-10 sm:w-10" />, onClick: onNavigateToImageUpload, className: 'bg-action-blue', gradient: 'bg-gradient-to-br from-blue-600 to-blue-800' },
    { label: "Market Prices 💰", icon: <MarketIcon className="h-8 w-8 sm:h-10 sm:w-10" />, onClick: onNavigateToMarketFinder, className: 'bg-action-yellow', gradient: 'bg-gradient-to-br from-amber-500 to-orange-700' },
    { label: "Contact Expert 🌦", icon: <ExpertIcon className="h-8 w-8 sm:h-10 sm:w-10" />, className: 'bg-action-purple', gradient: 'bg-gradient-to-br from-purple-600 to-indigo-800' },
  ];

  return (
    <section className="animate-fade-in-up">
      <div className="flex items-center space-x-3 mb-8">
        <div className="bg-primary/10 p-2 rounded-xl border border-primary/20">
            <BoltIcon className="h-6 w-6 text-primary" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight tracking-tighter">{t.quickActions}</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
        {actions.map((action, index) => (
          <ActionButton key={index} {...action} />
        ))}
      </div>
    </section>
  );
};
