import React from 'react';
import { Shield, Award, Feather, HeartHandshake, Leaf, Sparkles } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-20">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Architectural Philosophy
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          The Craft of Solitude & Light
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          Founded in 2024, Aurora Hotels was created to fulfill a single vision: to build non-traditional digital and physical sanctuaries where ultra-high-net-worth guests experience total sensory stillness.
        </p>
      </div>

      {/* Philosophy Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <div className="p-8 rounded-2xl bg-aurora-cardDark border border-white/10 space-y-4">
          <div className="p-3 rounded-xl bg-aurora-gold/10 text-aurora-gold w-fit">
            <Feather className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif text-slate-100">1. Acoustic Quietude</h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Every bedroom is designed with triple-insulated acoustic air gaps, reducing background noise levels to below 10 decibels—the sound of falling leaves.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-aurora-cardDark border border-white/10 space-y-4">
          <div className="p-3 rounded-xl bg-aurora-gold/10 text-aurora-gold w-fit">
            <Leaf className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif text-slate-100">2. Carbon Zero Preservation</h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Our Swiss, Kyoto, Amalfi, and Maldivian properties operate on 100% geothermal, solar, and hydro energy, returning clean energy back to local communities.
          </p>
        </div>

        <div className="p-8 rounded-2xl bg-aurora-cardDark border border-white/10 space-y-4">
          <div className="p-3 rounded-xl bg-aurora-gold/10 text-aurora-gold w-fit">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif text-slate-100">3. Invisible Butler Care</h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Service at Aurora is felt, never heard. Butlers coordinate luggage, dietary preferences, and private aviation transfers seamlessly behind the scenes.
          </p>
        </div>

      </div>

      {/* Historical Timeline */}
      <div className="space-y-8 max-w-4xl mx-auto border-t border-white/10 pt-16">
        <div className="text-center text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-semibold">
          Milestones of Heritage
        </div>

        <div className="space-y-6">
          <div className="flex gap-6 items-start">
            <span className="text-lg font-serif text-aurora-gold font-mono font-bold">2024</span>
            <div>
              <div className="text-base font-serif text-slate-100">Groundbreaking in Arashiyama, Kyoto</div>
              <div className="text-xs text-slate-400 mt-1">Partnership forged with traditional Sukiya carpentry masters and Kengo Kuma design studio.</div>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <span className="text-lg font-serif text-aurora-gold font-mono font-bold">2025</span>
            <div>
              <div className="text-base font-serif text-slate-100">Opening of Aurora Swiss Alps & Engadin Thermal Spa</div>
              <div className="text-xs text-slate-400 mt-1">First high-altitude luxury resort powered exclusively by alpine geothermal springs.</div>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <span className="text-lg font-serif text-aurora-gold font-mono font-bold">2026</span>
            <div>
              <div className="text-base font-serif text-slate-100">Completion of Baa Atoll Overwater Sanctuary & Amalfi Cliff Villas</div>
              <div className="text-xs text-slate-400 mt-1">Designation as Condé Nast Gold List #1 Luxury Retreat Group worldwide.</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
