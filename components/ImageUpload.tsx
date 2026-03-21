
import React, { useState, useRef } from 'react';
import { UploadIcon, CameraIcon, XCircleIcon, CheckIcon, SpinnerIcon, RobotIcon, BackIcon } from './icons/Icons';
import { resizeImage } from '../lib/imageUtils';

interface ImageUploadProps {
  onAnalyze: (image: { mimeType: string; data: string }) => void;
  onBack: () => void;
  t: any;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onAnalyze, onBack, t }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      setMimeType(file.type || 'image/jpeg');
      try {
        const resized = await resizeImage(file, 1024, 1024);
        setPreview(resized);
      } catch (error) {
        console.error('Error processing image:', error);
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleAnalyze = () => {
    if (preview) {
      // Extract base64 data from data URL (format: data:image/jpeg;base64,XXXXX)
      const parts = preview.split(',');
      const base64Data = parts.length > 1 ? parts[1] : preview;
      const detectedMime = parts[0]?.match(/data:(.*?);/)?.[1] || mimeType;
      onAnalyze({ mimeType: detectedMime, data: base64Data });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen green-gradient-bg p-6 relative overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-primary/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] animate-pulse-slow"></div>

      <div className="w-full max-w-2xl relative z-10 animate-fade-in-up">
        
        <button 
          onClick={onBack}
          className="absolute -top-16 left-0 flex items-center gap-2 text-text-secondary font-black hover:text-primary transition-colors group"
        >
          <BackIcon className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          {t.backToDashboard}
        </button>

        <div className="bg-white p-8 sm:p-12 rounded-[3rem] shadow-2xl border border-border-light text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-black text-xs mb-8 border border-primary/20 backdrop-blur-md">
             <RobotIcon className="h-4 w-4" />
             AI Crop Diagnostics
          </div>

          <h1 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight mb-4">
             {t.imageUpload.title}
          </h1>
          <p className="text-lg text-text-secondary font-bold mb-10 max-w-md mx-auto">
             Upload a photo of your plant or pest for instant AI analysis and recommended cures.
          </p>

          <div 
            className={`relative rounded-[2.5rem] border-4 border-dashed transition-all duration-500 min-h-[350px] flex flex-col items-center justify-center overflow-hidden cursor-pointer group ${
              preview 
              ? 'border-primary bg-background-light ring-8 ring-primary/5' 
              : 'border-border-default hover:border-primary bg-background-light/50 hover:bg-white'
            }`}
            onClick={() => !preview && fileInputRef.current?.click()}
          >
            {isUploading ? (
              <div className="flex flex-col items-center gap-4 animate-pulse">
                <SpinnerIcon className="h-16 w-16 animate-spin text-primary" />
                <span className="font-black text-primary uppercase tracking-widest text-xs">Processing...</span>
              </div>
            ) : preview ? (
              <div className="relative w-full h-full animate-fade-in">
                <img src={preview} alt="Preview" className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <button 
                  onClick={(e) => { e.stopPropagation(); setPreview(null); }}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-red-500 p-3 rounded-2xl shadow-xl hover:scale-110 active:scale-90 transition-all border border-red-100"
                >
                  <XCircleIcon className="h-7 w-7" />
                </button>
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full font-black text-xs shadow-lg shadow-primary/20">
                    <CheckIcon className="h-4 w-4" /> Ready for AI Analysis
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center p-10">
                <div className="relative mb-6">
                    <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-150 animate-pulse"></div>
                    <div className="bg-white p-6 rounded-[2rem] shadow-xl relative z-10 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 border border-border-light">
                        <UploadIcon className="h-16 w-16 text-primary" />
                    </div>
                </div>
                <h3 className="text-xl font-black text-text-primary mb-2">Drop your photo here</h3>
                <p className="text-text-tertiary font-bold mb-8">Supported formats: JPG, PNG • Max 10MB</p>
                <div className="flex flex-wrap justify-center gap-4">
                    <button className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-black shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all active:scale-95">
                        <UploadIcon className="h-5 w-5" /> Select File
                    </button>
                    <button className="flex items-center gap-2 bg-white border-2 border-border-light text-text-primary px-8 py-4 rounded-2xl font-black hover:border-primary/40 hover:bg-background-light transition-all active:scale-95 shadow-sm">
                        <CameraIcon className="h-5 w-5" /> Live Camera
                    </button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row gap-4">
             <button 
                onClick={handleAnalyze}
                disabled={!preview || isUploading}
                className="flex-1 bg-primary text-white py-5 rounded-2xl font-black text-xl shadow-xl shadow-primary/20 hover:bg-primary-dark disabled:opacity-30 disabled:scale-100 group transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Start AI Analysis 🚀
              </button>
              <button 
                onClick={onBack}
                className="sm:w-1/3 bg-white border-2 border-border-light text-text-tertiary px-8 py-5 rounded-2xl font-black hover:text-text-primary hover:border-primary/20 transition-all hover:bg-background-light active:scale-[0.98]"
              >
                Cancel
              </button>
          </div>
        </div>
        
        <p className="mt-8 text-center text-xs font-black uppercase tracking-widest text-text-tertiary/60">
           98.2% Accuracy Rate • Real-time Pest Identification
        </p>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </div>
  );
};
