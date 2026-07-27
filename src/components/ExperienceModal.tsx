import React from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { X, Clock, Users, Sparkles, Check } from 'lucide-react';

export const ExperienceModal: React.FC = () => {
  const { selectedExperienceModal, closeExperienceModal, openBooking } = useSanctuary();

  if (!selectedExperienceModal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-aurora-cardDark dark:bg-aurora-cardDark light:bg-white border border-aurora-gold/30 rounded-2xl shadow-2xl overflow-hidden my-8 p-6 md:p-8">
        
        <button
          onClick={closeExperienceModal}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-slate-200 hover:text-aurora-gold transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-6">
          <div className="text-[10px] uppercase tracking-[0.3em] text-aurora-gold font-sans font-semibold">
            {selectedExperienceModal.category}
          </div>

          <h2 className="text-3xl font-serif text-slate-100 dark:text-slate-100 light:text-slate-900">
            {selectedExperienceModal.title}
          </h2>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-aurora-gold" />
              <span>Duration: {selectedExperienceModal.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-aurora-gold" />
              <span>Access: {selectedExperienceModal.groupSize}</span>
            </div>
          </div>

          <div className="aspect-video w-full rounded-xl overflow-hidden">
            <img src={selectedExperienceModal.image} alt={selectedExperienceModal.title} className="w-full h-full object-cover" />
          </div>

          <p className="text-sm text-slate-300 font-sans leading-relaxed">
            {selectedExperienceModal.description}
          </p>

          <div className="space-y-2">
            <div className="text-xs uppercase tracking-widest text-aurora-gold font-semibold">
              Curated Highlights & Inclusions
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {selectedExperienceModal.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-aurora-gold" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={closeExperienceModal}
              className="text-xs uppercase tracking-widest text-slate-400 hover:text-slate-200"
            >
              Back to List
            </button>

            <button
              onClick={() => {
                closeExperienceModal();
                openBooking();
              }}
              className="px-6 py-3 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reserve Experience</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
