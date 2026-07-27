import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { SANCTUARIES, ROOMS } from '../data/mockData';
import { X, Calendar, Users, Sparkles, CheckCircle2, Shield, ArrowRight, ArrowLeft } from 'lucide-react';

export const BookingModal: React.FC = () => {
  const { isBookingOpen, closeBooking, bookingState, setBookingState } = useSanctuary();
  const [step, setStep] = useState<number>(1);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  if (!isBookingOpen) return null;

  const currentSanctuaryRooms = ROOMS.filter(r => r.sanctuaryId === bookingState.sanctuaryId);
  const selectedRoom = ROOMS.find(r => r.id === bookingState.roomId) || currentSanctuaryRooms[0] || ROOMS[0];

  const availableAddons = [
    { id: 'add-1', name: 'Private Helicopter Airport Transfer', price: 1200 },
    { id: 'add-2', name: 'Dedicated 24/7 Personal Island/Alpine Butler', price: 800 },
    { id: 'add-3', name: 'Private Sunset Riva Yacht / Catamaran Excursion', price: 1500 },
    { id: 'add-4', name: 'Seasonal Kaiseki & 1982 Vintage Wine Pairing', price: 650 },
  ];

  const toggleAddon = (addonName: string) => {
    setBookingState(prev => {
      const exists = prev.selectedAddons.includes(addonName);
      const nextAddons = exists 
        ? prev.selectedAddons.filter(a => a !== addonName) 
        : [...prev.selectedAddons, addonName];
      return { ...prev, selectedAddons: nextAddons };
    });
  };

  const nights = 5;
  const roomTotal = selectedRoom.pricePerNight * nights;
  const addonsTotal = bookingState.selectedAddons.reduce((acc, name) => {
    const item = availableAddons.find(a => a.name === name);
    return acc + (item ? item.price : 0);
  }, 0);
  const grandTotal = roomTotal + addonsTotal;

  const handleCompleteBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConfirmed(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in overflow-y-auto">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-aurora-cardDark dark:bg-aurora-cardDark light:bg-white border border-aurora-gold/30 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/30">
          <div>
            <div className="text-[9px] uppercase tracking-[0.3em] text-aurora-gold font-sans font-semibold">
              Bespoke Reservation Portal
            </div>
            <h2 className="text-xl font-serif text-slate-100 dark:text-slate-100 light:text-slate-900">
              {isConfirmed ? 'Reservation Confirmed' : `Step ${step} of 4: ${
                step === 1 ? 'Select Sanctuary' : 
                step === 2 ? 'Select Suite & Villa' : 
                step === 3 ? 'Dates & Guests' : 'Curated Enhancements'
              }`}
            </h2>
          </div>
          <button
            onClick={closeBooking}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8">
          
          {isConfirmed ? (
            <div className="text-center py-10 space-y-6 animate-fade-in">
              <div className="inline-flex p-4 rounded-full bg-aurora-gold/20 text-aurora-gold mb-2">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-3xl font-serif font-light text-slate-100">
                Your Sanctuary Awaits
              </h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Confirmation code <span className="font-mono text-aurora-gold font-bold">AUR-2026-9482</span> has been issued. Your personal VIP butler will contact you within 2 hours to coordinate flight arrivals and customized dietary preferences.
              </p>

              {/* Summary Pass Card */}
              <div className="max-w-md mx-auto p-6 rounded-xl bg-black/40 border border-aurora-gold/40 text-left font-sans text-xs space-y-3">
                <div className="flex justify-between text-slate-400">
                  <span>Sanctuary:</span>
                  <span className="text-slate-100 font-serif font-medium">{SANCTUARIES.find(s => s.id === bookingState.sanctuaryId)?.name}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Suite:</span>
                  <span className="text-slate-100 font-serif">{selectedRoom.title}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Dates:</span>
                  <span className="text-slate-100 font-mono">{bookingState.checkIn} to {bookingState.checkOut} ({nights} Nights)</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Grand Total:</span>
                  <span className="text-aurora-gold font-mono font-bold text-sm">${grandTotal.toLocaleString()} USD</span>
                </div>
              </div>

              <button
                onClick={closeBooking}
                className="px-8 py-3 rounded-full bg-aurora-gold text-aurora-dark font-sans text-xs uppercase tracking-[0.2em] font-bold"
              >
                Close & Return to Experience
              </button>
            </div>
          ) : (
            <div>
              {/* Step 1: Select Sanctuary */}
              {step === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
                  {SANCTUARIES.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setBookingState(prev => ({ ...prev, sanctuaryId: s.id }))}
                      className={`group relative p-4 rounded-xl text-left border transition-all overflow-hidden ${
                        bookingState.sanctuaryId === s.id
                          ? 'border-aurora-gold bg-aurora-gold/10'
                          : 'border-white/10 hover:border-aurora-gold/50 bg-black/20'
                      }`}
                    >
                      <div className="aspect-video rounded-lg overflow-hidden mb-3">
                        <img src={s.heroImage} alt={s.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      </div>
                      <div className="text-base font-serif font-medium text-slate-100">{s.name}</div>
                      <div className="text-xs text-slate-400">{s.location}</div>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Select Suite */}
              {step === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="text-xs text-slate-400 uppercase tracking-widest">Available Suites in {SANCTUARIES.find(s => s.id === bookingState.sanctuaryId)?.name}:</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentSanctuaryRooms.map(r => (
                      <button
                        key={r.id}
                        onClick={() => setBookingState(prev => ({ ...prev, roomId: r.id }))}
                        className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between ${
                          selectedRoom.id === r.id
                            ? 'border-aurora-gold bg-aurora-gold/10'
                            : 'border-white/10 hover:border-aurora-gold/40 bg-black/20'
                        }`}
                      >
                        <div className="aspect-video rounded-lg overflow-hidden mb-3">
                          <img src={r.image} alt={r.title} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <div className="text-sm font-serif font-medium text-slate-100">{r.title}</div>
                          <div className="text-xs text-slate-400 mt-1">{r.sqft} sq ft • {r.view}</div>
                        </div>
                        <div className="text-aurora-gold font-mono font-semibold text-sm mt-3">
                          ${r.pricePerNight.toLocaleString()} <span className="text-slate-400 text-xs font-sans font-normal">/ night</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Dates & Guests */}
              {step === 3 && (
                <div className="space-y-6 max-w-lg mx-auto animate-fade-in">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Check-In Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-aurora-gold" />
                        <input
                          type="date"
                          value={bookingState.checkIn}
                          onChange={(e) => setBookingState(prev => ({ ...prev, checkIn: e.target.value }))}
                          className="w-full pl-10 pr-3 py-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Check-Out Date</label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-aurora-gold" />
                        <input
                          type="date"
                          value={bookingState.checkOut}
                          onChange={(e) => setBookingState(prev => ({ ...prev, checkOut: e.target.value }))}
                          className="w-full pl-10 pr-3 py-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-400 mb-2">Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-aurora-gold" />
                      <select
                        value={bookingState.guests}
                        onChange={(e) => setBookingState(prev => ({ ...prev, guests: Number(e.target.value) }))}
                        className="w-full pl-10 pr-3 py-3 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-100 focus:border-aurora-gold"
                      >
                        <option value={1}>1 Adult (Solo Solitude)</option>
                        <option value={2}>2 Adults (Sanctuary Couple)</option>
                        <option value={4}>4 Guests (Private Villa Group)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Enhancements & Checkout */}
              {step === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="text-xs uppercase tracking-widest text-slate-400">Curated Bespoke Enhancements:</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {availableAddons.map(addon => {
                      const isSelected = bookingState.selectedAddons.includes(addon.name);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.name)}
                          className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                            isSelected ? 'border-aurora-gold bg-aurora-gold/15' : 'border-white/10 bg-black/20'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-serif text-slate-100">{addon.name}</div>
                            <div className="text-[11px] text-aurora-gold font-mono mt-0.5">+${addon.price}</div>
                          </div>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? 'border-aurora-gold bg-aurora-gold text-aurora-dark' : 'border-slate-500'}`}>
                            {isSelected && <Sparkles className="w-3 h-3" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Summary Bar */}
                  <div className="p-4 rounded-xl bg-black/40 border border-aurora-gold/20 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <div className="text-xs text-slate-400">Total Stay ({nights} Nights + Enhancements)</div>
                      <div className="text-xl font-serif text-aurora-gold font-bold">${grandTotal.toLocaleString()} USD</div>
                    </div>
                    <form onSubmit={handleCompleteBooking}>
                      <button
                        type="submit"
                        className="px-8 py-3 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.2em] font-bold shadow-xl"
                      >
                        Confirm & Reserve
                      </button>
                    </form>
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    onClick={() => setStep(step - 1)}
                    className="flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400 hover:text-aurora-gold"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>
                ) : <div />}

                {step < 4 && (
                  <button
                    onClick={() => setStep(step + 1)}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-aurora-gold text-aurora-dark text-xs uppercase tracking-[0.2em] font-bold"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
