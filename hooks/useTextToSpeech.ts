
import { useState, useEffect } from 'react';

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    const synth = window.speechSynthesis;
    // Cleanup function to cancel any ongoing speech when component unmounts
    return () => {
       // Also ensure isSpeaking is reset if component unmounts while speaking.
      if (synth.speaking) {
        setIsSpeaking(false);
        synth.cancel();
      }
    };
  }, []);

  const speak = (text: string) => {
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel(); // Stop any current speech
    }
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synth.speak(utterance);
  };

  const stopSpeaking = () => {
    const synth = window.speechSynthesis;
    if (synth.speaking) {
      synth.cancel();
      setIsSpeaking(false);
    }
  };

  return { isSpeaking, speak, stopSpeaking };
};
