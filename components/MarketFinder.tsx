
import React, { useState, useCallback, useMemo } from 'react';
import { BackIcon, MarketIcon, SearchIcon, BoltIcon, CheckIcon, SpinnerIcon } from './icons/Icons';
import { getMarketStats } from '../services/geminiService';
import { MarketData } from '../types';

interface MarketFinderProps {
    onBack?: () => void;
    languageName: string;
    t: any;
}

/* ═══════════════════════════════════════════════
   SVG LINE CHART COMPONENT (Premium, animated)
   ═══════════════════════════════════════════════ */
const PriceChart: React.FC<{ data: { label: string; value: number }[] }> = ({ data }) => {
    const W = 600, H = 220, PAD_X = 50, PAD_Y = 30;
    const plotW = W - PAD_X * 2;
    const plotH = H - PAD_Y * 2;

    const values = data.map(d => d.value);
    const minV = Math.min(...values) * 0.95;
    const maxV = Math.max(...values) * 1.05;
    const rangeV = maxV - minV || 1;

    const points = data.map((d, i) => ({
        x: PAD_X + (i / (data.length - 1)) * plotW,
        y: PAD_Y + plotH - ((d.value - minV) / rangeV) * plotH,
        label: d.label,
        value: d.value,
    }));

    const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
    const areaPath = `${linePath} L ${points[points.length - 1].x} ${H - PAD_Y} L ${points[0].x} ${H - PAD_Y} Z`;

    // Y-axis grid lines
    const gridCount = 4;
    const gridLines = Array.from({ length: gridCount + 1 }, (_, i) => {
        const val = minV + (rangeV / gridCount) * i;
        const y = PAD_Y + plotH - ((val - minV) / rangeV) * plotH;
        return { y, label: `₹${Math.round(val).toLocaleString('en-IN')}` };
    });

    return (
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
            {/* Defs for gradient */}
            <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2E7D32" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#2E7D32" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#1B5E20" />
                    <stop offset="50%" stopColor="#2E7D32" />
                    <stop offset="100%" stopColor="#66BB6A" />
                </linearGradient>
                <filter id="dotGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Grid lines */}
            {gridLines.map((g, i) => (
                <g key={i}>
                    <line x1={PAD_X} y1={g.y} x2={W - PAD_X} y2={g.y} stroke="#C8E6C9" strokeWidth="1" strokeDasharray="4 4" />
                    <text x={PAD_X - 8} y={g.y + 4} textAnchor="end" fontSize="10" fontWeight="700" fill="#7C9A7E">{g.label}</text>
                </g>
            ))}

            {/* Filled area under curve */}
            <path d={areaPath} fill="url(#areaGrad)" className="transition-all duration-1000" />

            {/* Line */}
            <path d={linePath} fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  className="transition-all duration-1000" style={{ strokeDasharray: 2000, strokeDashoffset: 0 }} />

            {/* Data points + labels */}
            {points.map((p, i) => (
                <g key={i} className="group">
                    {/* Outer glow */}
                    <circle cx={p.x} cy={p.y} r="8" fill="#2E7D32" fillOpacity="0.1" filter="url(#dotGlow)" className="transition-all duration-300" />
                    {/* Dot */}
                    <circle cx={p.x} cy={p.y} r="5" fill="white" stroke="#2E7D32" strokeWidth="2.5" className="transition-all duration-300 hover:r-7" />
                    {/* Value tooltip */}
                    <g className="opacity-0 hover:opacity-100 transition-opacity">
                        <rect x={p.x - 30} y={p.y - 28} width="60" height="20" rx="6" fill="#1B5E20" />
                        <text x={p.x} y={p.y - 14} textAnchor="middle" fontSize="10" fontWeight="800" fill="white">₹{p.value.toLocaleString('en-IN')}</text>
                    </g>
                    {/* X-axis label */}
                    <text x={p.x} y={H - 8} textAnchor="middle" fontSize="10" fontWeight="800" fill="#7C9A7E" className="uppercase">{p.label}</text>
                </g>
            ))}
        </svg>
    );
};

