
import React from 'react';
import { Message } from '../types';
import { RobotIcon, UserIcon, VolumeUpIcon } from './icons/Icons';

interface MessageBubbleProps {
  message: Message;
}

const speak = (text: string) => {
  const utterance = new SpeechSynthesisUtterance(text);
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isBot = message.role === 'assistant';

  return (
    <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} w-full animate-fade-in-up group`}>
      <div className={`flex items-start gap-3 sm:gap-4 max-w-[90%] sm:max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 h-10 w-10 sm:h-12 sm:w-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110 ${
          isBot ? 'bg-primary text-white rotate-3' : 'bg-white text-primary border border-border-light -rotate-3'
        }`}>
          {isBot ? <RobotIcon className="h-6 w-6" /> : <UserIcon className="h-6 w-6" />}
        </div>

        {/* Bubble */}
        <div className="flex flex-col gap-2">
            <div className={`relative px-5 py-4 sm:px-6 sm:py-5 rounded-[2rem] shadow-xl premium-card-shadow transition-all duration-300 ${
              isBot 
                ? 'bg-white text-text-primary rounded-tl-lg border border-border-light' 
                : 'bg-primary text-white rounded-tr-lg shadow-primary/10'
            }`}>
              {message.content && (
                <div className="leading-relaxed font-bold text-base sm:text-lg whitespace-pre-wrap">
                  {message.content}
                </div>
              )}
              
              {message.image && (
                <div className={`mt-4 rounded-2xl overflow-hidden border-2 shadow-inner border-white/20 transition-transform duration-500 hover:scale-[1.02]`}>
                  <img src={message.image} alt="Crop" className="w-full max-h-80 object-cover" />
                </div>
              )}

              {/* Bot Action Bar */}
              {isBot && message.content && (
                <div className="absolute -bottom-10 left-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                        onClick={() => speak(message.content)} 
                        className="p-2 transition-all active:scale-90 bg-white border border-border-light text-text-tertiary hover:text-primary rounded-xl shadow-sm hover:shadow-md"
                        title="Read out loud"
                    >
                        <VolumeUpIcon className="h-4 w-4" />
                    </button>
                    <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary/60">Voice Assistance</span>
                </div>
              )}
            </div>
            
            {/* Timestamp / Info */}
            <div className={`flex items-center gap-2 px-2 text-[10px] font-black uppercase tracking-tighter opacity-0 group-hover:opacity-60 transition-opacity ${isBot ? 'justify-start text-text-tertiary' : 'justify-end text-text-tertiary'}`}>
               {isBot ? 'AI Expert' : 'You'} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
      </div>
    </div>
  );
};
