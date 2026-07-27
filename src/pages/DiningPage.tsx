import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { DINING_VENUES } from '../data/mockData';
import { Award, Clock, Utensils, CheckCircle2 } from 'lucide-react';

export const DiningPage: React.FC = () => {
  const { openBooking } = useSanctuary();
  const [reservedVenue, setReservedVenue] = useState<string | null>(null);

  const handleTableReservation = (venueName: string, e: React.FormEvent) => {
    e.preventDefault();
    setReservedVenue(venueName);
  };

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Michelin Gastronomy & Sommelier Cellars
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          The Art of Culinary Quietude
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          From 14-course seasonal Kaiseki crafted on single hinoki trunks in Kyoto to Alpine charcoal wood-fired cellars in Switzerland.
        </p>
      </div>

      {/* Venues Showcase */}
      <div className="space-y-16">
        {DINING_VENUES.map((venue, idx) => (
          <div 
            key={venue.id}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-aurora-cardDark border border-white/10 p-8 md:p-12 rounded-3xl ${
              idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-aurora-gold" />
                <span className="text-xs font-mono text-aurora-gold uppercase tracking-wider">{venue.accolades}</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-serif text-slate-100">{venue.name}</h2>
              <div className="text-xs text-slate-400 font-mono">Executive Head Chef: {venue.chef}</div>

              <p className="text-xs md:text-sm text-slate-300 font-sans leading-relaxed">
                {venue.description}
              </p>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold text-aurora-gold uppercase tracking-wider">Signature Dishes:</div>
                {venue.signatureDishes.map((dish, i) => (
                  <div key={i} className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-serif text-slate-200">{dish.name}</div>
                      <div className="text-[10px] text-slate-400">{dish.description}</div>
                    </div>
                    <span className="text-aurora-gold font-mono">{dish.price}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400 font-mono border-t border-white/10 pt-4">
                <Clock className="w-4 h-4 text-aurora-gold" />
                <span>{venue.hours}</span>
              </div>

              {/* Table Reservation Form */}
              {reservedVenue === venue.name ? (
                <div className="p-4 rounded-xl bg-aurora-gold/10 border border-aurora-gold text-aurora-gold text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Chef’s Counter table request submitted for {venue.name}. Your butler will confirm availability.</span>
                </div>
              ) : (
                <form onSubmit={(e) => handleTableReservation(venue.name, e)} className="flex items-center gap-2 pt-2">
                  <input
                    type="date"
                    required
                    defaultValue="2026-09-12"
                    className="px-4 py-2.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 focus:border-aurora-gold"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-lg bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark text-xs uppercase tracking-widest font-bold flex items-center gap-2"
                  >
                    <Utensils className="w-3.5 h-3.5" />
                    <span>Reserve Chef Counter</span>
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-aurora-gold/20 shadow-2xl img-zoom-container">
                <img src={venue.image} alt={venue.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
