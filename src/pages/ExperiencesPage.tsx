import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { EXPERIENCES } from '../data/mockData';
import { Clock, Users, ArrowRight, Sparkles } from 'lucide-react';

export const ExperiencesPage: React.FC = () => {
  const { openExperienceModal, openBooking } = useSanctuary();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Wellness & Onsen', 'Aviation & Sea', 'Gastronomy'];

  const filtered = EXPERIENCES.filter(e => activeCategory === 'All' || e.category === activeCategory);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
      
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Curated Expeditions
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          Unrivaled Cultural & Natural Encounters
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          From private Airbus helicopter glacier heli-skiing to midnight bio-luminescent swims in UNESCO reserves, every experience is crafted exclusively for Aurora guests.
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-sans uppercase tracking-wider transition-all ${
              activeCategory === cat
                ? 'bg-aurora-gold text-aurora-dark font-bold'
                : 'bg-aurora-cardDark text-slate-300 border border-white/10 hover:border-aurora-gold'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map(exp => (
          <div
            key={exp.id}
            onClick={() => openExperienceModal(exp)}
            className="group cursor-pointer bg-aurora-cardDark border border-white/10 hover:border-aurora-gold/50 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl flex flex-col justify-between"
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img src={exp.image} alt={exp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-aurora-gold border border-aurora-gold/30">
                {exp.category}
              </span>
            </div>

            <div className="p-6 md:p-8 space-y-4">
              <h2 className="text-2xl font-serif text-slate-100 group-hover:text-aurora-gold transition-colors">
                {exp.title}
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                {exp.description}
              </p>

              <div className="flex items-center gap-6 text-xs text-slate-400 border-t border-white/10 pt-4">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-aurora-gold" />
                  <span>{exp.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-aurora-gold" />
                  <span>{exp.groupSize}</span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-aurora-gold font-semibold flex items-center gap-1">
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openBooking();
                }}
                className="px-5 py-2 rounded-full bg-aurora-gold text-aurora-dark text-xs uppercase tracking-wider font-bold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Reserve</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
