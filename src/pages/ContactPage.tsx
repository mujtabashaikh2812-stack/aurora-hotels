import React, { useState } from 'react';
import { Mail, Phone, MapPin, Compass, CheckCircle2, Send } from 'lucide-react';
import { useSanctuary } from '../context/SanctuaryContext';
import { SANCTUARIES } from '../data/mockData';

export const ContactPage: React.FC = () => {
  const { activeSanctuary } = useSanctuary();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Private Concierge Hotline
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          Inquire & Connect
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          Our global concierge team coordinates private jet charter slots, diplomatic security clearance, custom wedding buyouts, and architectural inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-8 bg-aurora-cardDark border border-white/10 p-8 rounded-2xl">
          <div>
            <div className="text-xs uppercase tracking-widest text-aurora-gold font-semibold mb-2">Direct Butler Hotline</div>
            <div className="flex items-center gap-3 text-slate-200 text-sm font-mono">
              <Phone className="w-4 h-4 text-aurora-gold" />
              <span>+81 (0)75 881 9000 (Kyoto)</span>
            </div>
            <div className="flex items-center gap-3 text-slate-200 text-sm font-mono mt-2">
              <Phone className="w-4 h-4 text-aurora-gold" />
              <span>+41 (0)81 838 7000 (Swiss Alps)</span>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6">
            <div className="text-xs uppercase tracking-widest text-aurora-gold font-semibold mb-2">VIP Email Desk</div>
            <div className="flex items-center gap-3 text-slate-200 text-sm font-mono">
              <Mail className="w-4 h-4 text-aurora-gold" />
              <span>concierge@aurorahotels.com</span>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 space-y-4">
            <div className="text-xs uppercase tracking-widest text-aurora-gold font-semibold">Helipad Coordinates</div>
            {SANCTUARIES.map(s => (
              <div key={s.id} className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs flex justify-between">
                <span className="font-serif text-slate-200">{s.name}</span>
                <span className="font-mono text-aurora-gold">{s.coordinates}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Private Form */}
        <div className="lg:col-span-7 bg-aurora-cardDark border border-white/10 p-8 rounded-2xl space-y-6">
          <div className="text-xs uppercase tracking-widest text-aurora-gold font-semibold">
            Bespoke Inquiry Form
          </div>

          {submitted ? (
            <div className="p-8 rounded-xl bg-aurora-gold/10 border border-aurora-gold text-aurora-gold text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 mx-auto" />
              <h3 className="text-2xl font-serif text-slate-100">Inquiry Transmitted</h3>
              <p className="text-xs text-slate-300">
                Thank you. Your request has been routed to our Lead VIP Concierge. Expect a formal response within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Julian"
                    className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g., Vance"
                    className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="julian@vance.com"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Sanctuary Interest</label>
                <select className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold">
                  {SANCTUARIES.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                  <option value="buyout">Full Resort Private Buyout</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Message / Bespoke Specification</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Detail your flight arrival parameters, dietary restrictions, or private security requirements..."
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Transmit Inquiry</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
