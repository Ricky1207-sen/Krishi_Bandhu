
import React, { useEffect, useState, useMemo, useRef } from 'react';
import { AgriBotLogoIcon, CheckIcon, MarketIcon, PlantIcon, RobotIcon, SunIcon, ChevronRightIcon, BoltIcon, LeafIcon, XCircleIcon, MenuIcon } from './icons/Icons';

interface LandingPageProps {
  onStart: () => void;
}

const NavLink: React.FC<{ href: string; label: string; onClick?: () => void }> = ({ href, label, onClick }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="text-text-secondary hover:text-primary font-bold transition-colors text-lg lg:text-lg py-2 lg:py-0 block"
  >
    {label}
  </a>
);

// --- PREMIUM BACKGROUND DECORATIONS ---

const FieldLines: React.FC<{ color: string }> = ({ color }) => (
  <div className="absolute inset-0 pointer-events-none opacity-30 overflow-hidden">
    <svg viewBox="0 0 1000 1000" className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={color} stopOpacity="0" />
          <stop offset="50%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[...Array(10)].map((_, i) => (
        <path
          key={i}
          d={`M -100 ${150 + i * 100} Q 500 ${200 + i * 100 + (i % 2 ? 60 : -60)} 1100 ${150 + i * 100}`}
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="1.2"
          className="animate-glow-line"
          style={{ 
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${18 + i}s`,
            strokeDasharray: '300 700'
          }}
        />
      ))}
    </svg>
  </div>
);

const DataParticles: React.FC = () => {
  const particles = useMemo(() => {
    return [...Array(10)].map((_, i) => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() * 3 + 2,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 12 + 12}s`
    }));
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
      {particles.map((p, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-primary/20 blur-[1px] animate-float-slow"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
            animationDuration: p.duration
          }}
        />
      ))}
    </div>
  );
};

// --- INTERACTIVE HERO VISUAL ---

const InteractiveHeroVisual: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-square sm:aspect-video lg:aspect-square flex items-center justify-center group"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full animate-pulse-slow"></div>

      {/* Main Container - The "Digital Twin" Field */}
      <div 
        className="relative w-full h-full rounded-[2.5rem] sm:rounded-[3.5rem] overflow-hidden border-4 border-border-light shadow-2xl transition-transform duration-500 ease-out"
        style={{
          transform: `perspective(1000px) rotateY(${mousePos.x * 5}deg) rotateX(${-mousePos.y * 5}deg)`
        }}
      >
        {/* Base Field Image */}
        <img 
          src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1200&auto=format&fit=crop" 
          alt="Smart Field" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* SVG Grid Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <svg className="w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
             {[...Array(8)].map((_, i) => (
                <line key={i} x1="0" y1={i * 12.5} x2="100" y2={i * 12.5} stroke="white" strokeWidth="0.1" />
             ))}
             {[...Array(8)].map((_, i) => (
                <line key={i} x1={i * 12.5} y1="0" x2={i * 12.5} y2="100" stroke="white" strokeWidth="0.1" />
             ))}
          </svg>
        </div>

        {/* AI Scan Pulse */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-full h-40 bg-gradient-to-b from-transparent via-primary/20 to-transparent animate-scan"></div>
        </div>

        {/* Interactive Sensor Nodes */}
        {[
          { top: '30%', left: '40%' },
          { top: '65%', left: '20%' },
          { top: '50%', left: '70%' },
          { top: '80%', left: '55%' },
        ].map((node, i) => (
          <div 
            key={i} 
            className="absolute h-4 w-4 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center animate-pulse shadow-glow cursor-pointer group/node transition-transform hover:scale-150"
            style={{ top: node.top, left: node.left }}
          >
            <div className="h-1.5 w-1.5 rounded-full bg-primary animate-ping-slow"></div>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-text-primary text-[10px] font-bold px-2 py-1 rounded shadow-lg opacity-0 group-hover/node:opacity-100 transition-opacity whitespace-nowrap">
               Sensor Data: Optimal
            </div>
          </div>
        ))}
      </div>

      {/* Floating HUD Cards */}
      <div 
        className="absolute top-4 left-4 sm:top-10 sm:left-6 lg:top-14 lg:-left-6 z-20 glass-card p-4 sm:p-5 rounded-3xl shadow-2xl transition-transform duration-500 ease-out shimmer"
        style={{
          transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`
        }}
      >
        <div className="flex items-center gap-2 sm:gap-3 mb-1">
          <MarketIcon className="h-5 w-5 sm:h-6 sm:w-6 text-action-yellow" />
          <span className="font-black text-text-primary text-base sm:text-base uppercase tracking-wider">Mandi Forecast</span>
        </div>
        <div className="text-xl sm:text-3xl font-black text-primary tracking-tighter">₹2,450 <span className="text-[10px] sm:text-xs font-black text-green-600 ml-1">▲ +2.4%</span></div>
      </div>

      <div 
        className="absolute bottom-6 right-4 sm:bottom-16 sm:right-6 lg:bottom-20 lg:-right-6 z-20 glass-card p-4 sm:p-5 rounded-3xl shadow-2xl transition-transform duration-500 ease-out shimmer"
        style={{
          transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`
        }}
      >
        <div className="flex items-center gap-2 sm:gap-3 mb-2">
          <PlantIcon className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          <span className="font-black text-text-primary text-base sm:text-base uppercase tracking-wider">AI Health Scan</span>
        </div>
        <div className="text-sm sm:text-sm font-bold text-text-secondary leading-relaxed max-w-[140px] sm:max-w-[180px]">
          Confidence: 98.2%<br/>
          No pests detected in Sector 4.
        </div>
      </div>
    </div>
  );
};

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; color: string; borderColor: string }> = ({ icon, title, description, color, borderColor }) => {
  const iconElement = icon as React.ReactElement<any>;
  const originalClassName = iconElement?.props?.className || '';
  
  return (
    <div className={`group relative bg-white p-6 sm:p-8 rounded-[2rem] premium-card-shadow border border-border-light card-hover-lift overflow-hidden ${borderColor}`} style={{ borderTopWidth: '4px' }}>
      <div className="absolute -right-6 -top-6 w-32 h-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-700"></div>
      <div className={`h-12 w-12 sm:h-14 sm:w-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-500 ${color} group-hover:scale-110 shadow-sm`}>
        {React.isValidElement(icon) 
          ? React.cloneElement(iconElement, { 
              className: `${originalClassName} h-6 w-6 sm:h-7 sm:w-7` 
            }) 
          : icon}
      </div>
      <h3 className="text-xl font-black text-text-primary mb-3 tracking-tight">{title}</h3>
      <p className="text-text-secondary leading-relaxed text-lg sm:text-lg font-medium">{description}</p>
    </div>
  );
};

