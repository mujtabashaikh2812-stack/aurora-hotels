import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { X, Check, Sparkles, BedDouble, Maximize2, Users, Compass } from 'lucide-react';

export const RoomDetailModal: React.FC = () => {
  const { selectedRoomModal, closeRoomModal, openBooking } = useSanctuary();
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);

  if (!selectedRoomModal) return null;

  const images = selectedRoomModal.gallery.length > 0 ? selectedRoomModal.gallery : [selectedRoomModal.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-aurora-cardDark dark:bg-aurora-cardDark light:bg-white border border-aurora-gold/30 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Close Button */}
        <button
          onClick={closeRoomModal}
          className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 text-slate-200 hover:text-aurora-gold transition-colors backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Gallery View */}
          <div className="md:col-span-7 bg-black flex flex-col justify-between p-6">
            <div className="aspect-video w-full rounded-xl overflow-hidden mb-4 relative">
              <img 
                src={images[activeImgIndex]} 
                alt={selectedRoomModal.title} 
                className="w-full h-full object-cover transition-all duration-700" 
              />
              <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-widest text-aurora-gold border border-aurora-gold/30">
                {selectedRoomModal.category} Suite
              </span>
            </div>

            {/* Thumbnail selector */}
            <div className="flex gap-3">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-20 h-14 rounded-lg overflow-hidden border transition-all ${
                    activeImgIndex === idx ? 'border-aurora-gold scale-105' : 'border-white/10 opacity-60'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Specs & Information */}
          <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="text-[10px] uppercase tracking-[0.3em] text-aurora-gold font-sans font-semibold mb-1">
                Sanctuary Suite Specifications
              </div>
              <h2 className="text-2xl font-serif text-slate-100 dark:text-slate-100 light:text-slate-900">
                {selectedRoomModal.title}
              </h2>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                {selectedRoomModal.description}
              </p>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 gap-3 my-6">
                <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center gap-3">
                  <Maximize2 className="w-4 h-4 text-aurora-gold" />
                  <div>
                    <div className="text-[10px] text-slate-400">Footprint</div>
                    <div className="text-xs font-mono font-medium text-slate-200">{selectedRoomModal.sqft} sq ft</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center gap-3">
                  <Users className="w-4 h-4 text-aurora-gold" />
                  <div>
                    <div className="text-[10px] text-slate-400">Capacity</div>
                    <div className="text-xs font-mono font-medium text-slate-200">{selectedRoomModal.capacity}</div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-black/30 border border-white/5 flex items-center gap-3 col-span-2">
                  <Compass className="w-4 h-4 text-aurora-gold" />
                  <div>
                    <div className="text-[10px] text-slate-400">Orientation View</div>
                    <div className="text-xs font-serif font-medium text-slate-200">{selectedRoomModal.view}</div>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="text-[10px] uppercase tracking-widest text-aurora-gold mb-2 font-semibold">
                Signature Suite Amenities
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {selectedRoomModal.amenities.map((a, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-aurora-gold" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Reserve Button */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <div className="text-[10px] text-slate-400">Nightly Rate</div>
                <div className="text-xl font-serif text-aurora-gold font-bold">
                  ${selectedRoomModal.pricePerNight.toLocaleString()} <span className="text-xs font-sans text-slate-400 font-normal">USD</span>
                </div>
              </div>

              <button
                onClick={() => {
                  closeRoomModal();
                  openBooking(selectedRoomModal.id);
                }}
                className="px-6 py-3 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-[0.2em] font-bold flex items-center gap-2 shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Reserve Suite</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
