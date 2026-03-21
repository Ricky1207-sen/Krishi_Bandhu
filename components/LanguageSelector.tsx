import React, { useState } from 'react';
import { Language } from '../types';
import { AgriBotLogoIcon, VolumeUpIcon, CheckIcon } from './icons/Icons';

interface LanguageSelectorProps {
    onLanguageSelect: (language: Language) => void;
}

const languages: Language[] = [
    { code: 'en-GB', name: 'English', nativeName: 'English', countryCode: 'GB' },
    { code: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी', countryCode: 'IN' },
    { code: 'ml-IN', name: 'Malayalam', nativeName: 'മലയാളം', countryCode: 'IN' },
    { code: 'ta-IN', name: 'Tamil', nativeName: 'தமிழ்', countryCode: 'IN' },
    { code: 'te-IN', name: 'Telugu', nativeName: 'తెలుగు', countryCode: 'IN' },
    { code: 'gu-IN', name: 'Gujarati', nativeName: 'ગુજરાતી', countryCode: 'IN' },
    { code: 'mr-IN', name: 'Marathi', nativeName: 'મરાઠી', countryCode: 'IN' },
    { code: 'bn-IN', name: 'Bengali', nativeName: 'বাংলা', countryCode: 'IN' },
    { code: 'pa-IN', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', countryCode: 'IN' },
];

const defaultLanguage = languages[0]; // English

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onLanguageSelect }) => {
    const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
    
    const handleContinue = () => {
        if (selectedLanguage) {
            onLanguageSelect(selectedLanguage);
        }
    };

    const handleSkip = () => {
        onLanguageSelect(defaultLanguage);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen green-gradient-bg font-sans relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-full h-2 bg-primary"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="w-full max-w-4xl mx-auto p-6 md:p-12 text-center relative z-10">
                <div className="relative inline-block mb-8">
                    <AgriBotLogoIcon className="h-20 w-20 mx-auto text-primary" />
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-75 animate-pulse"></div>
                </div>

                <div className="animate-fade-in-down mb-10">
                    <h1 className="text-4xl md:text-5xl font-black text-text-primary mb-4 tracking-tight leading-tight">
                        Welcome to Krishi Bandhu
                    </h1>
                    <div className="flex flex-col items-center gap-2">
                        <p className="text-lg md:text-xl text-text-secondary font-bold max-w-2xl">
                             नमस्ते • स्वागत है • സ്​ਵਾഗതം • வரவேற்கிறோம் • స్వాగతం
                        </p>
                        <p className="text-text-tertiary font-bold uppercase tracking-widest text-[10px] sm:text-xs">
                            Select your language to continue
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
                    {languages.map(lang => {
                        const isSelected = selectedLanguage?.code === lang.code;
                        return (
                            <button
                                key={lang.code}
                                onClick={() => setSelectedLanguage(lang)}
                                className={`group relative text-left p-6 border-2 rounded-3xl transition-all duration-300 transform active:scale-95 hover:shadow-xl ${
                                    isSelected 
                                    ? 'border-primary bg-white shadow-2xl shadow-primary/10 ring-4 ring-primary/5' 
                                    : 'bg-white/60 border-border-light hover:border-primary/40 hover:bg-white'
                                }`}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`px-2 py-1 rounded-md font-black text-[10px] uppercase tracking-tighter transition-colors ${
                                        isSelected ? 'bg-primary text-white' : 'bg-background-light text-text-tertiary'
                                    }`}>
                                        {lang.countryCode}
                                    </div>
                                    <VolumeUpIcon className={`h-5 w-5 transition-colors ${isSelected ? 'text-primary' : 'text-text-tertiary'}`} />
                                </div>
                                <div className="relative">
                                    <div className={`font-black text-xl mb-1 transition-colors ${isSelected ? 'text-text-primary' : 'text-text-secondary'}`}>
                                        {lang.name}
                                    </div>
                                    <div className={`font-bold text-lg transition-colors ${isSelected ? 'text-primary' : 'text-text-tertiary'}`}>
                                        {lang.nativeName}
                                    </div>
                                </div>
                                {isSelected && (
                                    <div className="absolute -top-2 -right-2 bg-primary text-white rounded-full p-1 shadow-lg border-4 border-white animate-bounce-slow">
                                        <CheckIcon className="h-4 w-4" />
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
                
                <div className="flex flex-col sm:flex-row-reverse items-center justify-center gap-6 animate-fade-in-up">
                    <button
                        onClick={handleContinue}
                        disabled={!selectedLanguage}
                        className="w-full sm:w-auto min-w-[200px] px-10 py-5 bg-primary text-white font-black text-xl rounded-2xl shadow-xl shadow-primary/20 hover:bg-primary-dark disabled:opacity-40 disabled:scale-100 ring-4 ring-transparent hover:ring-primary/10 transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                        Continue
                    </button>
                     <button
                        onClick={handleSkip}
                        className="w-full sm:w-auto px-8 py-4 bg-white text-text-primary font-black text-lg rounded-2xl hover:bg-background-light border-2 border-border-light hover:border-primary/20 transition-all duration-300 lg:hover:shadow-lg active:scale-95"
                    >
                        Skip
                    </button>
                </div>

            </div>
        </div>
    );
};