const Step: React.FC<{ number: string; title: string; description: string }> = ({ number, title, description }) => (
  <div className="flex gap-4 sm:gap-6 items-start group">
    <div className="flex flex-col items-center">
      <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-primary text-white flex items-center justify-center font-black text-lg sm:text-xl flex-shrink-0 shadow-lg shadow-primary/20 group-hover:rotate-6 transition-all duration-300">
        {number}
      </div>
      <div className="w-0.5 h-8 bg-gradient-to-b from-primary/40 to-transparent mt-2 hidden sm:block"></div>
    </div>
    <div>
      <h4 className="text-lg sm:text-xl font-black text-text-primary mb-1 sm:mb-2 tracking-tight">{title}</h4>
      <p className="text-text-secondary leading-relaxed text-lg sm:text-lg font-medium">{description}</p>
    </div>
  </div>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen green-gradient-bg transition-colors duration-300 selection:bg-primary selection:text-white overflow-x-hidden">
      
      {/* Sticky Premium Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || isMenuOpen ? 'bg-white/90 backdrop-blur-2xl border-b border-border-light py-3 shadow-lg shadow-primary/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer z-50 group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative">
                <AgriBotLogoIcon className="h-8 w-8 sm:h-9 sm:w-9 text-primary relative z-10 transition-transform group-hover:scale-110" strokeWidth="4" />
                <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse-slow"></div>
            </div>
            <div>
              <span className="text-lg sm:text-xl font-black text-text-primary tracking-tighter block leading-none">Krishi Bandhu</span>
              <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-primary font-black block mt-1">Farmer's Friend</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <NavLink href="#home" label="Home" />
            <NavLink href="#features" label="Features" />
            <NavLink href="#how-it-works" label="Process" />
            <NavLink href="#impact" label="Impact" />
          </div>

          <div className="flex items-center gap-3 sm:gap-4 z-50">
            <div className="hidden lg:flex items-center gap-6">
              <button 
                onClick={onStart} 
                className="text-text-primary font-black hover:text-primary transition-colors text-lg"
              >
                Login
              </button>
              <button 
                onClick={onStart} 
                className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-xl font-black shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:scale-105 active:scale-95 text-lg"
              >
                Get Started
              </button>
            </div>

            {/* Mobile Menu Trigger */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2.5 text-text-primary bg-white/80 rounded-xl transition-all border border-border-light"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <XCircleIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-24 sm:pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden green-gradient-bg transition-colors">
        <div className="absolute inset-0 bg-mesh-gradient animate-mesh pointer-events-none opacity-50"></div>
        <FieldLines color="#2E7D32" />
        <DataParticles />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-black text-base mb-6 border border-primary/20 backdrop-blur-md animate-pulse-slow shadow-sm">
              <BoltIcon className="h-4 w-4" />
              Powered by Google Gemini 2.5 AI
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-text-primary leading-[1.1] tracking-tighter mb-6 transition-colors">
              AI-Powered <span className="text-primary drop-shadow-[0_0_20px_rgba(46,125,50,0.15)]">Farming</span> for a New India
            </h1>
            <p className="text-xl sm:text-xl lg:text-2xl text-text-secondary font-bold leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              Krishi Bandhu delivers high-precision crop advice, Mandi prices, and pest diagnosis in your own language.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button 
                onClick={onStart}
                className="group bg-primary hover:bg-primary-dark text-white px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-black text-lg sm:text-xl shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all flex items-center justify-center gap-2 active:scale-95 hover:scale-105"
              >
                Get Started Now
                <ChevronRightIcon className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white/80 backdrop-blur-md text-text-primary border border-border-light px-8 sm:px-10 py-3.5 sm:py-4 rounded-2xl font-black text-lg sm:text-xl hover:bg-white transition-all shadow-lg active:scale-95">
                Explore Demo
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <InteractiveHeroVisual />
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-8 sm:py-10 bg-white/60 backdrop-blur-md border-y border-border-light transition-colors duration-300 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-x-8 sm:gap-x-12 lg:gap-x-16 gap-y-6 items-center text-text-secondary font-black uppercase tracking-[0.2em] text-xs sm:text-sm lg:text-base">
          <div className="flex items-center gap-2">
            <CheckIcon className="h-4 w-4 text-primary" /> Google AI 2.5
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon className="h-4 w-4 text-primary" /> 9+ Languages
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon className="h-4 w-4 text-primary" /> Real-time Mandi
          </div>
          <div className="flex items-center gap-2">
            <CheckIcon className="h-4 w-4 text-primary" /> Voice Control
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16 sm:mb-20 max-w-3xl mx-auto">
            <h2 className="text-primary font-black uppercase tracking-[0.25em] text-sm sm:text-base mb-4">Expert Intelligence</h2>
            <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary leading-tight tracking-tighter">Everything you need to grow better.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            <FeatureCard 
              icon={<RobotIcon className="text-primary" />}
              title="AI Advisor"
              description="Ask questions in 9+ languages. Get expert crop management advice via natural voice interaction."
              color="bg-primary/10"
              borderColor="border-t-primary"
            />
            <FeatureCard 
              icon={<MarketIcon className="text-action-yellow" />}
              title="Market IQ"
              description="Track real-time prices across 3000+ Mandis. Get data-driven price alerts for maximum profit."
              color="bg-amber-50"
              borderColor="border-t-action-yellow"
            />
            <FeatureCard 
              icon={<PlantIcon className="text-action-blue" />}
              title="Disease Detection"
              description="Upload photos of pests or diseased leaves. Instant identification and actionable cures."
              color="bg-sky-50"
              borderColor="border-t-action-blue"
            />
            <FeatureCard 
              icon={<LeafIcon className="text-primary" />}
              title="Soil Intelligence"
              description="Custom fertilizer schedules based on soil tests and local climate patterns for optimal yield."
              color="bg-primary/10"
              borderColor="border-t-secondary"
            />
            <FeatureCard 
              icon={<SunIcon className="text-action-yellow" />}
              title="Micro-Weather"
              description="Hyper-local weather forecasts with specific alerts for frost, rain, and humidity thresholds."
              color="bg-amber-50"
              borderColor="border-t-amber-500"
            />
            <FeatureCard 
              icon={<BoltIcon className="text-action-purple" />}
              title="Seamless Voice"
              description="Designed for accessibility. Navigate the entire platform using voice commands without typing."
              color="bg-violet-50"
              borderColor="border-t-action-purple"
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 lg:py-32 bg-white/40 backdrop-blur-sm transition-colors duration-300 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
          <div className="order-2 lg:order-1">
            <h2 className="text-primary font-black uppercase tracking-[0.25em] text-sm sm:text-base mb-4">User Journey</h2>
            <h3 className="text-3xl sm:text-4xl font-black text-text-primary leading-tight tracking-tighter mb-12 sm:mb-16">Four simple steps to transform your field.</h3>
            
            <div className="space-y-8 sm:space-y-10">
              <Step number="01" title="Choose Your Language" description="Adapts instantly to your native tongue, making technology feel personal and easy." />
              <Step number="02" title="Voice your Query" description="Speak naturally into the microphone or take a quick photo of your crop." />
              <Step number="03" title="Deep AI Analysis" description="Processes data from satellites, market APIs, and agricultural databases." />
              <Step number="04" title="Get Expert Results" description="Receive immediate voice-narrated instructions to boost your crop health." />
            </div>
          </div>
          
          <div className="relative group order-1 lg:order-2 px-4 sm:px-0">
             <div className="absolute -inset-4 sm:-inset-6 bg-primary/10 rounded-[3rem] blur-2xl transition-all duration-700"></div>
             <div className="relative rounded-[2rem] sm:rounded-[2.5rem] shadow-xl z-10 w-full overflow-hidden aspect-[4/3] sm:aspect-auto border-4 border-border-light transition-all duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop" 
                  alt="Farmer in field" 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                  loading="lazy"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="impact" className="py-20 lg:py-32 relative overflow-hidden bg-primary transition-all">
        <FieldLines color="#ffffff" />
        <div className="max-w-5xl mx-auto px-6 text-center text-white relative z-10">
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-8 leading-tight tracking-tighter">
            Empower Your Field with Intelligence
          </h2>
          <p className="text-xl sm:text-2xl text-emerald-50 mb-12 max-w-2xl mx-auto font-bold leading-relaxed opacity-90">
            Join the agricultural revolution today. One platform, total farming control.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <button 
              onClick={onStart}
              className="w-full sm:w-auto bg-white text-primary px-10 lg:px-12 py-4 lg:py-5 rounded-2xl font-black text-xl lg:text-2xl shadow-xl hover:bg-emerald-50 transition-all active:scale-95 hover:scale-105"
            >
              Start Free Today
            </button>
            <button 
              onClick={onStart}
              className="w-full sm:w-auto bg-primary-dark text-white px-10 lg:px-12 py-4 lg:py-5 rounded-2xl font-black text-xl lg:text-2xl shadow-lg border border-white/40 hover:bg-primary-dark/80 transition-all active:scale-95"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 lg:py-24 bg-white/60 border-t border-border-light transition-colors duration-300 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 relative z-10">
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <AgriBotLogoIcon className="h-8 w-8 text-primary" strokeWidth="4" />
              <span className="text-xl sm:text-2xl font-black text-text-primary tracking-tighter">Krishi Bandhu</span>
            </div>
            <p className="text-lg sm:text-lg text-text-secondary max-w-sm font-bold leading-relaxed">
              Leading the way in digital agriculture through accessible AI. Ensuring every farmer has a digital expert.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-text-primary uppercase tracking-[0.2em] text-xs">Platform</h4>
            <ul className="space-y-3 text-base text-text-secondary font-bold">
              <li><a href="#" className="hover:text-primary transition-colors">AI Advisor</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Market Pulse</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Pest Scan</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-black text-text-primary uppercase tracking-[0.2em] text-xs">Company</h4>
            <ul className="space-y-3 text-base text-text-secondary font-bold">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-border-light flex flex-col sm:flex-row justify-between items-center gap-6 relative z-10">
          <p className="text-text-tertiary text-sm font-black tracking-tight uppercase">© 2025 Krishi Bandhu AI Global.</p>
          <div className="flex gap-8 text-text-tertiary text-sm font-black uppercase tracking-[0.2em]">
             <a href="#" className="hover:text-primary transition-all">TW</a>
             <a href="#" className="hover:text-primary transition-all">LI</a>
             <a href="#" className="hover:text-primary transition-all">IG</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
