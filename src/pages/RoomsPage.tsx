import React, { useState } from 'react';
import { useSanctuary } from '../context/SanctuaryContext';
import { ROOMS, SANCTUARIES } from '../data/mockData';
import { Maximize2, Users, Compass, Eye, Sparkles, SlidersHorizontal } from 'lucide-react';

export const RoomsPage: React.FC = () => {
  const { openRoomModal, openBooking } = useSanctuary();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSanctuaryFilter, setSelectedSanctuaryFilter] = useState<string>('All');

  const filteredRooms = ROOMS.filter(r => {
    const categoryMatch = selectedCategory === 'All' || r.category === selectedCategory;
    const sanctuaryMatch = selectedSanctuaryFilter === 'All' || r.sanctuaryId === selectedSanctuaryFilter;
    return categoryMatch && sanctuaryMatch;
  });

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Architectural Accommodations
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          Suites, Pavilions & Overwater Villas
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          Every living space at Aurora features triple-paned acoustic glass, organic hinoki or alpine timber, private hot spring pools, and 24/7 dedicated butler service.
        </p>
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-aurora-cardDark border border-white/10">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-400 mr-2 flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-aurora-gold" />
            <span>Category:</span>
          </span>
          {['All', 'Villa', 'Pavilion', 'Penthouse', 'Overwater'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-sans transition-all ${
                selectedCategory === cat
                  ? 'bg-aurora-gold text-aurora-dark font-semibold'
                  : 'bg-black/30 text-slate-300 hover:text-aurora-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sanctuary Location Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Sanctuary:</span>
          <select
            value={selectedSanctuaryFilter}
            onChange={(e) => setSelectedSanctuaryFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-black/40 border border-white/10 text-xs text-slate-200 focus:border-aurora-gold"
          >
            <option value="All">All Global Sanctuaries</option>
            {SANCTUARIES.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Rooms Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredRooms.map((room) => {
          const sanctuary = SANCTUARIES.find(s => s.id === room.sanctuaryId);
          return (
            <div
              key={room.id}
              className="group bg-aurora-cardDark border border-white/10 hover:border-aurora-gold/50 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <img src={room.image} alt={room.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-aurora-gold border border-aurora-gold/30">
                    {room.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[9px] uppercase tracking-widest text-slate-200 border border-white/20">
                    {sanctuary?.name}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-mono text-aurora-gold border border-aurora-gold/30 font-semibold">
                  ${room.pricePerNight.toLocaleString()} USD / night
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-4">
                <h3 className="text-2xl font-serif text-slate-100 group-hover:text-aurora-gold transition-colors">
                  {room.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {room.description}
                </p>

                <div className="grid grid-cols-3 gap-2 py-3 border-y border-white/10 text-xs font-mono text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-aurora-gold" />
                    <span>{room.sqft} sq ft</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-aurora-gold" />
                    <span>{room.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <Compass className="w-3.5 h-3.5 text-aurora-gold shrink-0" />
                    <span className="truncate">{room.view}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => openRoomModal(room)}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-slate-300 hover:text-aurora-gold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-aurora-gold" />
                    <span>Full Specs</span>
                  </button>

                  <button
                    onClick={() => openBooking(room.id)}
                    className="px-6 py-2.5 rounded-full bg-aurora-gold hover:bg-aurora-goldBright text-aurora-dark font-sans text-xs uppercase tracking-widest font-bold flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Reserve Suite</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
