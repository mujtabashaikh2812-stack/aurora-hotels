import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { SANCTUARIES, ROOMS } from '../data/mockData';
import { Calendar, Users, Sparkles, CheckCircle2, Shield, Compass } from 'lucide-react';

export const BookingPage: React.FC = () => {
  const { bookingState, setBookingState } = useSanctuary();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const selectedSanctuary = SANCTUARIES.find(s => s.id === bookingState.sanctuaryId) || SANCTUARIES[0];
  const sanctuaryRooms = ROOMS.filter(r => r.sanctuaryId === selectedSanctuary.id);
  const selectedRoom = ROOMS.find(r => r.id === bookingState.roomId) || sanctuaryRooms[0] || ROOMS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const nights = 5;
  const grandTotal = selectedRoom.pricePerNight * nights + 1200;

  return (
    <div className="pt-28 pb-20 max-w-5xl mx-auto px-6 md:px-12 space-y-12">
      
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Reservation Concierge
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-light text-slate-100">
          Book Your Sanctuary Journey
        </h1>
        <p className="text-xs text-slate-400 font-sans">
          Complete your reservation specifications below. Instant butler confirmation code will be issued.
        </p>
      </div>

      {isSubmitted ? (
        <div className="p-10 rounded-2xl bg-aurora-cardDark border border-aurora-gold text-center space-y-6 animate-fade-in">
          <div className="inline-flex p-4 rounded-full bg-aurora-gold/20 text-aurora-gold">
            <CheckCircle2 className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-serif text-slate-100">Sanctuary Itinerary Reserved</h2>
          <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
            Your booking reference <span className="font-mono text-aurora-gold font-bold">AUR-2026-CONFIRM</span> has been logged. Our VIP Lead Concierge will reach out within 2 hours to confirm your private helicopter connection and custom dietary preferences.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-8 py-3 rounded-full bg-aurora-gold text-aurora-dark font-sans text-xs uppercase tracking-widest font-bold"
          >
            Create Another Reservation
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Left Form Controls */}
          <div className="md:col-span-7 space-y-6 bg-aurora-cardDark border border-white/10 p-6 md:p-8 rounded-2xl">
            
            <div>
              <label className="block text-xs uppercase tracking-widest text-aurora-gold mb-2 font-semibold">1. Select Sanctuary Destination</label>
              <select
                value={bookingState.sanctuaryId}
                onChange={(e) => setBookingState(prev => ({ ...prev, sanctuaryId: e.target.value as any }))}
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
              >
                {SANCTUARIES.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.location})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-aurora-gold mb-2 font-semibold">2. Select Accommodations</label>
              <select
                value={selectedRoom.id}
                onChange={(e) => setBookingState(prev => ({ ...prev, roomId: e.target.value }))}
                className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
              >
                {sanctuaryRooms.map(r => (
                  <option key={r.id} value={r.id}>{r.title} — ${r.pricePerNight.toLocaleString()}/night ({r.sqft} sq ft)</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-aurora-gold mb-2 font-semibold">Check-In</label>
                <input
                  type="date"
                  value={bookingState.checkIn}
                  onChange={(e) => setBookingState(prev => ({ ...prev, checkIn: e.target.value }))}
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-aurora-gold mb-2 font-semibold">Check-Out</label>
                <input
                  type="date"
                  value={bookingState.checkOut}
                  onChange={(e) => setBookingState(prev => ({ ...prev, checkOut: e.target.value }))}
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-aurora-gold mb-2 font-semibold">Guest Contact Information</label>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Full Legal Name"
                  required
                  defaultValue="Lord Alexander Vance"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                />
                <input
                  type="email"
                  placeholder="VIP Email Address"
                  required
                  defaultValue="alexander.vance@sovereign.com"
                  className="w-full p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.25em] font-bold shadow-2xl transition-all"
            >
              Issue Guaranteed Sanctuary Reservation
            </button>

          </div>

          {/* Right Summary Card */}
          <div className="md:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-black/40 border border-aurora-gold/30 space-y-4">
              <div className="aspect-video rounded-xl overflow-hidden">
                <img src={selectedRoom.image} alt={selectedRoom.title} className="w-full h-full object-cover" />
              </div>

              <div>
                <div className="text-[10px] text-aurora-gold uppercase tracking-widest">{selectedSanctuary.name}</div>
                <h3 className="text-xl font-serif text-slate-100">{selectedRoom.title}</h3>
                <div className="text-xs text-slate-400 mt-1">{selectedRoom.sqft} sq ft • {selectedRoom.view}</div>
              </div>

              <div className="border-y border-white/10 py-3 space-y-2 text-xs text-slate-300 font-mono">
                <div className="flex justify-between">
                  <span>Nightly Rate:</span>
                  <span>${selectedRoom.pricePerNight.toLocaleString()} USD</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Stay:</span>
                  <span>{nights} Nights</span>
                </div>
                <div className="flex justify-between text-aurora-gold">
                  <span>Helicopter Transfer Addon:</span>
                  <span>+$1,200 USD</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs uppercase text-slate-300 tracking-wider">Total Sanctuary Cost:</span>
                <span className="text-xl font-serif text-aurora-gold font-bold">${grandTotal.toLocaleString()} USD</span>
              </div>
            </div>
          </div>

        </form>
      )}

    </div>
  );
};
