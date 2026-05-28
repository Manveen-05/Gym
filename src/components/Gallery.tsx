import React from 'react';
import { galleryItems } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const filteredItems = galleryItems;

  return (
    <section id="gallery" className="py-14 md:py-16 bg-brand-black relative grid-pattern">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-brand-cyan/2.5 blur-[120px] pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Header Block with Categories */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 mb-16">
          <div className="space-y-3 text-left">
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight leading-[0.95] uppercase">
              Our Elite Gym <br />
              <span className="text-zinc-600 font-serif italic lowercase font-normal">visual</span> records.
            </h2>
          </div>

          {/* Categories selectors hidden as requested to keep grid clean */}
        </div>

        {/* Symmetrical Minimalist Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item: GalleryItem) => (
            <div
              key={item.id}
              className="group flex flex-col justify-start space-y-4"
              id={`gallery-item-${item.id}`}
            >
              {/* Image Frame with hover pop and border outline */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 bg-[#0a0a0c] transition-all duration-500 hover:border-brand-cyan/25 hover:shadow-[0_12px_24px_rgba(0,0,0,0.5)]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* High-end Minimal Caption Underneath */}
              <div className="text-left select-none space-y-1 pl-1">
                <span className="font-mono text-[9px] text-brand-cyan font-bold tracking-widest uppercase block">
                  {item.category}
                </span>
                <h3 className="font-heading text-xs sm:text-sm font-black text-white uppercase tracking-tight leading-tight group-hover:text-brand-cyan transition-colors">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
