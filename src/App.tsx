import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronDown, 
  X, 
  ArrowRight, 
  Search, 
  FileText, 
  Sliders,
  Zap,
  Menu,
  ShieldCheck,
  Globe,
  Lock,
  Mail,
  Loader2,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import consultationImg from '@/assets/image_7540a3.jpeg';

/**
 * Themis LITIGATION PLATFORM
 * Multi-Module Ecosystem Portal
 */

export interface CaseRecord {
  id: string;
  outcome: string;
  title: string;
  snippet: string;
}

export const CASE_DATABASE: CaseRecord[] = [
  {
    id: "Case1",
    outcome: "followed",
    title: "M.M.T.C. Ltd. v. Medchl Chemicals and Pharma (P) Ltd., (2002) 1 SCC 234",
    snippet: "Held that anyone can set the criminal law in motion by filing a complaint of facts constituting an offence before a Magistrate. Filing for or on behalf of payee satisfies Section 142 of the N.I. Act."
  },
  {
    id: "Case2",
    outcome: "considered",
    title: "Janki Vashdeo Bhojwani v. Indusind Bank Ltd., (2005) 2 SCC 217",
    snippet: "Order 3 Rules 1 & 2 CPC empowers power-of-attorney holders to act on behalf of principal, but 'acts' does not include deposing as a witness in place of principal without personal knowledge."
  },
  {
    id: "Case3",
    outcome: "referred to",
    title: "Vishwa Mitter v. O.P. Poddar, (1983) 4 SCC 701",
    snippet: "Held that anyone can set the criminal law in motion before a Magistrate entitled to take cognizance unless the statute specifically limits competence to file the complaint."
  },
  {
    id: "Case4",
    outcome: "distinguished",
    title: "Pradeep Mohanbay v. Minguel Carlos Dias, 2000 (1) Bom. L.R. 908",
    snippet: "Bombay High Court judgment regarding whether a power of attorney holder can depose in place of the principal without personal knowledge of facts."
  },
  {
    id: "Case5",
    outcome: "approved",
    title: "Shambhu Dutt Shastri v. State of Rajasthan, 1986 2 WLN 713 (Raj.)",
    snippet: "Held that a general power-of-attorney holder can appear, plead and act on behalf of the party, but cannot become a witness in the capacity of the plaintiff."
  }
];

export interface SolutionModule {
  id: string;
  tag: string;
  title: string;
  desc: string;
  link: string;
}

