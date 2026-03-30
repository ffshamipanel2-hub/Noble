
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ChevronDown, 
  Lock, 
  Layers, 
  Cpu, 
  Globe2, 
  Network,
  ArrowRight,
  RefreshCcw,
  EyeOff,
  Terminal,
  Clock,
  UserCheck,
  Loader2,
  Activity,
  Fingerprint,
  Moon,
  Sun,
  ShieldCheck
} from 'lucide-react';
import { translations, Language, AREA_OPTIONS } from './constants';

/**
 * VERCEL DEPLOYMENT & SECURITY CONFIGURATION:
 * 
 * 1. Environment Variables:
 *    In your Vercel Project Dashboard, go to Settings -> Environment Variables.
 *    Add the following keys:
 *    - TELEGRAM_BOT_TOKEN
 *    - TELEGRAM_CHAT_ID
 * 
 * Note: Check for 'process' existence to prevent white screen crashes.
 */
const TELEGRAM_CONFIG = {
  BOT_TOKEN: (typeof process !== 'undefined' ? process.env.TELEGRAM_BOT_TOKEN : null) || "8468236184:AAFI6IvOIwYEQwaM_ufNurHRjXD2OBG879I",
  CHAT_ID: (typeof process !== 'undefined' ? process.env.TELEGRAM_CHAT_ID : null) || "5693957092"
};

/**
 * NobleLogo - Custom SVG implementation of the Nobel Domain emblem.
 */
const NobleLogo: React.FC<{ className?: string; size?: number }> = ({ className = "", size = 48 }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 500 500" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={`${className} drop-shadow-sm`}
    style={{ overflow: 'visible' }}
  >
    <defs>
      <linearGradient id="glimmerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="transparent" />
        <stop offset="50%" stopColor="#c5a059" stopOpacity="0.8" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
      <linearGradient id="glimmerGradientReverse" x1="100%" y1="0%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="transparent" />
        <stop offset="50%" stopColor="#e1c699" stopOpacity="0.6" />
        <stop offset="100%" stopColor="transparent" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Layer 1: Clockwise Outer Glimmer Ring */}
    <g className="animate-glimmer-rotate" style={{ transformOrigin: 'center' }}>
      <circle 
        cx="250" cy="250" r="242" 
        stroke="url(#glimmerGradient)" 
        strokeDasharray="220 540"
        className="animate-glimmer-pulse"
        filter="url(#glow)"
      />
    </g>

    {/* Layer 2: Counter-Clockwise Inner Glimmer Ring */}
    <g className="animate-glimmer-rotate-reverse" style={{ transformOrigin: 'center' }}>
      <circle 
        cx="250" cy="250" r="236" 
        stroke="url(#glimmerGradientReverse)" 
        strokeDasharray="140 620"
        className="animate-glimmer-pulse"
        style={{ animationDelay: '-2s' }}
      />
    </g>

    {/* Layer 3: High-Speed Dash Sweep */}
    <circle 
      cx="250" cy="250" r="248" 
      stroke="#c5a059" 
      strokeWidth="0.5" 
      strokeDasharray="50 950"
      className="animate-shimmer-dash"
      style={{ opacity: 0.4 }}
    />

    {/* Main Circular Borders */}
    <circle cx="250" cy="250" r="230" stroke="#c5a059" strokeWidth="5" />
    <circle cx="250" cy="250" r="222" stroke="#c5a059" strokeWidth="2" />
    <circle cx="250" cy="250" r="200" stroke="#c5a059" strokeWidth="1" />
    
    {/* Crown Emblem */}
    <path 
      d="M250 70 C270 110 300 130 310 170 C310 200 290 220 250 220 C210 220 190 200 190 170 C200 130 230 110 250 70 Z" 
      fill="#c5a059" 
    />
    <path 
      d="M250 150 C265 170 280 180 280 200 L220 200 C220 180 235 170 250 150 Z" 
      fill="#1a1a1a"
    />
    <path 
      d="M315 140 C330 180 340 210 340 230 L310 230 C305 200 295 180 280 160 Z" 
      fill="#c5a059" 
    />
    <path 
      d="M185 140 C170 180 160 210 160 230 L190 230 C195 200 205 180 220 160 Z" 
      fill="#c5a059" 
    />

    {/* Lower Emblem Background */}
    <path 
      d="M140 330 Q250 410 360 330 L340 430 Q250 480 160 430 Z" 
      fill="#c5a059"
    />

    {/* Horse Silhouette */}
    <path 
      d="M210 380 Q220 365 240 365 Q260 365 285 385 L290 405 L260 405 Q260 425 240 435 L230 405 L210 405 Z" 
      fill="black" 
    />

    {/* Cushion Banner */}
    <path 
      d="M60 220 Q250 180 440 220 L440 320 Q250 360 60 320 Z" 
      fill="#c5a059" 
      stroke="#1a1a1a"
      strokeWidth="2"
    />

    {/* Typography */}
    <text 
      x="250" y="295" textAnchor="middle" fill="#1a1a1a" 
      style={{ fontSize: '100px', fontFamily: 'serif', transform: 'scale(0.8, 1.2)', transformOrigin: '250px 295px' }}
    >
      NOBLE
    </text>
    <text 
      x="250" y="385" textAnchor="middle" fill="#1a1a1a" 
      style={{ fontSize: '60px', fontFamily: 'serif', letterSpacing: '4px', transform: 'scale(0.7, 1.1)', transformOrigin: '250px 385px' }}
    >
      DOMAIN
    </text>

    {/* Slogan */}
    <path id="sloganCurve" d="M130 415 Q250 495 370 415" fill="transparent" />
    <text fill="#c5a059" style={{ fontSize: '28px', fontFamily: 'serif', fontStyle: 'italic' }}>
      <textPath href="#sloganCurve" startOffset="50%" textAnchor="middle">
        Guiding Your Business Forward
      </textPath>
    </text>
  </svg>
);

