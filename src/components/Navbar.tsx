import React, { useState, useEffect } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { PageId } from '../types';
import { SANCTUARIES } from '../data/mockData';
import { Compass, Volume2, VolumeX, Moon, Sun, Menu, X, ChevronDown, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    activeSanctuary,
    setSanctuaryId,
    isDarkMode,
    toggleDarkMode,
    soundEnabled,
    toggleSound,
    openBooking
  } = useSanctuary();

  const [isScrolled, setIsScrolled] = useState(false);
  const [sanctuaryDropdownOpen, setSanctuaryDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Sanctuary' },
    { id: 'rooms', label: 'Suites' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'dining', label: 'Dining' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'Philosophy' },
    { id: 'journal', label: 'Journal' },
    { id: 'contact', label: 'Concierge' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
      isScrolled 
        ? 'py-3 bg-aurora-dark/80 dark:bg-aurora-dark/80 light:bg-aurora-silk/85 backdrop-blur-xl border-b border-aurora-gold/15 shadow-2xl' 
        : 'py-6 bg-gradient-to-b from-black/60 to-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => setCurrentPage('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
          data-cursor="Home"
        >
          <span className="text-aurora-gold text-xl group-hover:rotate-180 transition-transform duration-700">✦</span>
          <div>
            <span className="font-serif text-2xl tracking-[0.25em] font-light uppercase text-slate-100 dark:text-slate-100 light:text-slate-900 group-hover:text-aurora-gold transition-colors">
              AURORA
            </span>
            <span className="block text-[8px] tracking-[0.4em] uppercase text-aurora-gold font-sans font-medium">
              Hotels & Resorts
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`text-xs uppercase tracking-[0.25em] font-medium transition-all relative py-1 ${
                currentPage === item.id 
                  ? 'text-aurora-gold' 
                  : 'text-slate-300 dark:text-slate-300 light:text-slate-700 hover:text-aurora-gold'
              }`}
              data-cursor="View"
            >
              {item.label}
              {currentPage === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-aurora-gold animate-fade-in" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Action Controls */}
        <div className="flex items-center gap-4">
          
          {/* Sanctuary Selector Dropdown */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => setSanctuaryDropdownOpen(!sanctuaryDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 dark:bg-white/5 light:bg-black/5 border border-aurora-gold/30 text-xs tracking-wider text-slate-200 dark:text-slate-200 light:text-slate-800 hover:border-aurora-gold transition-colors"
              data-cursor="Sanctuaries"
            >
              <Compass className="w-3.5 h-3.5 text-aurora-gold" />
              <span>{activeSanctuary.name}</span>
              <ChevronDown className={`w-3 h-3 text-aurora-gold transition-transform duration-300 ${sanctuaryDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {sanctuaryDropdownOpen && (
              <div className="absolute right-0 mt-3 w-72 bg-aurora-cardDark dark:bg-aurora-cardDark light:bg-white border border-aurora-gold/20 rounded-xl p-2 shadow-2xl backdrop-blur-2xl animate-slide-up z-50">
                <div className="px-3 py-2 border-b border-white/5 text-[9px] uppercase tracking-[0.3em] text-aurora-gold font-semibold">
                  Select Sanctuary
                </div>
                {SANCTUARIES.map(s => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setSanctuaryId(s.id);
                      setSanctuaryDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between transition-colors ${
                      activeSanctuary.id === s.id
                        ? 'bg-aurora-gold/15 text-aurora-gold'
                        : 'hover:bg-white/5 text-slate-300 dark:text-slate-300 light:text-slate-700'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-serif font-medium">{s.name}</div>
                      <div className="text-[10px] text-slate-400">{s.location}</div>
                    </div>
                    <span className="text-[10px] text-aurora-gold font-mono">{s.temperature}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Audio Synthesizer Toggle */}
          <button
            onClick={toggleSound}
            className="p-2 rounded-full bg-black/20 dark:bg-white/5 light:bg-black/5 border border-white/10 hover:border-aurora-gold/40 text-slate-300 transition-colors"
            title={soundEnabled ? "Mute Ambient Sound" : "Enable Ambient Sound"}
            data-cursor="Audio"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-aurora-gold" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          {/* Dark/Light Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-black/20 dark:bg-white/5 light:bg-black/5 border border-white/10 hover:border-aurora-gold/40 text-slate-300 transition-colors"
            title="Toggle Theme"
            data-cursor="Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-aurora-gold" /> : <Moon className="w-4 h-4 text-slate-700" />}
          </button>

          {/* Reserve Button */}
          <button
            onClick={() => openBooking()}
            className="hidden sm:flex items-center gap-2 px-5 py-2 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-lg hover:shadow-aurora-gold/20 transform hover:-translate-y-0.5"
            data-cursor="Reserve"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Reserve Suite</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[72px] bg-aurora-dark/95 backdrop-blur-2xl z-50 p-6 flex flex-col justify-between animate-fade-in border-t border-aurora-gold/20">
          <div className="space-y-4">
            <div className="text-[10px] uppercase tracking-[0.3em] text-aurora-gold mb-2">Sanctuary Locations</div>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {SANCTUARIES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSanctuaryId(s.id)}
                  className={`p-2.5 rounded-lg text-left text-xs border ${
                    activeSanctuary.id === s.id 
                      ? 'border-aurora-gold bg-aurora-gold/10 text-aurora-gold' 
                      : 'border-white/10 text-slate-400'
                  }`}
                >
                  <div className="font-serif">{s.name}</div>
                  <div className="text-[9px] text-slate-400 font-mono">{s.temperature}</div>
                </button>
              ))}
            </div>

            <div className="text-[10px] uppercase tracking-[0.3em] text-aurora-gold mb-2">Navigation</div>
            <div className="flex flex-col gap-3">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left text-lg font-serif tracking-wider ${
                    currentPage === item.id ? 'text-aurora-gold font-medium' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openBooking();
            }}
            className="w-full py-4 rounded-xl bg-aurora-gold text-aurora-dark font-sans text-xs uppercase tracking-[0.25em] font-bold text-center"
          >
            Reserve Suite Now
          </button>
        </div>
      )}
    </header>
  );
};
