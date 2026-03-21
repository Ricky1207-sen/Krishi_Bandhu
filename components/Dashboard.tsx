
import React from 'react';
import { Header } from './dashboard/Header';
import { QuickActions } from './dashboard/QuickActions';
import { Advisories } from './dashboard/Advisories';
import { Alerts } from './dashboard/Alerts';
import { Weather } from './dashboard/Weather';
import { User } from '../types';

interface DashboardProps {
  onNavigateToChat: () => void;
  onNavigateToImageUpload: () => void;
  onNavigateToMarketFinder: () => void;
  languageCode: string;
  t: any;
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigateToChat, onNavigateToImageUpload, onNavigateToMarketFinder, languageCode, t, user, onLogout }) => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen green-gradient-bg text-text-primary font-sans transition-colors duration-300 relative">
      {/* Decorative pulse glow */}
      <div className="fixed top-1/4 -left-64 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative z-10">
        <div className="p-6 sm:p-10 lg:p-12 xl:p-16">
          <Header t={t} languageCode={languageCode} user={user} onLogout={onLogout} />
          
          <div className="mt-12 flex flex-col gap-12 lg:gap-16">
            <QuickActions 
                onNavigateToChat={onNavigateToChat} 
                onNavigateToImageUpload={onNavigateToImageUpload} 
                onNavigateToMarketFinder={onNavigateToMarketFinder}
                t={t} 
            />
            
            <div className="grid grid-cols-1 gap-12 lg:gap-16">
                <Advisories t={t} languageCode={languageCode} />
                <Alerts t={t} languageCode={languageCode} />
            </div>
          </div>
        </div>
      </main>

      {/* Weather Sidebar - Hidden on mobile/tablet, visible side-by-side on desktop (lg+) */}
      <aside className="w-full lg:w-[380px] xl:w-[420px] bg-white/40 backdrop-blur-2xl border-t lg:border-t-0 lg:border-l border-border-light overflow-y-auto p-6 sm:p-8 transition-colors duration-300 relative z-20">
        <Weather t={t} />
      </aside>
    </div>
  );
};