// --- Intersection Observer Component ---
const RevealOnScroll: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.1 });
    
    if (domRef.current) {
      observer.observe(domRef.current);
    }
    
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`${className} transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
    >
      {children}
    </div>
  );
};

// --- Custom Diagram Components ---
const NetworkTopologyDiagram: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center p-12 bg-[#FDFDFD] dark:bg-noble-slate relative overflow-hidden group">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#f1f1f1_0%,_transparent_70%)] dark:bg-[radial-gradient(circle_at_center,_#2a2a2a_0%,_transparent_70%)] opacity-50"></div>
      <svg viewBox="0 0 400 300" className="w-full max-w-md relative z-10">
        <g stroke="#E8E8E6" strokeWidth="1" strokeDasharray="4 4" className="group-hover:stroke-noble-gold dark:stroke-[#333] transition-colors duration-1000">
          <circle cx="200" cy="150" r="110" fill="none" />
          <circle cx="200" cy="150" r="70" fill="none" />
        </g>
        {[0, 60, 120, 180, 240, 300].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const x = 200 + 110 * Math.cos(rad);
          const y = 150 + 110 * Math.sin(rad);
          return (
            <g key={i} className="transition-transform duration-700 hover:scale-110">
              <line x1="200" y1="150" x2={x} y2={y} stroke="#E8E8E6" className="dark:stroke-gray-700" strokeWidth="1" />
              <circle cx={x} cy={y} r="20" fill="white" className="dark:fill-noble-slate dark:stroke-gray-700" stroke="#E8E8E6" strokeWidth="1" />
              <circle cx={x} cy={y} r="5" fill={i % 2 === 0 ? "#c5a059" : "#1a1a1a"} className="dark:fill-noble-gold" />
            </g>
          );
        })}
        <circle cx="200" cy="150" r="40" fill="white" className="dark:fill-noble-dark shadow-lg" stroke="#c5a059" strokeWidth="1" />
        <path d="M190 150 L200 140 L210 150 L200 160 Z" fill="#c5a059" />
      </svg>
    </div>
  );
};

const FederatedFlowDiagram: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center p-12 bg-[#FDFDFD] dark:bg-noble-slate relative">
      <div className="flex flex-col md:flex-row gap-16 items-center justify-between w-full max-w-2xl relative z-10">
        <div className="flex flex-col items-center gap-6 group">
          <div className="bg-white dark:bg-noble-dark p-6 rounded-sm border border-noble-border dark:border-gray-800 shadow-sm flex flex-col items-center transition-all group-hover:border-noble-gold">
             <Cpu size={28} className="text-noble-gold mb-3" />
             <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Node Alpha</div>
          </div>
          <div className="h-12 w-px bg-noble-border dark:bg-gray-800"></div>
        </div>
        <div className="relative group">
          <div className="w-32 h-32 flex items-center justify-center rounded-full border border-noble-border dark:border-gray-800 bg-white dark:bg-noble-dark shadow-xl relative z-10 transition-transform duration-1000 group-hover:rotate-180">
            <RefreshCcw className="text-noble-gold animate-spin-slow" size={48} strokeWidth={0.5} />
          </div>
          <div className="absolute inset-0 bg-noble-gold/5 blur-3xl rounded-full scale-150 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        <div className="flex flex-col items-center gap-6 group">
          <div className="h-12 w-px bg-noble-border dark:bg-gray-800"></div>
          <div className="bg-white dark:bg-noble-dark p-6 rounded-sm border border-noble-border dark:border-gray-800 shadow-sm flex flex-col items-center transition-all group-hover:border-noble-gold">
             <Lock size={28} className="text-noble-dark dark:text-gray-300 mb-3" />
             <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Authority Z</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ResilienceConcentricDiagram: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[400px] flex items-center justify-center p-12 bg-[#FDFDFD] dark:bg-noble-slate relative overflow-hidden">
      <svg viewBox="0 0 400 400" className="w-full max-w-sm">
        <circle cx="200" cy="200" r="180" fill="none" stroke="#F1F1F1" className="dark:stroke-gray-900" strokeWidth="1" />
        <circle cx="200" cy="200" r="140" fill="none" stroke="#E8E8E6" className="dark:stroke-gray-800" strokeWidth="1" strokeDasharray="8 4" />
        <circle cx="200" cy="200" r="100" fill="none" stroke="#D1D1D1" className="dark:stroke-gray-700" strokeWidth="1" />
        <g className="animate-pulse-slow">
          <circle cx="200" cy="200" r="60" fill="white" className="dark:fill-noble-dark shadow-xl" stroke="#c5a059" strokeWidth="1.5" />
          <text x="200" y="204" textAnchor="middle" className="text-[9px] font-black fill-noble-gold uppercase tracking-[0.4em]">RESILIENT</text>
        </g>
        <circle cx="200" cy="20" r="6" fill="#c5a059" />
        <circle cx="380" cy="200" r="6" fill="#1a1a1a" className="dark:fill-gray-100" />
      </svg>
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('EN');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('noble_theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });
  const [selectedArea, setSelectedArea] = useState(AREA_OPTIONS[0]);
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date().toLocaleTimeString());
  
  const [visitorIp, setVisitorIp] = useState("...");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Sync RTL and Language
  useEffect(() => {
    const isRtl = lang === 'AR' || lang === 'AE';
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang.toLowerCase();
  }, [lang]);

  // Sync Dark Mode Class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('noble_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('noble_theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    const clockTimer = setInterval(() => setCurrentTime(new Date().toLocaleTimeString()), 1000);
    
    fetch("https://api.ipify.org?format=json")
      .then(res => res.json())
      .then(data => setVisitorIp(data.ip))
      .catch(() => setVisitorIp("Tracking Encrypted"));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(clockTimer);
    };
  }, []);

  const t = useMemo(() => translations[lang], [lang]);

  const handleLangChange = (l: Language) => {
    setLang(l);
    setIsLangMenuOpen(false);
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const isConfigMissing = !TELEGRAM_CONFIG.BOT_TOKEN || !TELEGRAM_CONFIG.CHAT_ID;

    if (isConfigMissing) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      (e.target as HTMLFormElement).reset();
      setIsSubmitting(false);
      return;
    }

    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get('name') as string,
      org: formData.get('org') as string,
      role: formData.get('role') as string,
      area: selectedArea,
      referrer: formData.get('referrer') as string,
      relationship: formData.get('relationship') as string,
      description: formData.get('description') as string,
      ip: visitorIp,
      device: navigator.userAgent,
      time: new Date().toLocaleString()
    };

    const message = `
