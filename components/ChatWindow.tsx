
import React, { useEffect, useRef } from 'react';
import { Message } from '../types';
import { MessageBubble } from './MessageBubble';
import { RobotIcon } from './icons/Icons';

interface ChatWindowProps {
  messages: Message[];
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ messages }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div 
      ref={scrollRef} 
      className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 sm:space-y-8 green-gradient-bg scroll-smooth custom-scrollbar"
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-6 sm:gap-8 min-h-full pb-10">
        {messages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-10 text-center animate-fade-in-up mt-20">
             <div className="relative mb-8 group">
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-150 group-hover:bg-primary/20 transition-all duration-700"></div>
                <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-border-light relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                   <RobotIcon className="h-16 w-16 text-primary" />
                </div>
             </div>
             <h2 className="text-3xl font-black text-text-primary tracking-tight mb-4">How can I help you today?</h2>
             <p className="text-lg text-text-secondary font-bold max-w-sm mx-auto leading-relaxed">
                Ask about crops, pests, market prices, or weather in your native language.
             </p>
             <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
                <div className="bg-white/60 p-4 rounded-2xl border border-border-light text-sm font-black text-primary hover:bg-white transition-all cursor-pointer shadow-sm">
                   "Best fertilizer for Wheat?"
                </div>
                <div className="bg-white/60 p-4 rounded-2xl border border-border-light text-sm font-black text-primary hover:bg-white transition-all cursor-pointer shadow-sm">
                   "Check Tomota Mandi prices"
                </div>
             </div>
          </div>
        ) : (
          messages.map((msg, index) => (
            <MessageBubble key={index} message={msg} />
          ))
        )}
      </div>
    </div>
  );
};
