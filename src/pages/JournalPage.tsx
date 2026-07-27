import React from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { ARTICLES } from '../data/mockData';
import { Clock, User, ArrowRight } from 'lucide-react';

export const JournalPage: React.FC = () => {
  const { openArticleModal } = useSanctuary();

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Editorial Journal
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          The Aurora Gazette
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          Essays on high-altitude longevity, Zen acoustic architecture, biodynamic wine harvesting, and slow living.
        </p>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {ARTICLES.map(article => (
          <div
            key={article.id}
            onClick={() => openArticleModal(article)}
            className="group cursor-pointer bg-aurora-cardDark border border-white/10 hover:border-aurora-gold/50 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl flex flex-col justify-between"
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-aurora-gold border border-aurora-gold/30">
                {article.category}
              </span>
            </div>

            <div className="p-6 md:p-8 space-y-3">
              <div className="flex items-center gap-4 text-[10px] text-slate-400 font-mono">
                <span className="flex items-center gap-1"><User className="w-3 h-3 text-aurora-gold" /> {article.author}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-aurora-gold" /> {article.readTime}</span>
              </div>

              <h2 className="text-2xl font-serif text-slate-100 group-hover:text-aurora-gold transition-colors">
                {article.title}
              </h2>

              <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                {article.excerpt}
              </p>
            </div>

            <div className="p-6 pt-0 flex items-center gap-2 text-xs uppercase tracking-widest text-aurora-gold font-semibold">
              <span>Read Full Gazette Essay</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
