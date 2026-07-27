import React from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { X, Clock, User, Calendar } from 'lucide-react';

export const ArticleModal: React.FC = () => {
  const { selectedArticleModal, closeArticleModal } = useSanctuary();

  if (!selectedArticleModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-aurora-cardDark dark:bg-aurora-cardDark light:bg-white border border-aurora-gold/30 rounded-2xl shadow-2xl overflow-hidden my-8 p-6 md:p-10">
        
        <button
          onClick={closeArticleModal}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-slate-200 hover:text-aurora-gold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="text-[10px] uppercase tracking-[0.3em] text-aurora-gold font-sans font-semibold">
            {selectedArticleModal.category}
          </div>

          <h1 className="text-3xl md:text-4xl font-serif text-slate-100 dark:text-slate-100 light:text-slate-900 leading-tight">
            {selectedArticleModal.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 border-y border-white/10 py-3">
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-aurora-gold" />
              <span>{selectedArticleModal.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-aurora-gold" />
              <span>{selectedArticleModal.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-aurora-gold" />
              <span>{selectedArticleModal.readTime}</span>
            </div>
          </div>

          <div className="aspect-video w-full rounded-xl overflow-hidden my-6">
            <img src={selectedArticleModal.image} alt={selectedArticleModal.title} className="w-full h-full object-cover" />
          </div>

          <div className="prose prose-invert max-w-none text-slate-300 font-sans leading-relaxed text-sm space-y-4">
            {selectedArticleModal.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="pt-6 border-t border-white/10 flex justify-end">
            <button
              onClick={closeArticleModal}
              className="px-6 py-2.5 rounded-full bg-aurora-gold text-aurora-dark font-sans text-xs uppercase tracking-widest font-bold"
            >
              Close Gazette Article
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
