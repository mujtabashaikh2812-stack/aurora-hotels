import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/mockData';
import { GalleryItem } from '../types';
import { X, ZoomIn } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Architecture', 'Interiors', 'Gastronomy', 'Landscapes', 'Wellness'];

  const filteredItems = GALLERY_ITEMS.filter(item => activeCategory === 'All' || item.category === activeCategory);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="text-[10px] uppercase tracking-[0.4em] text-aurora-gold font-sans font-semibold">
          Visual Anthology
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-light text-slate-100">
          The Imagery of Aurora
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
          High-resolution editorial photography capturing moments of light, timber shadow, and natural silence across our global sanctuaries.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-sans uppercase tracking-wider transition-all ${
              activeCategory === cat
                ? 'bg-aurora-gold text-aurora-dark font-bold'
                : 'bg-aurora-cardDark text-slate-300 border border-white/10 hover:border-aurora-gold'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <div
            key={item.id}
            onClick={() => setActiveLightboxItem(item)}
            className="group cursor-pointer relative bg-aurora-cardDark border border-white/10 rounded-2xl overflow-hidden hover:border-aurora-gold/50 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="aspect-[4/3] w-full overflow-hidden relative">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="p-3 rounded-full bg-aurora-gold/80 text-aurora-dark">
                  <ZoomIn className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div className="p-4 space-y-1">
              <div className="text-[9px] uppercase tracking-widest text-aurora-gold">{item.category}</div>
              <div className="text-sm font-serif font-medium text-slate-100">{item.title}</div>
              <div className="text-xs text-slate-400 font-sans italic">{item.caption}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl animate-fade-in">
          <button
            onClick={() => setActiveLightboxItem(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-black/60 text-slate-200 hover:text-aurora-gold transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full text-center space-y-4">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-aurora-gold/30 shadow-2xl">
              <img src={activeLightboxItem.image} alt={activeLightboxItem.title} className="w-full h-full object-cover" />
            </div>
            <div className="text-lg font-serif text-slate-100">{activeLightboxItem.title}</div>
            <div className="text-xs text-slate-400 font-sans">{activeLightboxItem.caption}</div>
          </div>
        </div>
      )}

    </div>
  );
};