📩 *New Access Request: Noble Domain*
---
👤 *Identity:* ${payload.name}
🏢 *Organization:* ${payload.org}
💼 *Role:* ${payload.role}
🎯 *Area:* ${payload.area}

🤝 *Referral:* ${payload.referrer}
🔗 *Relationship:* ${payload.relationship}

📝 *Context:* 
_${payload.description || "No description provided."}_

---
🌐 *Technical Metadata:*
• *IP:* \`${payload.ip}\`
• *Time:* ${payload.time}
• *Device:* _${payload.device.substring(0, 50)}..._
    `;

    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_CONFIG.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: TELEGRAM_CONFIG.CHAT_ID,
          text: message,
          parse_mode: "Markdown"
        })
      });

      if (response.ok) {
        setSubmitStatus('success');
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error("API Connection Error");
      }
    } catch (error) {
      console.error("Transmission failed:", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const expertiseIcons = [
    <Network className="w-10 h-10 text-noble-gold stroke-[0.75]" />,
    <Layers className="w-10 h-10 text-noble-gold stroke-[0.75]" />,
    <Cpu className="w-10 h-10 text-noble-gold stroke-[0.75]" />,
    <Globe2 className="w-10 h-10 text-noble-gold stroke-[0.75]" />
  ];

  const languageLabels: Record<Language, string> = {
    EN: 'English',
    ZH: '中文',
    DE: 'Deutsch',
    FR: 'Français',
    KO: '한국어',
    AR: 'العربية',
    AE: 'عربي (إماراتي)'
  };

  return (
    <div className="min-h-screen bg-noble-offwhite dark:bg-noble-pitch text-slate-900 dark:text-noble-offwhite font-sans selection:bg-noble-gold/20">
      
      {/* Precision Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? 'bg-white/95 dark:bg-noble-dark/95 backdrop-blur-md py-4 border-b border-noble-border dark:border-gray-800 shadow-sm' : 'bg-noble-dark text-white py-8'
      }`}>
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <NobleLogo size={scrolled ? 48 : 64} className="transition-all duration-500" />
            <div className="flex flex-col">
              <span className={`font-serif font-bold tracking-[0.3em] text-sm md:text-lg leading-none transition-colors ${scrolled ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
                {t.navTitle}
              </span>
              <span className="text-[8px] tracking-[0.4em] text-gray-500 font-black uppercase mt-1.5">{t.navSubtitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-6 md:gap-10">
            <div className={`hidden lg:flex items-center gap-8 text-[9px] tracking-[0.3em] font-black uppercase ${scrolled ? 'text-gray-400 dark:text-gray-500' : 'text-gray-500'}`}>
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></div>
                Encrypted Session
              </div>
              <div className="flex items-center gap-2">
                <Clock size={12} />
                {currentTime}
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleDarkMode}
                className={`p-2 rounded-full transition-all border ${
                  scrolled 
                    ? 'border-noble-border dark:border-gray-800 hover:bg-noble-offwhite dark:hover:bg-gray-800' 
                    : 'border-gray-700 hover:bg-white/10'
                }`}
                title={isDarkMode ? "Light Mode" : "Night Vision Mode"}
              >
                {isDarkMode ? <Sun size={16} className="text-noble-gold" /> : <Moon size={16} className="text-noble-gold" />}
              </button>

              <div className="relative">
                <button 
                  onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                  className={`flex items-center gap-3 text-[10px] font-black tracking-[0.2em] transition-all uppercase px-4 py-2 border rounded-sm ${
                    scrolled ? 'border-noble-border dark:border-gray-800 hover:bg-noble-offwhite dark:hover:bg-gray-800 text-slate-900 dark:text-white' : 'border-gray-700 hover:bg-white/5'
                  }`}
                >
                  {lang}
                  <ChevronDown size={14} className={`transform transition-transform ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLangMenuOpen && (
                  <div className="absolute end-0 top-full mt-3 w-48 bg-white dark:bg-noble-dark border border-noble-border dark:border-gray-800 py-4 shadow-2xl rounded-sm animate-fade-in">
                    {(Object.keys(languageLabels) as Language[]).map((l) => (
                      translations[l] && (
                        <button
                          key={l}
                          onClick={() => handleLangChange(l)}
                          className={`w-full text-start px-6 py-2.5 text-[10px] tracking-widest hover:bg-noble-gold hover:text-white transition-all uppercase font-bold ${
                            lang === l ? 'text-noble-gold' : 'text-gray-400 dark:text-gray-500'
                          }`}
                        >
                          {languageLabels[l]}
                        </button>
                      )
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Cinematic Hero */}
      <header className="relative bg-noble-dark text-white min-h-screen flex items-center px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#2a2a2a_0%,_transparent_70%)]"></div>
          <div className="w-full h-px bg-noble-gold/20 animate-scan"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10 pt-20">
          <RevealOnScroll>
            <div className="text-[11px] font-black tracking-[0.6em] text-noble-gold mb-10 uppercase border-s-2 border-noble-gold ps-6">
              {t.heroTagline}
            </div>
            <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl leading-[1.05] mb-12 text-gray-100 font-medium tracking-tight">
              {t.heroTitle.split(' ').map((word, i) => (
                <span key={i} className={i > 2 ? 'italic font-light text-gray-400' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-xl md:text-3xl text-gray-400 leading-relaxed max-w-3xl mb-24 font-light">
              {t.heroDescription}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {t.values.map((val, idx) => (
                <div key={idx} className="group flex flex-col gap-4">
                  <span className="text-[9px] font-black tracking-[0.4em] text-noble-gold opacity-50 group-hover:opacity-100 transition-opacity">PROTOCOL_0{idx + 1}</span>
                  <span className="text-[11px] tracking-[0.3em] text-gray-500 group-hover:text-white transition-colors uppercase font-bold leading-relaxed">{val}</span>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </header>

      {/* Briefings Status - High Contrast */}
      <section className="bg-white dark:bg-noble-pitch px-8 py-40 md:py-60 border-b border-noble-border dark:border-gray-900 relative">
        <div className="max-w-5xl mx-auto">
          <RevealOnScroll className="text-center">
            <div className="inline-flex items-center gap-6 mb-16 text-noble-gold">
               <div className="w-12 h-px bg-noble-gold/20"></div>
               <EyeOff size={24} />
               <div className="w-12 h-px bg-noble-gold/20"></div>
            </div>
            <h2 className="text-[12px] font-black tracking-[0.6em] text-gray-300 dark:text-gray-700 mb-14 uppercase">
              {t.briefingsTitle}
            </h2>
            <p className="font-serif text-3xl md:text-5xl lg:text-6xl text-slate-900 dark:text-noble-offwhite leading-tight font-light max-w-4xl mx-auto">
              "{t.briefingsText}"
            </p>
            <div className="mt-24 flex flex-wrap justify-center gap-16 text-[9px] tracking-[0.4em] font-black text-gray-400 dark:text-gray-600 uppercase">
               <div className="flex items-center gap-3"><Activity size={14} className="text-noble-gold" /> Identity Verification</div>
               <div className="flex items-center gap-3"><Fingerprint size={14} className="text-noble-gold" /> Bio-Signature Audit</div>
               <div className="flex items-center gap-3"><Terminal size={14} className="text-noble-gold" /> End-to-End Encryption</div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Expertise Cards */}
      <section className="bg-noble-offwhite dark:bg-noble-dark px-8 py-40 md:py-60">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="mb-32">
            <span className="text-[11px] font-black tracking-[0.5em] text-noble-gold uppercase block mb-8">Expertise Vectors</span>
            <h2 className="font-serif text-5xl md:text-7xl text-slate-900 dark:text-white font-medium tracking-tight">{t.whatIsInsideTitle}</h2>
          </RevealOnScroll>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {t.whatIsInsideItems.map((item, idx) => (
              <RevealOnScroll key={idx}>
                <div className="bg-white dark:bg-noble-slate p-12 md:p-20 border border-noble-border dark:border-gray-800 shadow-sm group hover:border-noble-gold transition-all duration-700 cursor-default h-full flex flex-col">
                  <div className="mb-12 group-hover:scale-110 transition-transform duration-700">
                    {expertiseIcons[idx]}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium text-slate-900 dark:text-noble-offwhite mb-6 group-hover:text-noble-gold transition-colors">{item.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 font-light leading-relaxed text-lg mb-10 flex-grow">{item.description}</p>
                  <div className="pt-8 border-t border-noble-border dark:border-gray-800 flex items-center justify-between">
                     <span className="text-[9px] font-black tracking-widest text-gray-300 dark:text-gray-600 uppercase">Classified Access Only</span>
                     <ArrowRight size={18} className="text-noble-border dark:text-gray-700 group-hover:text-noble-gold group-hover:translate-x-2 transition-all rtl:rotate-180 rtl:group-hover:-translate-x-2" />
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Case Patterns - Immersive Visuals */}
      <section className="bg-white dark:bg-noble-pitch px-8 py-40 md:py-60 border-y border-noble-border dark:border-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="mb-40 text-center">
            <h2 className="font-serif text-5xl md:text-8xl text-slate-900 dark:text-white font-light tracking-tight">{t.casePatternsTitle}</h2>
          </RevealOnScroll>

          <div className="space-y-60">
            {t.casePatternsItems.map((item, idx) => (
              <RevealOnScroll key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-20 lg:gap-40 items-center`}>
                <div className="w-full lg:w-3/5 border border-noble-border dark:border-gray-800 shadow-2xl rounded-sm overflow-hidden bg-white dark:bg-noble-slate group">
                   {idx === 0 && <NetworkTopologyDiagram />}
                   {idx === 1 && <FederatedFlowDiagram />}
                   {idx === 2 && <ResilienceConcentricDiagram />}
                   <div className="absolute top-6 right-6 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-[8px] tracking-[0.2em] font-black text-gray-400 dark:text-gray-600 uppercase glass-light px-3 py-1 border border-noble-border dark:border-gray-800">Model_Proprietary</span>
                   </div>
                </div>
                <div className="w-full lg:w-2/5 space-y-10">
                   <div className="flex items-center gap-6">
                      <div className="w-16 h-px bg-noble-gold"></div>
                      <span className="text-[10px] font-black tracking-[0.5em] text-noble-gold uppercase">Architecture_0{idx + 1}</span>
                   </div>
                   <p className="font-serif text-3xl md:text-4xl text-slate-800 dark:text-gray-300 leading-tight font-light italic">
                     {item.description}
                   </p>
                   <div className="flex gap-16 pt-8">
                      <div className="space-y-2">
                        <div className="text-[9px] font-black tracking-widest text-gray-400 dark:text-gray-600 uppercase">Complexity</div>
                        <div className="flex gap-1">
                           {[1,2,3,4,5].map(i => <div key={i} className={`w-6 h-1 ${i <= (idx === 0 ? 3 : idx === 1 ? 5 : 4) ? 'bg-noble-gold' : 'bg-gray-100 dark:bg-gray-800'}`}></div>)}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-[9px] font-black tracking-widest text-gray-400 dark:text-gray-600 uppercase">Duration</div>
                        <div className="text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-widest">Multi-Cycle</div>
                      </div>
                   </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Access Form - Security Tiered */}
      <section className="bg-noble-offwhite dark:bg-noble-dark px-8 py-40 md:py-60 relative overflow-hidden" id="contact">
        <div className="max-w-4xl mx-auto relative z-10">
          <RevealOnScroll className="text-center mb-32">
            <h2 className="font-serif text-5xl md:text-8xl text-slate-900 dark:text-white mb-10 font-light">{t.accessTitle}</h2>
            <p className="text-gray-500 dark:text-gray-400 text-xl md:text-2xl font-light max-w-3xl mx-auto mb-16 leading-relaxed">
              {t.accessText}
            </p>
            <div className="inline-flex flex-col items-center gap-6">
               <span className="text-[11px] tracking-[0.6em] text-gray-400 dark:text-gray-600 uppercase font-black">{t.contactEmailLabel}</span>
               <a href="mailto:nobledomainlcc@gmail.com" className="text-2xl md:text-3xl font-light text-noble-gold hover:text-slate-900 dark:hover:text-white transition-colors border-b border-noble-gold/20 pb-2">
                 nobledomainlcc@gmail.com
               </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll>
            <form onSubmit={handleFormSubmit} className="bg-white dark:bg-noble-slate p-12 md:p-24 border border-noble-border dark:border-gray-800 shadow-2xl rounded-sm">
               <div className="flex justify-between items-center mb-20 border-b border-noble-border dark:border-gray-800 pb-10">
                  <h3 className="text-[11px] font-black tracking-[0.6em] text-gray-400 dark:text-gray-600 uppercase">
                    {t.formTitle}
                  </h3>
                  <UserCheck className="text-noble-gold" size={24} />
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{t.formFields.name}</label>
                    <input name="name" required type="text" className="w-full bg-transparent border-b border-noble-border dark:border-gray-800 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all font-light placeholder:text-gray-200 dark:placeholder:text-gray-700 text-lg" placeholder="Identity" />
                  </div>
                  
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{t.formFields.org}</label>
                    <input name="org" required type="text" className="w-full bg-transparent border-b border-noble-border dark:border-gray-800 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all font-light placeholder:text-gray-200 dark:placeholder:text-gray-700 text-lg" placeholder="Institution" />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{t.formFields.role}</label>
                    <input name="role" required type="text" className="w-full bg-transparent border-b border-noble-border dark:border-gray-800 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all font-light placeholder:text-gray-200 dark:placeholder:text-gray-700 text-lg" placeholder="Mandate / Role" />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em] block">{t.formFields.area}</label>
                    <div className="relative">
                      <select 
                        value={selectedArea}
                        onChange={(e) => setSelectedArea(e.target.value)}
                        className="w-full appearance-none bg-noble-offwhite dark:bg-noble-dark border border-noble-border dark:border-gray-800 rounded-sm ps-6 pe-12 py-4 text-[12px] text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all cursor-pointer uppercase tracking-widest font-black"
                      >
                        {AREA_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                      </select>
                      <ChevronDown className="absolute end-6 top-1/2 -translate-y-1/2 text-noble-gold pointer-events-none" size={16} />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{t.formFields.referrer}</label>
                    <input name="referrer" required type="text" className="w-full bg-transparent border-b border-noble-border dark:border-gray-800 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all font-light" />
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{t.formFields.relationship}</label>
                    <input name="relationship" required type="text" className="w-full bg-transparent border-b border-noble-border dark:border-gray-800 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all font-light" />
                  </div>

                  <div className="md:col-span-2 space-y-3 pt-6">
                    <label className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.3em]">{t.formFields.description}</label>
                    <textarea name="description" rows={4} className="w-full bg-transparent border-b border-noble-border dark:border-gray-800 py-4 text-slate-900 dark:text-white focus:outline-none focus:border-noble-gold transition-all font-light resize-none placeholder:text-gray-200 dark:placeholder:text-gray-700 text-lg" placeholder="Context..."></textarea>
                  </div>

                  <div className="md:col-span-2 flex items-start gap-6 pt-10">
                    <div className="relative flex items-center h-6">
                      <input type="checkbox" id="ack" required className="w-5 h-5 rounded-sm bg-noble-offwhite dark:bg-noble-dark border-noble-border dark:border-gray-700 text-noble-gold focus:ring-noble-gold checked:bg-noble-gold cursor-pointer transition-colors" />
                    </div>
                    <label htmlFor="ack" className="text-[11px] text-gray-500 dark:text-gray-400 leading-relaxed cursor-pointer select-none font-medium">
                      {t.formFields.acknowledge}
                    </label>
                  </div>

                  <div className="md:col-span-2 pt-16">
                     <button 
                        disabled={isSubmitting}
                        type="submit" 
                        className="group relative w-full overflow-hidden bg-noble-dark text-white font-black py-8 text-[12px] tracking-[0.8em] uppercase transition-all hover:scale-[1.01] active:scale-98 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed border border-gray-800"
                      >
                       <span className="relative z-10 flex items-center justify-center gap-4">
                         {isSubmitting && <Loader2 className="animate-spin" size={20} />}
                         {isSubmitting ? 'Verifying...' : t.formFields.submit}
                       </span>
                       <div className="absolute inset-0 bg-noble-gold translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out"></div>
                     </button>

                     {submitStatus === 'success' && (
                       <div className="mt-12 p-8 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/50 animate-fade-in rounded-sm text-start">
                         <div className="flex items-start gap-6">
                           <ShieldCheck className="text-green-600 dark:text-green-500 flex-shrink-0 mt-1" size={28} />
                           <div className="space-y-4">
                             <h4 className="text-[11px] font-black text-green-800 dark:text-green-400 uppercase tracking-[0.3em]">Transmission Success</h4>
                             <p className="text-green-800 dark:text-green-300/80 text-[13px] leading-relaxed font-medium">
                               {t.formSuccessMessage}
                             </p>
                           </div>
                         </div>
                       </div>
                     )}
                     {submitStatus === 'error' && (
                       <div className="mt-12 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-[11px] tracking-[0.3em] text-center uppercase font-black animate-fade-in">
                         Authentication Failure. Please Retry.
                       </div>
                     )}

                     <div className="flex items-center justify-center gap-6 mt-12">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                        <p className="text-[10px] text-gray-400 dark:text-gray-600 tracking-[0.5em] uppercase font-black">Audit Node: Global Primary</p>
                     </div>
                  </div>
               </div>
            </form>
          </RevealOnScroll>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-white dark:bg-noble-pitch px-8 py-32 text-center border-t border-noble-border dark:border-gray-900 relative">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-20">
           <NobleLogo size={120} className="hover:scale-110 transition-transform duration-1000 cursor-pointer" />
           
           <div className="space-y-12">
             <p className="text-[12px] tracking-[0.6em] text-gray-400 dark:text-gray-500 uppercase max-w-2xl mx-auto leading-loose font-bold italic">
               Privately held. Owner and chair, Serena G. Caldwell. A private advisory firm operating by invitation and referral only.
             </p>
             <div className="flex items-center justify-center gap-12 pt-10 opacity-30">
                <div className="h-[1px] w-16 bg-noble-border dark:bg-gray-800"></div>
                <p className="text-[11px] font-black text-slate-900 dark:text-noble-offwhite tracking-[0.6em]">© NOBLE DOMAIN {new Date().getFullYear()}</p>
                <div className="h-[1px] w-16 bg-noble-border dark:bg-gray-800"></div>
             </div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
