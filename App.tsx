
import React, { useState, useEffect, useRef } from 'react';
import { ChatWindow } from './components/ChatWindow';
import { ChatInput } from './components/ChatInput';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { streamChatResponse, analyzeImage } from './services/geminiService';
import { Message, Role, Language, View, User } from './types';
import { useTextToSpeech } from './hooks/useTextToSpeech';
import { LanguageSelector } from './components/LanguageSelector';
import { Login } from './components/Login';
import { translations } from './lib/translations';
import { LoadingOverlay } from './components/LoadingOverlay';
import { ImageUpload } from './components/ImageUpload';
import { MarketFinder } from './components/MarketFinder';
import { LandingPage } from './components/LandingPage';
import { auth } from './lib/firebase';
import { signOut } from 'firebase/auth';

const LOCAL_STORAGE_KEY = 'krishi-bandhu-messages';
const LOCAL_STORAGE_LANG_KEY = 'krishi-bandhu-language';
const LOCAL_STORAGE_USER_KEY = 'krishi-bandhu-user';

const getInitialMessage = (languageName: string, t: any): Message => ({
  role: Role.ASSISTANT,
  content: t.initialBotMessage(languageName),
  id: 1, 
});

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    try {
        const savedUser = localStorage.getItem(LOCAL_STORAGE_USER_KEY);
        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        return null;
    }
  });

  const [languageInfo, setLanguageInfo] = useState<Language | null>(() => {
    try {
        const savedLang = localStorage.getItem(LOCAL_STORAGE_LANG_KEY);
        return savedLang ? JSON.parse(savedLang) : null;
    } catch (error) {
        console.error("Failed to load language from localStorage", error);
        return null;
    }
  });

  const [t, setT] = useState(() => {
    const savedLang = localStorage.getItem(LOCAL_STORAGE_LANG_KEY);
    if (savedLang) {
        try {
            const parsedLang: Language = JSON.parse(savedLang);
            const langKey = parsedLang.code as keyof typeof translations;
            return translations[langKey] || translations['en-GB'];
        } catch (error) {
            console.error("Failed to parse language from localStorage", error);
        }
    }
    return translations['en-GB'];
  });
  
  const getInitialView = (): View => {
    if (!user) return View.LANDING;
    if (!languageInfo) return View.LANGUAGE_SELECTOR;
    return View.DASHBOARD;
  };
  
  const [currentView, setCurrentView] = useState<View>(getInitialView());
  
  const [messages, setMessages] = useState<Message[]>(() => {
    if (!languageInfo) return [];
    try {
      const savedMessages = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedMessages) {
        const parsedMessages = JSON.parse(savedMessages);
        if (Array.isArray(parsedMessages) && parsedMessages.length > 0) {
          return parsedMessages;
        }
      }
    } catch (error) {
      console.error("Failed to load messages from localStorage", error);
    }
    const langKey = languageInfo.code as keyof typeof translations;
    const initialT = translations[langKey] || translations['en-GB'];
    return [getInitialMessage(languageInfo.name, initialT)];
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { speak, isSpeaking, stopSpeaking } = useTextToSpeech();
  const [isAutoPlayAudio, setIsAutoPlayAudio] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    // Ensure light theme
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  useEffect(() => {
    if (!languageInfo) return;
    try {
      if (messages.length === 1 && messages[0].id === 1) {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      } else if (messages.length > 0) {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(messages));
      }
    } catch (error) {
        console.error("Failed to save messages to localStorage", error);
    }
  }, [messages, languageInfo]);
  
  const handleLoginSuccess = (userData: User) => {
    localStorage.setItem(LOCAL_STORAGE_USER_KEY, JSON.stringify(userData));
    setUser(userData);
    setCurrentView(languageInfo ? View.DASHBOARD : View.LANGUAGE_SELECTOR);
  };

  const handleLogout = async () => {
    try {
        await signOut(auth);
        localStorage.removeItem(LOCAL_STORAGE_USER_KEY);
        localStorage.removeItem(LOCAL_STORAGE_LANG_KEY);
        localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (error) {
        console.error("Failed to sign out:", error);
    } finally {
        setUser(null);
        setLanguageInfo(null);
        setMessages([]);
        setCurrentView(View.LANDING);
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
      setMessages(prev => {
          const lastMessage = prev[prev.length - 1];
          if(lastMessage.role === Role.ASSISTANT && lastMessage.content === "...") {
              return prev.slice(0, -1);
          }
          if (lastMessage.role === Role.ASSISTANT && lastMessage.content.endsWith('...')) {
              lastMessage.content = lastMessage.content.slice(0,-3) + ` [${t.stopped}]`;
          }
          return [...prev];
      });
    }
  };
  
  const handleLanguageSelect = (lang: Language) => {
    const langKey = lang.code as keyof typeof translations;
    const selectedTranslations = translations[langKey] || translations['en-GB'];

    setT(selectedTranslations);
    setIsTransitioning(true);

    setTimeout(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_LANG_KEY, JSON.stringify(lang));
            setLanguageInfo(lang);
            setMessages([getInitialMessage(lang.name, selectedTranslations)]);
            setCurrentView(View.DASHBOARD);
        } catch (error) {
            console.error("Failed to save language to localStorage", error);
            setError("Could not save your language preference. Please try again.");
        } finally {
            setIsTransitioning(false);
        }
    }, 500);
  };

  const handleNewChat = () => {
    handleStop();
    stopSpeaking();
    if (languageInfo) {
      setMessages([getInitialMessage(languageInfo.name, t)]);
    }
  };

  const handleImageAnalysis = async (imageData: { mimeType: string; data: string }) => {
    if (!languageInfo) return;

    setCurrentView(View.CHAT);
    setError(null);
    setIsLoading(true);

    const userImageMessage: Message = {
      role: Role.USER,
      content: t.imageUpload.analyzing,
      image: imageData,
      id: Date.now(),
    };
    const newBotMessage: Message = { role: Role.ASSISTANT, content: "...", id: Date.now() + 1 };
    
    setMessages(prev => [...prev, userImageMessage, newBotMessage]);

    try {
      const analysisText = await analyzeImage(imageData, languageInfo.name);
      
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newBotMessage.id ? { ...msg, content: analysisText } : msg
        ).map(msg => 
          msg.id === userImageMessage.id ? { ...msg, content: '' } : msg 
        )
      );

      if (isAutoPlayAudio) {
        speak(analysisText);
      }

    } catch (err) {
      console.error("Image analysis failed:", err);
      const errorMessage = t.apiError;
      setError(errorMessage);
      setMessages(prev => {
        const filtered = prev.filter(m => m.id !== newBotMessage.id);
        const updatedUserMessage = { ...userImageMessage, content: t.imageUpload.analysisFailed };
        return [...filtered.slice(0, -1), updatedUserMessage];
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async (text: string, image?: { mimeType: string; data: string }) => {
    if (isLoading || !languageInfo) return;
    
    setError(null);
    setIsLoading(true);

    const newUserMessage: Message = { role: Role.USER, content: text, image, id: Date.now() };
    const newBotMessage: Message = { role: Role.ASSISTANT, content: "...", id: Date.now() + 1 };
    
    setMessages(prev => [...prev, newUserMessage, newBotMessage]);

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      let fullResponse = "";
      const stream = streamChatResponse(text, languageInfo.name, image, abortController.signal);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev =>
          prev.map(msg =>
            msg.id === newBotMessage.id ? { ...msg, content: fullResponse + "..." } : msg
          )
        );
      }
      
      setMessages(prev =>
        prev.map(msg =>
          msg.id === newBotMessage.id ? { ...msg, content: fullResponse } : msg
        )
      );

      if (isAutoPlayAudio) {
        speak(fullResponse);
      }

    } catch (err: any) {
       if (err.name === 'AbortError') {
        return;
      }
      console.error(err);
      const errorMessage = t.apiError;
      setError(errorMessage);
      setMessages(prev => {
          const filtered = prev.filter(m => m.id !== newBotMessage.id);
          return [...filtered, {role: Role.ASSISTANT, content: errorMessage, id: Date.now()}];
      });
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case View.LANDING:
        return <LandingPage onStart={() => setCurrentView(View.LOGIN)} />;

      case View.LOGIN:
        return <Login onLogin={handleLoginSuccess} t={t} onBack={() => setCurrentView(View.LANDING)} />;

      case View.LANGUAGE_SELECTOR:
        return <LanguageSelector onLanguageSelect={handleLanguageSelect} />;
      
      case View.DASHBOARD:
        if (!languageInfo || !user) {
          setCurrentView(View.LANGUAGE_SELECTOR);
          return null;
        }
        return <Dashboard 
          onNavigateToChat={() => setCurrentView(View.CHAT)}
          onNavigateToImageUpload={() => setCurrentView(View.IMAGE_UPLOAD)}
          onNavigateToMarketFinder={() => setCurrentView(View.MARKET_FINDER)}
          languageCode={languageInfo.code} 
          t={t} 
          user={user}
          onLogout={handleLogout} 
        />;

      case View.IMAGE_UPLOAD:
        return <ImageUpload 
            onAnalyze={handleImageAnalysis}
            onBack={() => setCurrentView(View.DASHBOARD)}
            t={t}
        />;

      case View.MARKET_FINDER:
        if (!languageInfo) return null;
        return <MarketFinder 
            onBack={() => setCurrentView(View.DASHBOARD)}
            languageName={languageInfo.name}
            t={t}
        />;
      
      case View.CHAT:
        return (
          <div className="flex flex-col h-screen green-gradient-bg font-sans transition-colors duration-300">
            <Header 
              isAutoPlayAudio={isAutoPlayAudio} 
              onToggleAudio={() => setIsAutoPlayAudio(!isAutoPlayAudio)} 
              isSpeaking={isSpeaking}
              onNewChat={handleNewChat}
              onBackToDashboard={() => setCurrentView(View.DASHBOARD)}
            />
            <ChatWindow messages={messages} />
            <div className="p-4 bg-white/80 backdrop-blur-md border-t border-border-light transition-colors duration-300">
              {error && <p className="text-red-500 text-center text-sm mb-2">{error}</p>}
              <ChatInput onSend={handleSend} isLoading={isLoading} onStop={handleStop} t={t} />
            </div>
          </div>
        );
      
      default:
        return <LandingPage onStart={() => setCurrentView(View.LOGIN)} />;
    }
  };

  return (
    <div className="h-screen w-screen relative green-gradient-bg text-text-primary">
      {(isTransitioning || (isLoading && currentView !== View.CHAT)) && <LoadingOverlay text={isTransitioning ? t.preparingDashboard : t.imageUpload.analyzing} />}
      {renderContent()}
    </div>
  );
};

export default App;
