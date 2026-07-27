import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { Mail, Phone, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const { activeSanctuary, setCurrentPage } = useSanctuary();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-aurora-dark dark:bg-aurora-dark light:bg-aurora-silk text-slate-300 border-t border-aurora-gold/20 pt-20 pb-12 overflow-hidden transition-colors duration-500">
      
      {/* Background Subtle Watermark */}
      <div className="absolute top-10 right-0 text-[18vw] font-serif font-light text-white/[0.02] pointer-events-none select-none uppercase tracking-widest leading-none">
        AURORA
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Newsletter & Sanctuary Coordinates Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
              The Private Gazette
            </span>
            <h3 className="text-2xl md:text-3xl font-serif font-light text-slate-100 dark:text-slate-100 light:text-slate-900">
              Subscribe to Private Sanctuary Announcements
            </h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed max-w-md">
              Receive bespoke invitations to seasonal openings, private wine vintages, and architect-led retreats.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-aurora-gold/10 border border-aurora-gold text-aurora-gold text-xs font-sans">
                <ShieldCheck className="w-4 h-4" />
                <span>You are subscribed to the Aurora Gazette.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-black/40 dark:bg-black/40 light:bg-white/80 border border-white/10 dark:border-white/10 light:border-black/10 rounded-lg text-xs text-slate-100 focus:outline-none focus:border-aurora-gold transition-colors font-sans"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-lg bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-widest font-semibold transition-colors flex items-center gap-2"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] font-medium text-aurora-gold mb-4 font-sans">
                Sanctuary Focus
              </div>
              <div className="text-sm font-serif font-medium text-slate-200 dark:text-slate-200 light:text-slate-800">
                {activeSanctuary.name}
              </div>
              <div className="text-xs text-slate-400 mt-1 font-mono">{activeSanctuary.coordinates}</div>
              <div className="text-xs text-slate-400 mt-1 font-mono">Elevation: {activeSanctuary.elevation}</div>
              <div className="text-xs text-slate-400 mt-1 font-mono">Temp: {activeSanctuary.temperature}</div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.2em] font-medium text-aurora-gold mb-4 font-sans">
                VIP Butler Line
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 hover:text-aurora-gold transition-colors">
                <Phone className="w-3.5 h-3.5 text-aurora-gold" />
                <span>+81 (0)75 881 9000</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 hover:text-aurora-gold transition-colors mt-2">
                <Mail className="w-3.5 h-3.5 text-aurora-gold" />
                <span>concierge@aurorahotels.com</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 mt-2">
                <MapPin className="w-3.5 h-3.5 text-aurora-gold" />
                <span>Private Helipad 03-A</span>
              </div>
            </div>

            <div>
              <div className="text-xs uppercase tracking-[0.2em] font-medium text-aurora-gold mb-4 font-sans">
                Quick Navigation
              </div>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>
                  <button onClick={() => setCurrentPage('rooms')} className="hover:text-aurora-gold transition-colors">Suites & Villas</button>
                </li>
                <li>
                  <button onClick={() => setCurrentPage('experiences')} className="hover:text-aurora-gold transition-colors">Curated Expeditions</button>
                </li>
                <li>
                  <button onClick={() => setCurrentPage('dining')} className="hover:text-aurora-gold transition-colors">Kaiseki & Wine Cellar</button>
                </li>
                <li>
                  <button onClick={() => setCurrentPage('journal')} className="hover:text-aurora-gold transition-colors">Architectural Journal</button>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Bottom Rights & Architectural Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-slate-500 font-sans gap-4">
          <div>
            © 2026 Aurora Hotels & Resorts Ltd. All Rights Reserved. Designed with Aman & Apple Precision.
          </div>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-aurora-gold transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-aurora-gold transition-colors">Terms of Quietude</a>
            <a href="#sustainability" className="hover:text-aurora-gold transition-colors">Carbon Zero Charter</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
