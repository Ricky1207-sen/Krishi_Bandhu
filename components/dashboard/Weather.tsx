
import React from 'react';
import { WeatherIcon, CloudIcon, SunIcon, PrecipitationIcon, SoilIcon, WindIcon, ChevronLeftIcon, ChevronRightIcon } from '../icons/Icons';

interface WeatherProps {
    t: any;
}

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode; }> = ({ icon, title, children }) => (
    <div className="bg-white/60 backdrop-blur-md p-4 rounded-3xl flex-1 border border-white/40 shadow-sm transition-all duration-300 hover:shadow-md hover:scale-105">
        <div className="flex items-center space-x-2 text-text-primary mb-2">
            <div className="p-1.5 bg-primary/10 rounded-lg">
                {icon}
            </div>
            <h4 className="text-xs font-black uppercase tracking-widest">{title}</h4>
        </div>
        <div className="mt-1">
            {children}
        </div>
    </div>
);

export const Weather: React.FC<WeatherProps> = ({ t }) => {
    const forecast = [
        { day: t.weather.days.mon, icon: <CloudIcon className="h-8 w-8 text-sky-500"/>, temp: "30°" },
        { day: t.weather.days.tue, icon: <SunIcon className="h-8 w-8 text-amber-500"/>, temp: "33°" },
        { day: t.weather.days.wed, icon: <SunIcon className="h-8 w-8 text-amber-500"/>, temp: "34°" },
        { day: t.weather.days.thu, icon: <PrecipitationIcon className="h-8 w-8 text-blue-500"/>, temp: "28°" },
        { day: t.weather.days.fri, icon: <CloudIcon className="h-8 w-8 text-slate-400"/>, temp: "29°" },
    ];

    return (
        <div className="flex flex-col gap-8 animate-fade-in-up">
            <div className="bg-gradient-to-br from-primary to-primary-dark text-white p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
                {/* Decorative cloud backgrounds */}
                <div className="absolute top-1/2 -right-10 opacity-10 group-hover:scale-125 transition-transform duration-[3s]">
                    <CloudIcon className="h-48 w-48" />
                </div>
                
                <div className="flex items-center justify-between mb-8 relative z-10">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md border border-white/30">
                            <WeatherIcon className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-black tracking-tight">{t.weather.forecast}</h3>
                    </div>
                    <div className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-3 py-1.5 rounded-full border border-white/30 backdrop-blur-md">
                        {t.weather.autoRefresh}
                    </div>
                </div>

                {/* Current Weather */}
                <div className="text-center mb-8 relative z-10">
                    <div className="relative inline-block mb-4">
                        <CloudIcon className="h-28 w-28 mx-auto drop-shadow-2xl animate-float" />
                        <SunIcon className="absolute -top-2 -right-2 h-10 w-10 text-amber-300 animate-pulse-slow" />
                    </div>
                    <h2 className="text-8xl font-black tracking-tighter mb-2 leading-none">32°C</h2>
                    <p className="font-black text-xl uppercase tracking-widest opacity-90">{t.weather.scatteredClouds}</p>
                    <div className="flex justify-center gap-6 text-sm mt-6 font-bold bg-white/10 py-3 rounded-2xl backdrop-blur-md border border-white/10">
                        <div className="flex flex-col px-4 border-r border-white/20">
                            <span className="opacity-70 text-[10px] uppercase font-black tracking-widest leading-none mb-1">{t.weather.feelsLike}</span>
                            <span className="text-lg">34°C</span>
                        </div>
                        <div className="flex flex-col px-4">
                            <span className="opacity-70 text-[10px] uppercase font-black tracking-widest leading-none mb-1">{t.weather.humidity}</span>
                            <span className="text-lg">65%</span>
                        </div>
                    </div>
                </div>

                {/* Weather Details Grid */}
                <div className="grid grid-cols-2 gap-4 relative z-10">
                    <InfoCard icon={<SunIcon className="h-5 w-5 text-amber-600"/>} title={t.weather.uvIndex}>
                        <div className="flex items-end gap-2">
                             <p className="text-3xl font-black text-white leading-none">9.5</p>
                             <span className="bg-red-500 text-white text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter shadow-sm mb-0.5">{t.weather.veryHigh}</span>
                        </div>
                    </InfoCard>
                    <InfoCard icon={<PrecipitationIcon className="h-5 w-5 text-blue-400"/>} title={t.weather.precipitation}>
                         <p className="text-3xl font-black text-white leading-none">0 <span className="text-sm font-bold opacity-50">mm</span></p>
                         <p className="text-[10px] font-black text-white/70 mt-1 uppercase tracking-tighter">{t.weather.chance}: 10%</p>
                    </InfoCard>
                    <InfoCard icon={<SoilIcon className="h-5 w-5 text-amber-400"/>} title={t.weather.soilMoisture}>
                         <div className="flex items-end gap-2">
                             <p className="text-3xl font-black text-white leading-none">4%</p>
                             <span className="bg-orange-500 text-white text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter shadow-sm mb-0.5">{t.weather.dry}</span>
                        </div>
                    </InfoCard>
                    <InfoCard icon={<WindIcon className="h-5 w-5 text-white"/>} title={t.weather.airQuality}>
                         <p className="text-3xl font-black text-white leading-none">133</p>
                         <p className="text-[10px] font-black text-amber-300 mt-1 uppercase tracking-tighter underline underline-offset-2">{t.weather.unhealthy}</p>
                    </InfoCard>
                </div>
            </div>

            {/* 7-Day Forecast */}
            <div className="bg-white/80 p-6 rounded-[2.5rem] border border-border-light shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h4 className="font-black text-text-primary text-xl tracking-tight">7-Day Forecast</h4>
                        <p className="text-[10px] font-black text-text-tertiary uppercase tracking-widest mt-0.5">North Delhi District</p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button className="p-3 bg-background-light text-primary rounded-xl hover:bg-primary/10 transition-colors shadow-sm active:scale-90"><ChevronLeftIcon className="h-5 w-5"/></button>
                        <button className="p-3 bg-background-light text-primary rounded-xl hover:bg-primary/10 transition-colors shadow-sm active:scale-90"><ChevronRightIcon className="h-5 w-5"/></button>
                    </div>
                </div>
                <div className="flex justify-between items-center gap-2">
                    {forecast.map(item => (
                        <div key={item.day} className="group flex flex-col items-center gap-3 p-4 bg-background-light/50 rounded-2xl flex-1 border border-border-light hover:bg-white hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                           <span className="text-[10px] font-black text-text-tertiary uppercase tracking-widest">{item.day}</span>
                           <div className="p-2 transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6">
                               {item.icon}
                           </div>
                           <span className="font-black text-text-primary text-lg tracking-tighter">{item.temp}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
