import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { ROOMS, EXPERIENCES, DINING_VENUES, PRESS_QUOTES, SANCTUARIES } from '../data/mockData';
import { ArrowRight, Sparkles, Compass, Shield, Award, ChevronRight, Eye, Star } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { activeSanctuary, setSanctuaryId, setCurrentPage, openRoomModal, openBooking, openExperienceModal } = useSanctuary();
  const [activeTab, setActiveTab] = useState<'kyoto' | 'alps' | 'amalfi' | 'maldives'>(activeSanctuary.id);

  const sanctuarySuites = ROOMS.filter(r => r.sanctuaryId === activeSanctuary.id);
  const featuredSuites = sanctuarySuites.length > 0 ? sanctuarySuites : ROOMS;
  const sanctuaryExperiences = EXPERIENCES.filter(e => e.sanctuaryId === activeSanctuary.id);
  const diningVenue = DINING_VENUES.find(d => d.sanctuaryId === activeSanctuary.id) || DINING_VENUES[0];

  return (
    <div className="relative overflow-hidden space-y-24 md:space-y-36 pb-20">
      
      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen min-h-[700px] w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Image / Parallax Frame */}
        <div className="absolute inset-0 z-0">
          <img 
            src={activeSanctuary.heroImage} 
            alt={activeSanctuary.name} 
            className="w-full h-full object-cover scale-105 animate-pulse-slow filter brightness-75 transition-all duration-1000" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-aurora-dark via-black/40 to-black/60" />
        </div>

        {/* Hero Overlay Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-6 animate-fade-in pt-16">
          
          <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-black/40 border border-aurora-gold/40 text-[10px] uppercase tracking-[0.3em] text-aurora-gold backdrop-blur-md">
            <Compass className="w-3.5 h-3.5" />
            <span>{activeSanctuary.name} • {activeSanctuary.location}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light text-slate-100 leading-[1.1] tracking-wide">
            Sanctuary of <br />
            <span className="font-serif italic font-normal gold-gradient-text">Silence & Pure Light</span>
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto font-sans font-light leading-relaxed">
            {activeSanctuary.tagline}
          </p>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => openBooking()}
              className="px-8 py-3.5 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.25em] font-bold transition-all shadow-2xl hover:scale-105 flex items-center gap-2"
              data-cursor="Reserve"
            >
              <Sparkles className="w-4 h-4" />
              <span>Reserve Sanctuary Stay</span>
            </button>

            <button
              onClick={() => setCurrentPage('rooms')}
              className="px-8 py-3.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/20 hover:border-aurora-gold text-slate-100 font-sans text-xs uppercase tracking-[0.25em] transition-all backdrop-blur-md"
              data-cursor="Explore"
            >
              <span>View All Suites</span>
            </button>
          </div>

        </div>

        {/* Sanctuary Quick Switcher Bar at Hero Bottom */}
        <div className="absolute bottom-6 left-0 right-0 z-20 hidden md:block">
          <div className="max-w-4xl mx-auto px-4">
            <div className="glass-panel rounded-full p-2 flex items-center justify-between shadow-2xl">
              {SANCTUARIES.map(s => (
                <button
                  key={s.id}
                  onClick={() => setSanctuaryId(s.id)}
                  className={`px-6 py-2.5 rounded-full text-xs font-sans tracking-wider transition-all flex items-center gap-2 ${
                    activeSanctuary.id === s.id
                      ? 'bg-aurora-gold text-aurora-dark font-semibold shadow-lg'
                      : 'text-slate-300 hover:text-aurora-gold'
                  }`}
                  data-cursor="Switch"
                >
                  <span className="font-serif font-medium">{s.name}</span>
                  <span className="text-[10px] opacity-75 font-mono">({s.temperature})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* 2. Brand Manifesto & Architectural Philosophy */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
              The Architecture of Stillness
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-light text-slate-100 leading-tight">
              Designed to dissolve <br />
              the noisy world outside.
            </h2>

            <p className="text-sm text-slate-400 leading-relaxed font-sans font-light">
              Aurora is built upon the Japanese philosophy of <i>Ma</i> (negative space) and the precision of modern Swiss acoustic engineering. Every suite is isolated from external electromagnetic frequencies and sound reflections.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div>
                <div className="text-2xl font-serif text-aurora-gold font-light">0.0 dB</div>
                <div className="text-xs text-slate-400 mt-1">Acoustic Isolation Standard</div>
              </div>
              <div>
                <div className="text-2xl font-serif text-aurora-gold font-light">100%</div>
                <div className="text-xs text-slate-400 mt-1">Private Forest & Ocean Footprint</div>
              </div>
            </div>

            <button
              onClick={() => setCurrentPage('about')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-aurora-gold hover:text-aurora-goldBright pt-4 font-semibold group"
            >
              <span>Explore Architectural Charter</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-aurora-gold/20 img-zoom-container">
              <img 
                src={activeSanctuary.heroImage} 
                alt="Architecture" 
                className="w-full h-full object-cover" 
              />
            </div>
            {/* Floating Glass Specs Badge */}
            <div className="absolute -bottom-6 -left-6 hidden sm:block p-5 rounded-2xl glass-panel max-w-xs space-y-2 border border-aurora-gold/30">
              <div className="flex items-center gap-2 text-aurora-gold text-xs font-semibold uppercase tracking-wider">
                <Award className="w-4 h-4" />
                <span>Kengo Kuma Inspired</span>
              </div>
              <p className="text-xs text-slate-300">
                Natural hinoki wood, slate stone, triple acoustic glazing, and geothermal energy.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Featured Suites & Villas Showcase */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold mb-2">
              Sanctuary Living
            </div>
            <h2 className="text-3xl md:text-4xl font-serif text-slate-100">
              Featured Suites in {activeSanctuary.name}
            </h2>
          </div>

          <button
            onClick={() => setCurrentPage('rooms')}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-aurora-gold hover:underline font-semibold"
          >
            <span>View All Sanctuaries ({ROOMS.length} Suites)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredSuites.map((room) => (
            <div 
              key={room.id}
              className="group relative bg-aurora-cardDark dark:bg-aurora-cardDark light:bg-white border border-white/10 hover:border-aurora-gold/40 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-aurora-gold border border-aurora-gold/30">
                  {room.category}
                </span>
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-mono text-slate-100">
                  ${room.pricePerNight.toLocaleString()} / night
                </span>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{room.sqft} sq ft</span>
                  <span>•</span>
                  <span>{room.capacity}</span>
                  <span>•</span>
                  <span className="text-aurora-gold font-serif">{room.view}</span>
                </div>

                <h3 className="text-2xl font-serif text-slate-100 group-hover:text-aurora-gold transition-colors">
                  {room.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {room.description}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => openRoomModal(room)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-slate-300 hover:text-aurora-gold transition-colors"
                    data-cursor="Inspect"
                  >
                    <Eye className="w-3.5 h-3.5 text-aurora-gold" />
                    <span>View Specifications</span>
                  </button>

                  <button
                    onClick={() => openBooking(room.id)}
                    className="px-5 py-2 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-wider font-semibold transition-all"
                    data-cursor="Reserve"
                  >
                    Reserve
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 4. Curated Expeditions & Experiences Teaser */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
            Bespoke Journeys
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-slate-100">
            Curated Experiences
          </h2>
          <p className="text-xs text-slate-400 font-sans">
            Private aviation, dawn Zen sound baths, and vintage Riva yacht cruises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              onClick={() => openExperienceModal(exp)}
              className="group cursor-pointer relative bg-aurora-cardDark border border-white/10 rounded-2xl p-4 overflow-hidden hover:border-aurora-gold/50 transition-all duration-500"
              data-cursor="Experience"
            >
              <div className="aspect-[4/5] rounded-xl overflow-hidden mb-4 relative">
                <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[9px] uppercase tracking-widest text-aurora-gold">
                  {exp.duration}
                </span>
              </div>

              <div className="text-[10px] uppercase tracking-widest text-aurora-gold mb-1">{exp.category}</div>
              <h3 className="text-lg font-serif text-slate-100 group-hover:text-aurora-gold transition-colors">{exp.title}</h3>
              <p className="text-xs text-slate-400 mt-2 line-clamp-2">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Michelin Gastronomy Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative rounded-3xl overflow-hidden border border-aurora-gold/30 bg-aurora-cardDark p-8 md:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="px-3 py-1 rounded-full bg-aurora-gold/15 text-aurora-gold text-[10px] uppercase tracking-[0.3em] font-semibold border border-aurora-gold/30">
                3 Michelin Stars • Chef Kenjiro
              </span>
              <h2 className="text-3xl md:text-5xl font-serif text-slate-100">
                AURA Culinary Sanctuary
              </h2>
              <p className="text-xs md:text-sm text-slate-300 font-sans leading-relaxed">
                {diningVenue.description}
              </p>

              <div className="space-y-3 pt-2">
                {diningVenue.signatureDishes.map((dish, i) => (
                  <div key={i} className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-serif text-slate-200">{dish.name}</div>
                      <div className="text-[10px] text-slate-400">{dish.description}</div>
                    </div>
                    <span className="text-aurora-gold font-mono">{dish.price}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage('dining')}
                className="px-6 py-3 rounded-full bg-aurora-gold text-aurora-dark text-xs uppercase tracking-widest font-bold flex items-center gap-2"
              >
                <span>Explore Gastronomy & Reserve Table</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 img-zoom-container">
                <img src={diningVenue.image} alt={diningVenue.name} className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. International Press & Quotes */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 text-center space-y-12">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Critical Acclaim
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRESS_QUOTES.map((press, i) => (
            <div key={i} className="p-8 rounded-2xl bg-aurora-cardDark border border-white/10 flex flex-col justify-between space-y-6 text-left">
              <div className="flex items-center gap-1 text-aurora-gold">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-aurora-gold" />
                ))}
              </div>
              <p className="text-sm font-serif italic text-slate-200 leading-relaxed">
                "{press.quote}"
              </p>
              <div>
                <div className="text-xs uppercase tracking-widest text-aurora-gold font-bold">{press.publication}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{press.author}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