export const SOLUTIONS_DATA: SolutionModule[] = [
  {
    id: "Module 1",
    tag: "Module 1",
    title: "Precedent Analysis & Outcome Prediction",
    desc: "Input text case & generate likely outcome with relevant precedents.",
    link: "http://localhost:5174"
  },
  {
    id: "Module 2",
    tag: "Module 2",
    title: "Document Analyzer",
    desc: "Ingest 500+ pages of mixed bundles, auto-build editable fact matrices, and pinpoint multi-file conflicts.",
    link: "http://localhost:3001"
  },
  {
    id: "Module 3",
    tag: "Module 3",
    title: "AI Chatbot",
    desc: "Simulate adversarial opposing counsel, uncover evidentiary gaps, and auto-generate line-by-line cross-exam questions.",
    link: "http://localhost:5000"
  }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'product'>('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('counsel@themis.ai');
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isBannerVisible, setIsBannerVisible] = useState(true);
  const [activeTab, setActiveTab] = useState('Case assessment');
  const [isScrolled, setIsScrolled] = useState(false);

  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileAccordion, setActiveMobileAccordion] = useState<string | null>(null);
  const [activeMobileModuleId, setActiveMobileModuleId] = useState<string | null>(null);

  const headerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Microservice Routing Handlers
  const openPrecedentAnalysis = () => {
    window.open('http://localhost:5174', '_blank');
  };

  const openChatbot = () => {
    window.open('http://localhost:5000', '_blank');
  };

  const openDocAnalyzer = () => {
    window.open('http://localhost:3001', '_blank');
  };

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
    setIsAuthenticated(true);
    setIsLoginModalOpen(false);
    setCurrentPage('home');
  };

  // Hover delay triggers
  const handleSolutionsMouseEnter = () => {
    if (window.innerWidth >= 1024) {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      setIsSolutionsOpen(true);
    }
  };

  const handleSolutionsMouseLeave = () => {
    if (window.innerWidth >= 1024) {
      hoverTimeoutRef.current = setTimeout(() => {
        setIsSolutionsOpen(false);
      }, 250);
    }
  };

  // Scroll listener for sticky header
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false);
        setIsAccountMenuOpen(false);
      }
    };

    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSolutionsOpen(false);
        setIsMobileMenuOpen(false);
        setIsLoginModalOpen(false);
        setIsAccountMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const workflowTabs = [
    {
      id: 'Case assessment',
      title: 'Case assessment',
      description: 'Quickly synthesize thousands of documents to identify key facts, timelines, and legal theories early in the matter.'
    },
    {
      id: 'Discovery',
      title: 'Discovery',
      description: 'Automate document review and privilege logs with higher accuracy and consistency than traditional methods.'
    },
    {
      id: 'Analysis',
      title: 'Analysis',
      description: 'Ingest 500+ pages of mixed bundles, auto-build editable fact matrices, and pinpoint multi-file conflicts.'
    },
    {
      id: 'Drafting',
      title: 'Drafting',
      description: 'Generate first drafts of motions, briefs, and correspondence tailored to specific jurisdictions and judge preferences.'
    },
    {
      id: 'Trial preparation',
      title: 'Trial preparation',
      description: 'Simulate adversarial opposing counsel, uncover evidentiary gaps, and auto-generate line-by-line cross-exam questions.'
    }
  ];

  return (
    <div id="themis-root" className="min-h-screen bg-[#F9F8F6] font-sans text-[#0B0B0C] selection:bg-black selection:text-white overflow-x-hidden">
      
      {/* 1. ANNOUNCEMENT BANNER */}
      <AnimatePresence>
        {isBannerVisible && (
          <motion.div 
            id="banner"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#0B0B0C] text-white py-3 px-6 relative z-[70] text-center overflow-hidden"
          >
            <div className="flex items-center justify-center gap-2 text-sm font-medium">
              <span>Themis Agents execute litigation intelligence end-to-end.</span>
              <button onClick={openDocAnalyzer} className="underline underline-offset-4 hover:text-zinc-400 transition-colors inline-flex items-center gap-1 cursor-pointer">
                Launch Analyzer <ArrowRight size={14} />
              </button>
            </div>
            <button 
              id="close-banner"
              onClick={() => setIsBannerVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. STICKY HEADER */}
      <div className="relative z-[60]">
        <nav 
          id="header-nav" 
          ref={headerRef}
          className={`sticky top-0 w-full z-50 transition-all duration-300 border-b ${
            isSolutionsOpen || isMobileMenuOpen
              ? 'bg-white border-zinc-200 py-4 shadow-md'
              : isScrolled 
                ? 'bg-[#F9F8F6]/80 backdrop-blur-lg border-black/5 py-3' 
                : 'bg-[#F9F8F6] border-transparent py-5'
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-12">
              <h1 
                id="logo" 
                onClick={() => { 
                  setCurrentPage('home'); 
                  setIsSolutionsOpen(false); 
                  setIsMobileMenuOpen(false); 
                }} 
                className="text-2xl font-serif font-bold tracking-tighter cursor-pointer"
              >
                Themis
              </h1>
              
              {/* Desktop Nav */}
              <div id="desktop-menu" className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-zinc-500 tracking-wider uppercase">
                <button 
                  id="nav-btn-platform" 
                  onClick={() => {
                    setCurrentPage(currentPage === 'home' ? 'product' : 'home');
                    setIsSolutionsOpen(false);
                  }}
                  className={`flex items-center gap-1 transition-colors cursor-pointer ${currentPage === 'product' ? 'text-black font-semibold' : 'hover:text-black'}`}
                >
                  About <ChevronDown size={12} className="mt-0.5" />
                </button>
                
                {/* Solutions Tab */}
                <div 
                  className="relative h-full flex items-center"
                  onMouseEnter={handleSolutionsMouseEnter}
                  onMouseLeave={handleSolutionsMouseLeave}
                >
                  <button 
                    id="nav-btn-solutions" 
                    onClick={() => setIsSolutionsOpen(!isSolutionsOpen)}
                    aria-expanded={isSolutionsOpen}
                    aria-haspopup="menu"
                    className={`flex items-center gap-1 transition-colors cursor-pointer py-2 ${isSolutionsOpen ? 'text-black' : 'hover:text-black'}`}
                  >
                    Solutions 
                    <ChevronDown 
                      size={12} 
                      className={`mt-0.5 transition-transform duration-300 ${isSolutionsOpen ? 'rotate-180 text-black' : ''}`} 
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {!isAuthenticated ? (
                <button 
                  id="login-btn" 
                  onClick={() => setIsLoginModalOpen(true)}
                  className="hidden sm:flex items-center gap-1 text-[13px] font-medium px-4 py-2 hover:bg-black/5 rounded-full transition-colors cursor-pointer text-zinc-500 hover:text-black tracking-wider uppercase"
                >
                  Login <ChevronDown size={12} />
                </button>
              ) : (
                <div className="relative hidden sm:block">
                  <button 
                    id="account-btn" 
                    onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                    className="flex items-center gap-2 text-[13px] font-medium px-4 py-2 bg-[#111112] text-white rounded-full hover:bg-zinc-800 transition-all cursor-pointer shadow-xs tracking-wider uppercase"
                  >
                    <div className="w-5 h-5 rounded-full bg-emerald-500 text-black font-bold flex items-center justify-center text-[10px]">
                      {userEmail ? userEmail[0].toUpperCase() : 'A'}
                    </div>
                    <span>Account</span>
                    <ChevronDown size={12} className={`transition-transform duration-200 ${isAccountMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isAccountMenuOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 5, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-64 bg-[#111112] border border-white/10 rounded-2xl p-4 shadow-2xl text-white z-50 font-sans"
                      >
                        <div className="flex items-center gap-3 pb-3 mb-3 border-b border-white/10">
                          <div className="w-8 h-8 rounded-full bg-emerald-500 text-black font-serif font-bold flex items-center justify-center text-sm shrink-0">
                            {userEmail ? userEmail[0].toUpperCase() : 'A'}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider">Signed in as</p>
                            <p className="text-xs font-medium text-white truncate">{userEmail}</p>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="px-2.5 py-1.5 text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg font-mono flex items-center gap-1.5">
                            <ShieldCheck size={12} />
                            <span>Enterprise License Active</span>
                          </div>
                          <button
                            onClick={() => {
                              setIsAuthenticated(false);
                              setIsAccountMenuOpen(false);
                            }}
                            className="w-full text-left px-2.5 py-2 text-xs font-medium text-red-400 hover:bg-white/5 rounded-xl transition-colors cursor-pointer flex items-center gap-2 mt-2"
                          >
                            <LogOut size={14} />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
              
              <button 
                id="demo-btn-header" 
                onClick={openChatbot} 
                className="bg-[#0B0B0C] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all active:scale-95 whitespace-nowrap cursor-pointer"
              >
                Chat with Themis AI
              </button>
              
              <button 
                id="mobile-menu-btn" 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 cursor-pointer text-[#0B0B0C]"
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* DESKTOP MEGA-MENU DROPDOWN */}
          <AnimatePresence>
            {isSolutionsOpen && (
              <motion.div
                id="solutions-dropdown"
                role="menu"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="absolute top-full left-0 w-full bg-white border-b border-gray-200 shadow-2xl py-10 px-6 sm:px-12 z-50"
                onMouseEnter={() => {
                  if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                }}
                onMouseLeave={handleSolutionsMouseLeave}
              >
                <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
                  <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                    {SOLUTIONS_DATA.map((item) => (
                      <a
                        key={item.id}
                        href={item.link}
                        target={item.link.startsWith('http') ? '_blank' : '_self'}
                        rel="noreferrer"
                        className="group block p-4 hover:bg-zinc-50/80 rounded-xl transition-all duration-200 border border-transparent hover:border-zinc-100"
                      >
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded w-fit mb-1.5 font-sans">
                          {item.tag}
                        </div>
                        <h4 className="text-[13px] font-sans font-bold text-zinc-900 group-hover:text-black transition-colors mb-1 flex items-center gap-1.5 uppercase tracking-wide">
                          {item.title}
                          <ArrowRight size={13} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-emerald-700 shrink-0" />
                        </h4>
                        <p className="text-gray-600 text-xs font-normal leading-relaxed font-sans">
                          {item.desc}
                        </p>
                      </a>
                    ))}
                  </div>

                  <div className="col-span-12 lg:col-span-4">
                    <div className="bg-zinc-50 border border-zinc-100/80 p-6 rounded-2xl h-full flex flex-col justify-between">
                      <div className="space-y-3">
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-zinc-400 block">Active Microservices</span>
                        <h5 className="text-base font-serif font-bold text-zinc-900">Legal Document Analyzer</h5>
                        <p className="text-zinc-600 text-xs leading-relaxed font-sans">
                          Process multi-page case files with OCR extraction and vector similarity indexing in real-time.
                        </p>
                      </div>
                      <button
                        onClick={openDocAnalyzer}
                        className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-black hover:bg-zinc-800 px-5 py-3 rounded-xl transition-all w-fit group font-sans cursor-pointer"
                      >
                        Launch Document Workspace 
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* MOBILE HAMBURGER MENU */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                id="mobile-nav-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="lg:hidden w-full bg-white border-b border-zinc-200 shadow-xl overflow-hidden absolute top-full left-0 max-h-[calc(100vh-80px)] overflow-y-auto z-50"
              >
                <div className="p-6 space-y-6">
                  <div className="space-y-4">
                    <button 
                      onClick={() => {
                        setCurrentPage(currentPage === 'home' ? 'product' : 'home');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-left text-sm font-semibold uppercase tracking-wider text-zinc-800 py-2 border-b border-zinc-100 flex justify-between items-center cursor-pointer"
                    >
                      <span>About Platform</span>
                      <ChevronDown size={14} />
                    </button>

                    <div className="border-b border-zinc-100 pb-2">
                      <button 
                        onClick={() => setActiveMobileAccordion(activeMobileAccordion === 'solutions' ? null : 'solutions')}
                        className="w-full text-left text-sm font-bold uppercase tracking-wider text-black py-2 flex justify-between items-center cursor-pointer"
                      >
                        <span>Solutions</span>
                        <ChevronDown size={14} className={`transition-transform duration-300 ${activeMobileAccordion === 'solutions' ? 'rotate-180 text-emerald-700' : ''}`} />
                      </button>

                      <AnimatePresence>
                        {activeMobileAccordion === 'solutions' && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-2 pt-2 space-y-3"
                          >
                            {SOLUTIONS_DATA.map((item) => (
                              <div key={item.id} className="border border-zinc-100 rounded-lg p-3 bg-zinc-50/50">
                                <a 
                                  href={item.link}
                                  target={item.link.startsWith('http') ? '_blank' : '_self'}
                                  rel="noreferrer"
                                  className="block"
                                >
                                  <span className="text-[8px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded tracking-wider mr-2 uppercase">
                                    {item.tag}
                                  </span>
                                  <span className="text-xs font-semibold text-zinc-900">{item.title}</span>
                                  <p className="text-zinc-600 text-[11px] leading-relaxed mt-1">{item.desc}</p>
                                </a>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col gap-3">
                    <button 
                      onClick={() => {
                        openChatbot();
                        setIsMobileMenuOpen(false);
                      }} 
                      className="w-full bg-[#0B0B0C] text-white py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-center cursor-pointer"
                    >
                      Chat with Themis AI
                    </button>
                    <button 
                      onClick={() => {
                        openDocAnalyzer();
                        setIsMobileMenuOpen(false);
                      }} 
                      className="w-full bg-zinc-100 text-black py-3 rounded-full text-xs font-semibold uppercase tracking-wider text-center cursor-pointer"
                    >
                      Document Analyzer
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <AnimatePresence>
          {isSolutionsOpen && (
            <motion.div
              id="solutions-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
              className="fixed inset-0 bg-black/10 backdrop-blur-xs z-40 cursor-pointer pointer-events-auto"
              onClick={() => setIsSolutionsOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>

      {currentPage === 'home' ? (
        <>
          {/* 3. HERO SECTION */}
          <header id="hero" className="pt-20 pb-16 md:pt-32 md:pb-24 px-6">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7">
                  <motion.h2 
                    id="hero-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-8xl font-serif leading-[0.95] tracking-tighter mb-4"
                  >
                    Reclaim Time <br className="hidden md:block" />
                    <span className="italic font-normal text-zinc-800">for Strategy</span>
                  </motion.h2>
                </div>
                <div className="lg:col-span-5 lg:pt-4">
                  <motion.div 
                    id="hero-desc-container"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-8"
                  >
                    <p id="hero-description" className="text-xl md:text-2xl text-zinc-500 leading-relaxed max-w-lg font-light">
                      Themis enables litigators to reduce manual work, redirect time to decision-making, and confidently deliver more favorable client outcomes.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <button 
                        id="demo-btn-hero" 
                        onClick={openChatbot} 
                        className="bg-[#0B0B0C] text-white px-8 py-4 rounded-full text-base font-medium hover:bg-zinc-800 transition-all flex items-center gap-2 group shadow-xl shadow-black/5 cursor-pointer"
                      >
                        Chat with Themis AI 
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                      
                      <div className="flex items-center gap-3 px-4 py-3 bg-white border border-black/5 rounded-2xl shadow-xs">
                        <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-serif text-xs">T</div>
                        <div>
                          <p className="text-xs text-zinc-400 italic">"Draft a motion to dismiss..."</p>
                          <p className="text-[10px] text-zinc-800 font-medium">Ready in 4.2s</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Hero Image Container with Quick Workflows */}
              <motion.div 
                id="hero-preview-container"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="mt-20 md:mt-32 relative aspect-[16/9] md:aspect-[21/9] bg-[#F2F1ED] rounded-2xl overflow-hidden border border-black/5 shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-zinc-200 via-white to-zinc-200 flex items-center justify-center p-3 md:p-8">
                  <div id="mock-app-frame" className="w-full h-full bg-white rounded-xl border border-black/5 shadow-2xl flex overflow-hidden">
                    
                    <div className="w-16 md:w-48 border-r border-black/5 bg-[#F9F8F6] hidden sm:block p-4 space-y-3 shrink-0">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-2.5 bg-black/5 rounded-full w-full" />
                      ))}
                    </div>

                    <div className="flex-1 flex flex-col bg-white overflow-hidden min-w-0">
                      <div className="h-10 border-b border-black/5 flex items-center px-4 gap-2 bg-[#FAF9F6] shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                        <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                        <div className="w-2.5 h-2.5 rounded-full bg-black/10" />
                      </div>

                      <div className="flex-1 grid md:grid-cols-12 overflow-hidden relative">
                        <div className="md:col-span-8 relative h-full min-h-[220px] bg-zinc-100 overflow-hidden">
                          <img 
                            src={consultationImg} 
                            alt="Legal Consultation" 
                            className="w-full h-full object-cover object-center" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent flex items-end p-4 md:p-6">
                            <div className="bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl flex items-center gap-3 shadow-xl w-full max-w-md border border-white/20">
                              <div className="w-8 h-8 bg-[#0B0B0C] rounded-full flex items-center justify-center text-white text-xs font-serif shrink-0 shadow-md">
                                T
                              </div>
                              <span className="text-xs md:text-sm font-serif italic text-zinc-800 tracking-tight font-medium">
                                How can I help with your litigation bundle today?
                              </span>
                            </div>
                          </div>
                        </div>

{/* Quick Workflows Routing */}
<div className="md:col-span-4 bg-[#F9F8F6] border-l border-black/5 p-4 flex flex-col gap-2 justify-center shrink-0">
  <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-bold">
    Quick Workflows
  </span>
  {[
    { label: 'Analyze Case Files', active: true, action: openDocAnalyzer },
    { label: 'Extract Precedents', active: false, action: openPrecedentAnalysis },
    { label: 'Draft Summary', active: false, action: openChatbot },
    { label: 'Chat with AI', active: false, action: openChatbot }
  ].map((item) => (
    <button 
      key={item.label}
      onClick={item.action} 
      className={`text-left text-xs px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer font-sans flex items-center justify-between group ${
        item.active 
          ? 'bg-[#0B0B0C] text-white border-[#0B0B0C] font-medium shadow-sm' 
          : 'bg-white text-zinc-700 border-black/5 hover:bg-zinc-100 hover:border-black/10'
      }`}
    >
      <span>{item.label}</span>
      <span className={`text-[10px] ${item.active ? 'text-zinc-400' : 'text-zinc-400 group-hover:text-black'}`}>
        →
      </span>
    </button>
  ))}
</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </header>

          {/* 4. 3-COLUMN FEATURE SECTION */}
          <section id="features" className="py-24 md:py-32 px-6">
            <div className="max-w-7xl mx-auto">
              <h3 id="features-title" className="text-3xl md:text-[40px] font-serif font-bold tracking-tight mb-20 max-w-2xl leading-tight">
                Explore every angle, <br className="hidden md:block"/>sharpen every argument.
              </h3>
              <div className="grid md:grid-cols-3 gap-x-12 gap-y-12">
                <FeatureItem 
                  id="feat-uncover"
                  icon={<Search size={24} />} 
                  title="Uncover critical details"
                  desc="Leave no stone unturned by quickly extracting key insights from thousands of documents."
                />
                <FeatureItem 
                  id="feat-automate"
                  icon={<Sliders size={24} />} 
                  title="Automate away the tedium"
                  desc="Delegate repetitive tasks and cumbersome workflows to Themis so you can stay focused on what matters."
                />
                <FeatureItem 
                  id="feat-accelerate"
                  icon={<FileText size={24} />} 
                  title="Accelerate legal writing"
                  desc="Overcome the blank page problem by moving quickly from first draft to polished legal prose."
                />
              </div>
            </div>
          </section>

          {/* 5. INTERACTIVE MOCK SECTION */}
          <section id="use-cases" className="bg-[#111112] text-[#F0F0F0] py-24 md:py-32 px-6 overflow-hidden border-t border-black">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
                <h2 className="text-4xl md:text-5xl font-serif tracking-tight">How litigation teams use Themis</h2>
                <p className="text-zinc-500 font-mono text-xs tracking-widest uppercase">Operating System for Law</p>
              </div>

              <div className="grid lg:grid-cols-12 gap-12 lg:gap-24">
                <div className="lg:col-span-5 space-y-4">
                  {workflowTabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                      <button
                        id={`tab-btn-${tab.id.toLowerCase().replace(/\s+/g, '-')}`}
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className="w-full group text-left transition-all duration-300 cursor-pointer"
                      >
                        <div className={`py-6 border-t ${isActive ? 'border-white' : 'border-white/10 group-hover:border-white/40'} transition-colors`}>
                          <h3 className={`text-2xl font-serif font-medium ${isActive ? 'text-white italic' : 'text-zinc-500'}`}>
                            {tab.title}
                          </h3>
                          <AnimatePresence>
                            {isActive && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden"
                              >
                                <p className="pt-4 text-zinc-400 text-base leading-relaxed max-w-md font-sans">
                                  {tab.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7">
                  <div className="bg-[#18181A] rounded-3xl border border-white/5 shadow-2xl min-h-[400px] md:aspect-[4/3] w-full relative overflow-hidden flex flex-col">
                    <div className="h-12 border-b border-white/5 bg-white/[0.02] flex items-center px-6 justify-between">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                        <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                        <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">Themis OS v4.2</div>
                    </div>

                    <div className="flex-1 p-6 md:p-10 relative bg-[#111112]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.3 }}
                          className="h-full"
                        >
                          {activeTab === 'Case assessment' && <CaseAssessmentMock cases={CASE_DATABASE} />}
                          {activeTab === 'Discovery' && <DiscoveryMock cases={CASE_DATABASE} />}
                          {activeTab === 'Analysis' && <AnalysisMock cases={CASE_DATABASE} />}
                          {activeTab === 'Drafting' && <DraftingMock cases={CASE_DATABASE} />}
                          {activeTab === 'Trial preparation' && <TrialPrepMock cases={CASE_DATABASE} />}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        <ProductOverviewPage setCurrentPage={setCurrentPage} />
      )}

      {/* 6. FLOATING ACTION BUTTON */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <motion.button 
          id="ask-Themis-fab"
          onClick={openChatbot}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-black pl-2 pr-6 py-2 rounded-full shadow-2xl flex items-center gap-3 border border-black/10 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center font-serif text-base font-semibold">T</div>
          <span className="font-semibold text-sm tracking-tight">Ask Themis</span>
        </motion.button>
      </div>

      {currentPage === 'home' && (
        <footer id="footer" className="bg-white py-20 border-t border-black/5 px-6">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
             <h2 id="footer-logo" className="text-3xl font-serif font-bold tracking-tighter">Themis</h2>
             <p id="copyright" className="text-zinc-400 text-xs tracking-wide">© 2026 Themis AI Corporation. All rights reserved.</p>
          </div>
        </footer>
      )}

      {/* LOGIN MODAL */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess} 
      />
    </div>
  );
}

// --- LOGIN MODAL ---

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

function LoginModal({ isOpen, onClose, onLoginSuccess }: LoginModalProps) {
  const [email, setEmail] = useState('counsel@themis.ai');
  const [password, setPassword] = useState('••••••••••••');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your work email');
      return;
    }
    setError('');
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess(email);
    }, 850);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-md bg-[#111112] border border-white/10 rounded-2xl p-8 text-white shadow-2xl z-10 font-sans"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white transition-colors cursor-pointer p-1 rounded-lg hover:bg-white/5"
            >
              <X size={20} />
            </button>

            <div className="mb-8 text-center space-y-2">
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl mx-auto flex items-center justify-center font-serif text-2xl font-bold mb-3 text-white">
                T
              </div>
              <h3 className="text-2xl font-serif font-bold tracking-tight text-white">
                Sign in to Themis
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                Access your law firm's encrypted workspace and litigation intelligence modules.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs font-medium text-center">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-zinc-300 uppercase tracking-wider font-mono block">
                  Work Email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="counsel@firm.com"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-hidden focus:border-white/30 font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-medium text-zinc-300 uppercase tracking-wider font-mono block">
                    Password
                  </label>
                  <a href="#" onClick={(e) => e.preventDefault()} className="text-[11px] text-zinc-400 hover:text-white transition-colors">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#18181A] border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 focus:outline-hidden focus:border-white/30 font-sans"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-white text-black font-medium text-sm py-3.5 rounded-xl hover:bg-zinc-200 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 mt-2 font-sans uppercase tracking-wider"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-black" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// --- HELPER COMPONENTS ---

interface FeatureItemProps {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
}

function FeatureItem({ id, icon, title, desc }: FeatureItemProps) {
  return (
    <div id={id} className="group cursor-pointer p-8 bg-white border border-black/5 rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-3 transition-all duration-300 ease-out transform">
      <div className="w-12 h-12 bg-[#F9F8F6] rounded-xl flex items-center justify-center mb-6 text-zinc-800 group-hover:bg-black group-hover:text-white transition-all duration-500">
        {icon}
      </div>
      <h4 className="text-xl font-serif font-bold mb-4">{title}</h4>
      <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

interface MockProps {
  cases: CaseRecord[];
}

const getOutcomeBadgeClass = (outcome: string) => {
  const norm = outcome.toLowerCase();
  if (norm === 'followed') return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
  if (norm === 'approved') return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
  if (norm === 'distinguished') return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
  if (norm === 'considered') return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
  return 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20';
};

function CaseAssessmentMock({ cases }: MockProps) {
  const defaultCase = cases.find(c => c.id === 'Case1') || cases[0];
  const [selectedCaseId, setSelectedCaseId] = useState(defaultCase.id);
  const selectedCase = cases.find(c => c.id === selectedCaseId) || defaultCase;

  return (
    <div id="case-assessment-mock" className="space-y-4 text-xs font-sans h-full flex flex-col justify-between">
      <div className="space-y-3">
        <div className="bg-white/5 border border-white/10 p-4 rounded-xl">
          <p className="text-zinc-400 font-mono text-[9px] uppercase tracking-wider mb-1">Prompt Input</p>
          <p className="text-sm text-zinc-300 italic font-serif">"Draft an early case assessment memo analyzing complaint competence under Section 142 of the Negotiable Instruments Act referencing M.M.T.C. Ltd. v. Medchl Chemicals (2002) 1 SCC 234."</p>
        </div>

        <div className="bg-zinc-800/40 border border-white/10 p-4 rounded-xl shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
              <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase font-mono">Memorandum: NI Act Section 142 Competency</span>
            </div>
            <span className="text-[10px] text-zinc-500 font-mono">{cases.length} authorities indexed</span>
          </div>

          <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2.5">
            {cases.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCaseId(c.id)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-tight transition-all cursor-pointer ${
                  selectedCase.id === c.id 
                    ? 'bg-white text-black font-semibold shadow-xs' 
                    : 'bg-white/5 text-zinc-400 hover:bg-white/10'
                }`}
              >
                {c.id}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <h5 className="font-serif italic text-sm text-white font-semibold leading-snug">{selectedCase.title}</h5>
            <div className="flex items-center gap-2">
              <span className={`text-[9px] uppercase tracking-wider font-mono font-bold px-1.5 py-0.5 rounded ${getOutcomeBadgeClass(selectedCase.outcome)}`}>
                {selectedCase.outcome.toUpperCase()}
              </span>
              <span className="text-zinc-500 text-[10px] font-sans">Ingested from database</span>
            </div>
            <p className="text-zinc-300 text-xs leading-relaxed font-sans mt-2 italic bg-white/[0.01] p-3 border-l-2 border-zinc-600 rounded">
              "{selectedCase.snippet}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DiscoveryMock({ cases }: MockProps) {
  return (
    <div id="discovery-mock" className="space-y-4 h-full flex flex-col justify-between">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-zinc-400 font-mono tracking-wider">DATABASE DISCOVERY REVIEW ({cases.length} EXTRACTED RECORDS)</span>
          <div className="flex gap-2 items-center">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-zinc-500 font-mono">Live Link</span>
          </div>
        </div>
        <div className="bg-white/[0.01] border border-white/10 rounded-xl overflow-hidden divide-y divide-white/5">
          {cases.map((file) => (
            <div key={file.id} className="p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/[0.02] transition-colors">
              <div className="space-y-0.5 min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <FileText size={14} className="text-zinc-400 shrink-0" />
                  <span className="text-xs font-serif font-medium text-white tracking-tight truncate">{file.title}</span>
                </div>
                <p className="text-[11px] text-zinc-500 font-sans line-clamp-1 italic">"{file.snippet}"</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-[9px] uppercase font-mono tracking-wider px-2 py-0.5 rounded font-semibold ${getOutcomeBadgeClass(file.outcome)}`}>
                  {file.outcome.toUpperCase()}
                </span>
                <span className="text-[9px] font-mono text-zinc-600">{file.id}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AnalysisMock({ cases }: MockProps) {
  const [selectedId, setSelectedId] = useState(cases[0].id);
  const currentCase = cases.find(c => c.id === selectedId) || cases[0];
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = cases.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.snippet.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="analysis-mock" className="flex flex-col h-full gap-4 text-xs font-sans">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-9 pr-4 text-[11px] text-zinc-200 placeholder-zinc-500 focus:outline-hidden font-sans" 
            placeholder="Search precedent database..." 
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
        <div className="col-span-5 bg-white/[0.01] border border-white/5 rounded-xl overflow-y-auto max-h-[180px] p-1.5 space-y-1">
          {filteredCases.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedId(c.id)}
              className={`w-full text-left p-2 rounded-lg transition-all cursor-pointer ${
                selectedId === c.id ? 'bg-white/10 border border-white/10' : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-1">
                <span className="text-[9px] font-mono text-zinc-500">{c.id}</span>
                <span className={`text-[8px] font-mono uppercase px-1 py-0.2 rounded font-semibold ${getOutcomeBadgeClass(c.outcome)}`}>{c.outcome.toUpperCase()}</span>
              </div>
              <p className="text-[10px] font-serif text-zinc-300 font-medium line-clamp-1 leading-snug">{c.title}</p>
            </button>
          ))}
        </div>

        <div className="col-span-7 bg-white/[0.02] border border-white/5 rounded-xl p-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[9px] text-zinc-500 font-mono uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              <span>Verified Precedent Analysis</span>
            </div>
            <h5 className="font-serif italic font-semibold text-white leading-snug text-xs">{currentCase.title}</h5>
            <p className="text-zinc-300 leading-relaxed text-[11px] bg-white/[0.01] p-3 border-l border-zinc-600 rounded">
              <span className="text-white font-bold block mb-1">Extracted Snippet:</span>
              "{currentCase.snippet}"
            </p>
          </div>
          <div className="text-[9px] text-zinc-500 font-mono text-right mt-2">
            Status: <span className="text-emerald-400 font-bold uppercase">{currentCase.outcome.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function DraftingMock({ cases }: MockProps) {
  const DEFAULT_DRAFT = "MEMORANDUM OF LAW\n\nSUBJECT: POWER OF ATTORNEY WITNESS COMPETENCY UNDER ORDER 3 RULES 1 & 2 CPC\n\n";
  const [draftMemo, setDraftMemo] = useState(DEFAULT_DRAFT);

  const handleInsert = (snippet: string, title: string) => {
    setDraftMemo(prev => prev + `\nAs held in ${title}:\n"${snippet}"\n`);
  };

  return (
    <div id="drafting-mock" className="p-4 bg-[#18181A] rounded-xl border border-white/10 h-full flex flex-col justify-between text-xs font-sans">
      <div className="space-y-3">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <div className="flex items-center gap-2">
            <div className="px-2.5 py-0.5 bg-white/10 rounded text-[9px] font-mono uppercase tracking-wider text-white">Editor Workspace</div>
          </div>
          <button 
            onClick={() => setDraftMemo(DEFAULT_DRAFT)} 
            className="text-[9px] uppercase font-mono px-2 py-0.5 rounded hover:bg-white/5 text-zinc-400 hover:text-white cursor-pointer"
          >
            Clear Memo
          </button>
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7">
            <textarea 
              value={draftMemo}
              onChange={(e) => setDraftMemo(e.target.value)}
              className="w-full h-32 bg-[#111112] p-3 rounded-lg border border-white/5 font-sans text-xs text-zinc-300 focus:outline-hidden resize-none"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-1.5 max-h-32 overflow-y-auto">
            <span className="text-[9px] font-mono text-zinc-500 uppercase">Click to Insert Snippet:</span>
            {cases.map((c) => (
              <button 
                key={c.id}
                onClick={() => handleInsert(c.snippet, c.title)}
                className="p-1.5 bg-white/5 border border-white/5 hover:border-white/10 text-left rounded hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="flex justify-between items-center text-[8px] font-mono text-zinc-400 mb-0.5">
                  <span>{c.id}</span>
                  <span className="text-emerald-400 font-bold text-[8px]">INSERT ➕</span>
                </div>
                <p className="text-[9px] font-serif text-white font-semibold truncate">{c.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-white/5 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg text-[11px] border border-emerald-500/20 font-medium">
          <Zap size={12} className="shrink-0" />
          <span>Interactive Drafting Panel: Click precedents to construct your memorandum dynamically.</span>
        </div>
      </div>
    </div>
  );
}

function TrialPrepMock({ cases }: MockProps) {
  return (
    <div id="trial-prep-mock" className="grid grid-cols-2 gap-4 h-full text-xs font-sans">
      <div className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-3 flex flex-col justify-between">
        <div>
          <h6 className="text-[9px] font-bold text-zinc-500 font-mono tracking-widest uppercase mb-3">TRIAL STRATEGY OUTLINE</h6>
          <div className="space-y-2.5">
            <div className="flex gap-2 items-start">
              <span className="text-[10px] font-mono text-zinc-500 mt-0.5 font-bold">01</span>
              <p className="text-[11px] text-zinc-300 leading-snug">Rely on MMTC Ltd v. Medchl Chemicals to satisfy complaint locus standi.</p>
            </div>
            <div className="flex gap-2 items-start">
              <span className="text-[10px] font-mono text-zinc-500 mt-0.5 font-bold">02</span>
              <p className="text-[11px] text-zinc-300 leading-snug">Distinguish power-of-attorney witness testimony using the Janki Vashdeo rule.</p>
            </div>
          </div>
        </div>
        <span className="text-[9px] text-zinc-600 font-mono font-bold">2 strategy lines loaded</span>
      </div>

      <div className="bg-white/5 border border-white/5 p-4 rounded-xl space-y-3 flex flex-col justify-between">
        <div>
          <h6 className="text-[9px] font-bold text-zinc-500 font-mono tracking-widest uppercase mb-3">VERIFIED CASE EXHIBITS</h6>
          <div className="space-y-2 max-h-32 overflow-y-auto">
             {cases.map((c, idx) => (
                <div key={c.id} className="flex gap-2 items-center text-[11px] text-zinc-300 bg-white/[0.01] hover:bg-white/[0.04] p-1.5 rounded transition-colors border border-white/5">
                  <div className="w-4 h-4 bg-white/10 rounded flex items-center justify-center font-mono text-[9px] text-zinc-400 shrink-0 font-bold">
                    E{idx + 1}
                  </div>
                  <div className="flex-1 truncate">
                    <span className="font-mono text-[9px] text-zinc-500 mr-1.5 font-bold">[{c.id}]</span>
                    <span className="font-serif font-medium truncate text-white">{c.title}</span>
                  </div>
                </div>
             ))}
          </div>
        </div>
        <span className="text-[9px] text-zinc-600 font-mono font-bold">{cases.length} citations compiled</span>
      </div>
    </div>
  );
}

// --- PRODUCT OVERVIEW PAGE ---

interface ProductOverviewPageProps {
  setCurrentPage: (page: 'home' | 'product') => void;
}

function ProductOverviewPage({ setCurrentPage }: ProductOverviewPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div id="product-overview-page" className="bg-white min-h-[60vh] text-zinc-900">
      <section className="py-20 md:py-32 px-6 bg-white border-b border-zinc-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6 md:space-y-10">
            <span className="text-sm md:text-base font-sans font-medium text-zinc-900 tracking-wide block uppercase">
              Platform Overview
            </span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-black leading-[1.05] tracking-tight font-medium">
              Engineered <br />
              for Every Task
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-16 space-y-8">
            <p className="text-lg sm:text-xl md:text-[22px] text-zinc-800 leading-relaxed font-sans font-light">
              More than 142,000 legal professionals around the world use Themis to cut through complexity to navigate complex legal work.
            </p>
            <button 
              onClick={() => {
                setCurrentPage('home');
                window.scrollTo(0, 0);
              }}
              className="bg-[#0B0B0C] text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-all cursor-pointer shadow-md font-sans"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}