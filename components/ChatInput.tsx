
import React, { useState, useRef, useEffect } from 'react';
import { SendIcon, MicrophoneIcon, StopIcon, UploadIcon, CameraIcon, XCircleIcon } from './icons/Icons';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { CameraModal } from './CameraModal';

interface ChatInputProps {
  onSend: (content: string, image?: { mimeType: string; data: string }) => void;
  isLoading: boolean;
  onStop: () => void;
  t: any;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, onStop, t }) => {
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const { isListening: isRecording, startListening: startRecording, stopListening: stopRecording, transcript } = useSpeechToText();

  useEffect(() => {
    if (transcript) {
      setInput(prev => prev + (prev ? ' ' : '') + transcript);
    }
  }, [transcript]);

  const parseImageDataUrl = (dataUrl: string): { mimeType: string; data: string } | undefined => {
    try {
      const parts = dataUrl.split(',');
      if (parts.length < 2) return undefined;
      const mimeMatch = parts[0].match(/data:(.*?);/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
      const data = parts[1];
      return { mimeType, data };
    } catch {
      return undefined;
    }
  };

  const handleSend = () => {
    if ((input.trim() || image) && !isLoading) {
      const imageData = image ? parseImageDataUrl(image) : undefined;
      onSend(input.trim(), imageData);
      setInput('');
      setImage(null);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full animate-fade-in-up">
      {/* Image Preview */}
      {image && (
        <div className="mb-4 relative inline-block group">
          <div className="absolute inset-0 bg-primary/20 blur-xl rounded-2xl animate-pulse"></div>
          <img src={image} alt="Upload preview" className="h-24 w-24 object-cover rounded-2xl border-4 border-white shadow-xl relative z-10 transition-transform group-hover:scale-105" />
          <button 
            onClick={() => setImage(null)}
            className="absolute -top-3 -right-3 bg-white text-red-500 rounded-full shadow-lg p-0.5 hover:scale-110 active:scale-95 transition-all z-20 border border-red-100"
          >
            <XCircleIcon className="h-6 w-6" />
          </button>
        </div>
      )}

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 rounded-[2.5rem] blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-700"></div>
        <div className="relative flex flex-col sm:flex-row items-center gap-3 sm:gap-4 bg-white/80 backdrop-blur-2xl p-3 sm:p-4 rounded-[2.5rem] shadow-2xl border border-border-light focus-within:border-primary transition-all">
            <div className="flex items-center gap-2 w-full sm:w-auto">
                <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="p-3.5 rounded-2xl bg-background-light text-text-tertiary hover:text-primary hover:bg-white transition-all active:scale-90 border border-border-light shadow-sm"
                    title="Upload Photo"
                >
                    <UploadIcon className="h-6 w-6" />
                </button>
                <button 
                    onClick={() => setIsCameraOpen(true)}
                    className="p-3.5 rounded-2xl bg-background-light text-text-tertiary hover:text-primary hover:bg-white transition-all active:scale-90 border border-border-light shadow-sm"
                    title="Take Photo"
                >
                    <CameraIcon className="h-6 w-6" />
                </button>
                <div className="h-8 w-px bg-border-light mx-1 hidden sm:block"></div>
            </div>

            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={t.chatPlaceholder}
                className="w-full bg-transparent resize-none py-3 px-2 outline-none font-black text-lg text-text-primary placeholder:text-text-tertiary/50 min-h-[56px] max-h-32"
                rows={1}
            />

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button 
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`p-3.5 rounded-2xl transition-all active:scale-90 border shadow-sm ${
                        isRecording 
                        ? 'bg-red-500 text-white border-red-600 animate-pulse' 
                        : 'bg-background-light text-text-tertiary border-border-light hover:text-primary hover:bg-white'
                    }`}
                >
                    {isRecording ? <StopIcon className="h-6 w-6" /> : <MicrophoneIcon className="h-6 w-6" />}
                </button>
                
                {isLoading ? (
                    <button 
                        onClick={onStop}
                        className="p-3.5 rounded-2xl bg-red-500 text-white hover:bg-red-600 transition-all active:scale-90 shadow-lg shadow-red-500/20"
                    >
                        <StopIcon className="h-6 w-6" />
                    </button>
                ) : (
                    <button 
                        onClick={handleSend}
                        disabled={!input.trim() && !image}
                        className="p-3.5 sm:p-4 rounded-2xl bg-primary text-white hover:bg-primary-dark transition-all active:scale-90 shadow-xl shadow-primary/20 disabled:opacity-40 disabled:shadow-none hover:rotate-6"
                    >
                        <SendIcon className="h-6 w-6" />
                    </button>
                )}
            </div>
        </div>
      </div>

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageUpload} 
        accept="image/*" 
        className="hidden" 
      />
      <CameraModal 
        isOpen={isCameraOpen} 
        onClose={() => setIsCameraOpen(false)} 
        onCapture={(imgData) => {
          setImage(imgData.preview);
          setIsCameraOpen(false);
        }}
        t={t}
      />
      
      <p className="mt-4 text-center text-[10px] font-black uppercase tracking-widest text-text-tertiary opacity-60">
         Google Gemini 2.5 AI • Multilingual Support
      </p>
    </div>
  );
};
