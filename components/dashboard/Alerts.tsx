
import React, { useState, useEffect, useCallback } from 'react';
import { PlantIcon, SearchIcon, AlertIcon, FrostIcon, WheatIcon, RiceIcon } from '../icons/Icons';
import { getPestAlerts } from '../../services/geminiService';
import { Alert } from '../../types';

interface AlertsProps {
    t: any;
    languageCode: string;
}

const getAlertIconAndColor = (icon: Alert['icon']) => {
    switch (icon) {
        case 'frost': return { icon: <FrostIcon className="h-7 w-7 text-white" />, color: 'from-amber-400 to-orange-600', shadow: 'shadow-orange-500/20' };
        case 'wheatRust': return { icon: <WheatIcon className="h-7 w-7 text-white" />, color: 'from-orange-600 to-red-700', shadow: 'shadow-red-500/20' };
        case 'riceBlast': return { icon: <RiceIcon className="h-7 w-7 text-white" />, color: 'from-red-600 to-rose-800', shadow: 'shadow-rose-500/20' };
        case 'systemAlert': return { icon: <AlertIcon className="h-7 w-7 text-white" />, color: 'from-blue-600 to-indigo-800', shadow: 'shadow-blue-500/20' };
        default: return { icon: <PlantIcon className="h-7 w-7 text-white" />, color: 'from-green-600 to-emerald-800', shadow: 'shadow-emerald-500/20' };
    }
};

const AlertCard: React.FC<{ alert: Alert }> = ({ alert }) => {
    const { icon, color, shadow } = getAlertIconAndColor(alert.icon);
    return (
        <div className={`group relative bg-white p-5 rounded-[2rem] border border-border-light shadow-lg hover:shadow-2xl transition-all duration-500 card-hover-lift overflow-hidden`}>
            {/* Glossy gradient top bar */}
            <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${color}`}></div>
            
            <div className="flex flex-col gap-4 relative z-10">
                <div className="flex items-center justify-between">
                    <div className={`bg-gradient-to-br ${color} p-3.5 rounded-2xl shadow-xl ${shadow} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                        {icon}
                    </div>
                    <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest text-white shadow-md bg-gradient-to-r ${color}`}>
                        {alert.level}
                    </span>
                </div>
                
                <div className="mt-2">
                    <h3 className="font-black text-text-primary text-xl mb-2 tracking-tight transition-colors duration-300">
                        {alert.title}
                    </h3>
                    <p className="text-base text-text-secondary font-medium leading-relaxed line-clamp-3">
                        {alert.description}
                    </p>
                </div>
                
                <div className="pt-4 mt-auto border-t border-background-light flex items-center justify-between">
                    <span className="text-[10px] font-black text-text-tertiary uppercase tracking-widest">Active Alert</span>
                    <div className="h-2 w-2 rounded-full bg-red-500 animate-ping"></div>
                </div>
            </div>
        </div>
    );
};

export const Alerts: React.FC<AlertsProps> = ({ t, languageCode }) => {
    const [alerts, setAlerts] = useState<Alert[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [location, setLocation] = useState('New Delhi, IN');
    const [searchTerm, setSearchTerm] = useState('New Delhi, IN');

    const fetchAlerts = useCallback(async (loc: string) => {
        if (!loc) return;
        setIsLoading(true);
        setError(null);
        try {
            const data = await getPestAlerts(loc, languageCode);
            setAlerts(data);
        } catch (err) {
            setError(t.errorFetching);
        } finally {
            setIsLoading(false);
        }
    }, [languageCode, t.errorFetching]);

    useEffect(() => {
        fetchAlerts(location);
    }, [location, fetchAlerts]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            setLocation(searchTerm.trim());
        }
    };
    
    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="col-span-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-border-light h-56 skeleton opacity-50"></div>
                    ))}
                </div>
            );
        }
        if (error) {
            return (
                <div className="col-span-full text-center p-12 bg-red-50 rounded-[2.5rem] border border-red-100">
                    <p className="text-red-500 font-black text-lg">{error}</p>
                </div>
            );
        }
        if (alerts.length === 0) {
            return <div className="col-span-full text-center py-20 bg-white/40 rounded-[2.5rem] border-2 border-dashed border-border-light font-black text-text-tertiary text-xl">{t.noAdvisories}</div>;
        }
        return alerts.map((alert, index) => <AlertCard key={index} alert={alert} />);
    };

    return (
        <section className="animate-fade-in-up mb-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-6">
                <div className="flex items-center space-x-3">
                    <div className="bg-red-50 p-2.5 rounded-2xl border border-red-100">
                        <PlantIcon className="h-8 w-8 text-red-500 transition-colors duration-300" />
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tighter">
                            {t.pestAlerts}
                        </h2>
                        {!isLoading && alerts.length > 0 && 
                            <span className="text-[10px] font-black text-white bg-red-500 px-3 py-0.5 rounded-full uppercase tracking-tighter ml-2 shadow-sm animate-pulse">
                                {alerts.length} New Alerts
                            </span>
                        }
                    </div>
                </div>
                
                <form onSubmit={handleSearch} className="relative w-full md:w-auto flex items-center gap-3">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={t.searchLocation}
                            className="w-full md:w-72 pl-12 pr-4 py-4 border-2 border-border-light rounded-2xl focus:outline-none focus:border-red-400 focus:bg-white bg-white/60 text-text-primary font-black transition-all shadow-sm"
                        />
                        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-text-tertiary" />
                    </div>
                    <button type="submit" className="px-6 py-4 bg-primary text-white font-black rounded-2xl hover:bg-primary-dark transition-all shadow-lg active:scale-95 disabled:bg-gray-300 whitespace-nowrap" disabled={isLoading}>
                        {t.searchButton}
                    </button>
                </form>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[120px]">
                {renderContent()}
            </div>
        </section>
    );
};
