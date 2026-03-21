
import React, { useState, useEffect, useCallback } from 'react';
import { RobotIcon, InfoIcon, RefreshIcon, IrrigationIcon, FertilizerIcon, HarvestIcon } from '../icons/Icons';
import { getFarmAdvisories } from '../../services/geminiService';
import { Advisory } from '../../types';

interface AdvisoriesProps {
    t: any;
    languageCode: string;
}

const getAdvisoryIcon = (type: Advisory['type']) => {
    switch (type) {
        case 'irrigation': return <IrrigationIcon className="h-10 w-10 text-blue-600 drop-shadow-sm" />;
        case 'fertilizer': return <FertilizerIcon className="h-10 w-10 text-amber-600 drop-shadow-sm" />;
        case 'harvesting': return <HarvestIcon className="h-10 w-10 text-primary drop-shadow-sm" />;
        default: return <InfoIcon className="h-10 w-10 text-text-tertiary drop-shadow-sm" />;
    }
};

export const Advisories: React.FC<AdvisoriesProps> = ({ t, languageCode }) => {
    const [advisories, setAdvisories] = useState<Advisory[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAdvisories = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await getFarmAdvisories(languageCode);
            setAdvisories(data);
        } catch (err) {
            setError(t.errorFetching);
        } finally {
            setIsLoading(false);
        }
    }, [languageCode, t.errorFetching]);

    useEffect(() => {
        fetchAdvisories();
    }, [fetchAdvisories]);

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 w-full">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-border-light flex flex-col gap-4 shadow-sm h-48">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-14 rounded-2xl skeleton"></div>
                                <div className="h-6 w-3/4 rounded-lg skeleton"></div>
                            </div>
                            <div className="h-20 w-full rounded-xl skeleton"></div>
                        </div>
                    ))}
                </div>
            );
        }
        if (error) {
            return (
                <div className="w-full text-center p-12 bg-red-50 rounded-[2.5rem] border-2 border-dashed border-red-100">
                    <p className="text-red-500 font-black text-xl mb-4">{error}</p>
                    <button onClick={fetchAdvisories} className="px-6 py-3 bg-red-500 text-white rounded-2xl font-black hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 active:scale-95">
                        Retry
                    </button>
                </div>
            );
        }
        if (advisories.length === 0) {
            return (
                <div className="text-center py-20 bg-white/40 rounded-[2.5rem] w-full border-2 border-dashed border-border-default/30">
                    <InfoIcon className="h-16 w-16 text-text-tertiary/40 mb-4 mx-auto" />
                    <p className="text-text-secondary font-black text-xl">{t.noAdvisories}</p>
                </div>
            );
        }
        return (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 w-full">
                {advisories.map((ad, index) => (
                    <div key={index} className="group bg-white p-6 rounded-[2rem] border-t-8 border-x border-b border-border-light flex flex-col items-start gap-4 premium-card-shadow transition-all duration-500 card-hover-lift"
                         style={{ borderTopColor: ad.type === 'irrigation' ? '#2563eb' : ad.type === 'fertilizer' ? '#d97706' : '#2E7D72' }}>
                        <div className="flex-shrink-0 bg-background-light p-4 rounded-2xl shadow-inner group-hover:scale-110 transition-transform duration-500">
                            {getAdvisoryIcon(ad.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-black text-text-primary text-xl mb-3 leading-tight tracking-tight">
                                {ad.title}
                            </h3>
                            <p className="text-text-secondary font-medium leading-relaxed line-clamp-4 text-base">
                                {ad.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <section className="w-full animate-fade-in-up">
            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2.5 rounded-2xl border border-primary/20">
                        <RobotIcon className="h-8 w-8 text-primary shadow-sm" />
                    </div>
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-black text-text-primary tracking-tighter">
                            {t.farmAdvisories}
                        </h2>
                        <div className="flex items-center gap-2 text-text-tertiary text-xs font-black uppercase tracking-widest mt-0.5">
                            <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse"></div>
                            AI Precision Insight
                        </div>
                    </div>
                </div>
                <button 
                    onClick={fetchAdvisories} 
                    disabled={isLoading} 
                    className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-white border border-border-light text-primary font-black shadow-sm hover:shadow-md hover:border-primary/40 transition-all active:scale-95 disabled:opacity-50"
                >
                    <RefreshIcon className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
                    <span className="hidden sm:inline">Refresh</span>
                </button>
            </div>
            <div className="flex flex-wrap min-h-[300px]">
                {renderContent()}
            </div>
        </section>
    );
};