/* ═══════════════════════════
   TREND BADGE
   ═══════════════════════════ */
const TrendBadge: React.FC<{ trend: string; change?: string }> = ({ trend, change }) => {
    const config: Record<string, { bg: string; text: string; icon: string; label: string }> = {
        up:     { bg: 'bg-green-50 border-green-200', text: 'text-green-700', icon: '▲', label: 'Rising' },
        down:   { bg: 'bg-red-50 border-red-200',     text: 'text-red-700',   icon: '▼', label: 'Falling' },
        stable: { bg: 'bg-amber-50 border-amber-200', text: 'text-amber-700', icon: '•', label: 'Stable' },
    };
    const c = config[trend] || config.stable;
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border ${c.bg} ${c.text}`}>
            <span className="text-sm">{c.icon}</span>
            {change || c.label}
        </span>
    );
};

/* ═══════════════════════════
   STAT CARD
   ═══════════════════════════ */
const StatCard: React.FC<{ label: string; value: string; icon: React.ReactNode; accent?: string; children?: React.ReactNode }> = ({ label, value, icon, accent = 'from-primary/5 to-primary/10', children }) => (
    <div className="relative group bg-white rounded-[2rem] border border-border-light p-6 premium-card-shadow overflow-hidden card-hover-lift transition-all duration-300">
        {/* Decorative gradient */}
        <div className={`absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br ${accent} rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity`}></div>
        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3">
                <div className="p-2 bg-background-light rounded-xl border border-border-light">{icon}</div>
                <p className="text-[10px] font-black text-text-tertiary uppercase tracking-[0.15em]">{label}</p>
            </div>
            <p className="text-3xl lg:text-4xl font-black text-text-primary tracking-tighter leading-none">{value}</p>
            {children && <div className="mt-3">{children}</div>}
        </div>
    </div>
);

/* ═══════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════ */
export const MarketFinder: React.FC<MarketFinderProps> = ({ onBack, languageName, t }) => {
    const [location, setLocation] = useState('');
    const [crop, setCrop] = useState('');
    const [marketData, setMarketData] = useState<MarketData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSearch = useCallback(async () => {
        if (!location.trim() || !crop.trim()) return;
        setIsLoading(true);
        setError(null);
        setMarketData(null);
        try {
            const data = await getMarketStats(location.trim(), crop.trim(), languageName);
            setMarketData(data);
        } catch (err) {
            console.error('Market data fetch failed:', err);
            setError(t.errorFetching || 'Error fetching data. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, [location, crop, languageName, t.errorFetching]);

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSearch();
    };

    const mt = t.market || {};

    return (
        <div className="min-h-screen green-gradient-bg p-4 sm:p-6 lg:p-10 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-48 -mt-48 animate-pulse-slow pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] -ml-32 -mb-32 animate-pulse-slow pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 animate-fade-in-down">
                    <div className="flex items-start gap-4">
                        {onBack && (
                            <button onClick={onBack} className="mt-1 p-3 rounded-2xl bg-white border border-border-light text-text-secondary hover:text-primary transition-all active:scale-90 shadow-sm hover:shadow-md">
                                <BackIcon className="h-5 w-5" />
                            </button>
                        )}
                        <div>
                            <div className="flex items-center gap-2 text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-2">
                                <BoltIcon className="h-3.5 w-3.5" /> {mt.subtitle || 'Real-time Mandi Intelligence'}
                            </div>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tighter">{mt.title || 'Market Intelligence'}</h1>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-md rounded-full border border-border-light">
                        <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Live AI Analysis</span>
                    </div>
                </div>

                {/* Search Bar */}
                <form onSubmit={handleFormSubmit} className="bg-white/70 backdrop-blur-xl p-3 rounded-[2rem] border border-border-light shadow-2xl mb-10 animate-fade-in-up">
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1 group">
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder={t.searchLocation || 'Location (e.g. Delhi, Jaipur)...'}
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className="w-full bg-background-light/50 border-2 border-transparent pl-12 pr-4 py-4 rounded-xl outline-none focus:border-primary focus:bg-white font-black text-base transition-all"
                            />
                        </div>
                        <div className="relative flex-1 group">
                            <MarketIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-tertiary group-focus-within:text-amber-600 transition-colors" />
                            <input
                                type="text"
                                placeholder={t.searchCrop || 'Crop (e.g. Wheat, Rice)...'}
                                value={crop}
                                onChange={(e) => setCrop(e.target.value)}
                                className="w-full bg-background-light/50 border-2 border-transparent pl-12 pr-4 py-4 rounded-xl outline-none focus:border-amber-500 focus:bg-white font-black text-base transition-all"
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={isLoading || !location.trim() || !crop.trim()}
                            className="px-10 py-4 bg-primary text-white font-black text-base rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 whitespace-nowrap"
                        >
                            {isLoading ? <SpinnerIcon className="h-5 w-5 animate-spin" /> : <SearchIcon className="h-5 w-5" />}
                            {t.searchButton || 'Search'}
                        </button>
                    </div>
                </form>

                {/* Loading Skeleton */}
                {isLoading && (
                    <div className="space-y-6 animate-fade-in-up">
                        <div className="bg-white/60 p-8 rounded-[2.5rem] border border-border-light">
                            <div className="skeleton h-5 w-40 rounded-lg mb-4"></div>
                            <div className="skeleton h-4 w-full rounded-lg mb-2"></div>
                            <div className="skeleton h-4 w-3/4 rounded-lg"></div>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="bg-white p-6 rounded-[2rem] border border-border-light">
                                    <div className="skeleton h-3 w-20 rounded mb-3"></div>
                                    <div className="skeleton h-8 w-28 rounded-lg"></div>
                                </div>
                            ))}
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] border border-border-light">
                            <div className="skeleton h-5 w-48 rounded-lg mb-6"></div>
                            <div className="skeleton h-48 w-full rounded-2xl"></div>
                        </div>
                    </div>
                )}

                {/* Error */}
                {error && !isLoading && (
                    <div className="text-center p-12 bg-red-50/80 backdrop-blur-md rounded-[2.5rem] border border-red-100 mb-8 animate-fade-in-up">
                        <div className="text-5xl mb-4">⚠️</div>
                        <p className="text-red-600 font-black text-lg mb-6">{error}</p>
                        <button onClick={handleSearch} className="px-8 py-3 bg-red-500 text-white rounded-xl font-black hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20 active:scale-95">
                            Retry
                        </button>
                    </div>
                )}

                {/* Empty State */}
                {!marketData && !isLoading && !error && (
                    <div className="text-center py-24 animate-fade-in-up">
                        <div className="relative inline-block mb-8">
                            <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-150 animate-pulse"></div>
                            <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-border-light relative z-10">
                                <MarketIcon className="h-16 w-16 text-primary/30" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-black text-text-primary mb-3">{mt.noData || 'Enter a location and crop'}</h3>
                        <p className="text-text-tertiary font-bold text-lg">Powered by Gemini AI • Real-time Mandi Analysis</p>
                    </div>
                )}

                {/* ═══ RESULTS ═══ */}
                {marketData && !isLoading && (
                    <div className="space-y-6 animate-fade-in-up">

                        {/* Summary */}
                        {marketData.summary && (
                            <div className="relative bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-[2.5rem] border border-border-light shadow-lg overflow-hidden">
                                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary to-secondary rounded-r-full"></div>
                                <div className="pl-4">
                                    <h3 className="font-black text-text-primary text-lg mb-3 flex items-center gap-2">
                                        <span className="bg-primary/10 p-1.5 rounded-lg"><BoltIcon className="h-4 w-4 text-primary" /></span>
                                        {mt.summary || 'Market Summary'}
                                    </h3>
                                    <p className="text-text-secondary font-medium leading-relaxed text-base">{marketData.summary}</p>
                                </div>
                            </div>
                        )}

                        {/* Stats Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            <StatCard
                                label={mt.currentPrice || 'Current Price'}
                                value={marketData.currentPrice}
                                icon={<span className="text-lg">💰</span>}
                                accent="from-green-100/80 to-green-200/60"
                            >
                                <TrendBadge trend={marketData.priceTrend} change={marketData.changeAmount} />
                            </StatCard>

                            <StatCard
                                label={mt.avgPrice || '30-Day Avg'}
                                value={marketData.avgPrice}
                                icon={<span className="text-lg">📊</span>}
                                accent="from-blue-100/80 to-blue-200/60"
                            />

                            <StatCard
                                label={mt.arrivals || 'Market Arrivals'}
                                value={marketData.marketArrivals}
                                icon={<span className="text-lg">🚛</span>}
                                accent="from-amber-100/80 to-amber-200/60"
                            />

                            <StatCard
                                label={mt.quality || 'Quality Grade'}
                                value={marketData.qualityGrade}
                                icon={<span className="text-lg">⭐</span>}
                                accent="from-purple-100/80 to-purple-200/60"
                            />
                        </div>

                        {/* ═══ PRICE CHART ═══ */}
                        {marketData.chartData && marketData.chartData.length > 1 && (
                            <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] border border-border-light premium-card-shadow">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                                    <h3 className="font-black text-text-primary text-lg flex items-center gap-2">
                                        <span className="bg-primary/10 p-1.5 rounded-lg"><span className="text-sm">📈</span></span>
                                        {mt.priceHistory || 'Price Trend (7 Days)'}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-dark to-primary-light"></div>
                                            <span className="text-[10px] font-black text-text-tertiary uppercase tracking-wider">Price ₹/Quintal</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-background-light/30 rounded-2xl p-4 border border-border-light/50">
                                    <PriceChart data={marketData.chartData} />
                                </div>
                            </div>
                        )}

                        {/* ═══ NEARBY MARKETS ═══ */}
                        {marketData.nearbyMarkets && marketData.nearbyMarkets.length > 0 && (
                            <div className="bg-white p-6 sm:p-8 rounded-[2.5rem] border border-border-light premium-card-shadow">
                                <h3 className="font-black text-text-primary text-lg mb-6 flex items-center gap-2">
                                    <span className="bg-primary/10 p-1.5 rounded-lg"><span className="text-sm">📍</span></span>
                                    {mt.nearbyMandis || 'Nearby Wholesale Markets'}
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {marketData.nearbyMarkets.map((market, i) => (
                                        <div key={i} className="group relative bg-gradient-to-br from-background-light/50 to-white p-5 rounded-2xl border border-border-light hover:shadow-xl transition-all duration-300 card-hover-lift overflow-hidden">
                                            {/* Rank badge */}
                                            <div className="absolute top-4 right-4 bg-primary/10 text-primary text-[10px] font-black px-2.5 py-1 rounded-full border border-primary/20">
                                                #{i + 1}
                                            </div>
                                            <h4 className="font-black text-text-primary text-base mb-3 pr-12">{market.name}</h4>
                                            <div className="flex items-end justify-between">
                                                <div>
                                                    <p className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mb-1">Price</p>
                                                    <p className="text-2xl font-black text-primary">{market.price}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mb-1">{mt.distance || 'Distance'}</p>
                                                    <p className="text-sm font-black text-text-secondary">{market.distance}</p>
                                                </div>
                                            </div>
                                            {/* Bottom accent line */}
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-secondary opacity-0 group-hover:opacity-100 transition-opacity rounded-b-2xl"></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Footer / Refresh */}
                        <div className="bg-white/60 backdrop-blur-md p-6 rounded-[2.5rem] border border-border-light flex flex-col sm:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-green-50 p-3 rounded-2xl border border-green-100">
                                    <CheckIcon className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-black text-text-primary text-sm">AI-Powered Market Analysis</p>
                                    <p className="text-text-tertiary text-xs font-bold">{mt.lastUpdated || 'Last Updated'}: {marketData.lastUpdated}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleSearch}
                                className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white font-black rounded-xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95 flex items-center justify-center gap-2"
                            >
                                <SearchIcon className="h-4 w-4" /> Refresh Data
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
