
import React from 'react';
import { AgriBotLogoIcon, CalendarIcon, BellIcon, LogoutIcon } from '../icons/Icons';
import { User } from '../../types';

interface HeaderProps {
    t: any; // Translation object
    languageCode: string;
    user: User;
    onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ t, languageCode, user, onLogout }) => {
  const today = new Date();
  const dateString = today.toLocaleDateString(languageCode, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 sm:gap-0 animate-fade-in-down">
      <div className="flex items-center space-x-6">
        <div className="relative group">
          {user.picture ? (
            <div className="relative">
              <img src={user.picture} alt={user.name} className="h-20 w-20 rounded-[2rem] border-4 border-white shadow-2xl object-cover ring-4 ring-primary/5 group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-green-500 border-4 border-white rounded-full shadow-lg"></div>
            </div>
          ) : (
            // Fallback avatar with initials when picture is not available
            <div className="relative">
              <div className="h-20 w-20 rounded-[2rem] bg-primary/10 border-4 border-white shadow-2xl flex items-center justify-center ring-4 ring-primary/5 group-hover:scale-105 transition-transform duration-300">
                <span className="text-primary font-black text-2xl">
                  {user.name.split(' ').map(n => n[0]).slice(0,2).join('').toUpperCase()}
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-green-500 border-4 border-white rounded-full shadow-lg"></div>
            </div>
          )}
        </div>
        <div>
          <h1 className="text-4xl sm:text-5xl font-black text-text-primary tracking-tight leading-none mb-1">
            Hello, <span className="text-primary">{user.name.split(' ')[0]}</span> 👋
          </h1>
          <div className="flex items-center space-x-2 text-text-secondary mt-2 opacity-80">
            <div className="bg-white/50 p-1 rounded-md border border-border-light shadow-sm">
                <CalendarIcon className="h-4 w-4 text-primary" />
            </div>
            <span className="text-sm font-black uppercase tracking-widest">{dateString}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-4 w-full sm:w-auto justify-end">
        <button className="p-4 rounded-2xl bg-white/60 hover:bg-white text-text-secondary hover:text-primary transition-all duration-300 border border-border-light shadow-sm hover:shadow-lg active:scale-95 group" aria-label="Notifications">
            <BellIcon className="h-6 w-6 group-hover:rotate-12 transition-transform" />
        </button>
        <button onClick={onLogout} className="p-4 rounded-2xl bg-red-50 hover:bg-red-100 text-red-400 hover:text-red-500 transition-all duration-300 border border-red-100 hover:border-red-200 shadow-sm hover:shadow-md active:scale-95 group" aria-label="Logout">
            <LogoutIcon className="h-6 w-6 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>
    </header>
  );
};
