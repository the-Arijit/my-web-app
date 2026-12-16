import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Wifi, Tv, Snowflake, BedDouble } from 'lucide-react';
import { HOTEL_INFO, ROOM_TIERS } from '../data/hotelData.ts';

interface RoomsSectionProps {
  onShowToast: (msg: string) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({ onShowToast }) => {
  const [focusedIndex, setFocusedIndex] = useState(1);

  const handlePrev = () => {
    setFocusedIndex((prev) => (prev === 0 ? ROOM_TIERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setFocusedIndex((prev) => (prev === ROOM_TIERS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="rooms" className="relative bg-transparent text-[#231F1C] py-20 arch-grid-light">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold mb-2">
            ACCOMMODATION &amp; COMFORT
          </p>
          <h2
            className="font-serif-editorial font-normal text-[#231F1C]"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}
          >
            Rooms &amp; Suites
          </h2>
        </div>

        {/* 4-Column Room Cards with Translucent Dark Glass Overlay */}
        <div className="relative">
          {/* Soft Dynamic Ambient Color-Blurred Aura Radiating Outside Room Card Edges */}
          <div
            key={ROOM_TIERS[focusedIndex].id}
            className="absolute -inset-4 sm:-inset-6 rounded-3xl opacity-50 blur-3xl transition-all duration-700 pointer-events-none scale-102"
            style={{
              backgroundImage: `url(${ROOM_TIERS[focusedIndex].imageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(36px) saturate(150%) brightness(1.05)'
            }}
          />

          <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROOM_TIERS.map((room, idx) => {
              const isFocused = idx === focusedIndex;
              return (
                <div
                  key={room.id}
                  onMouseEnter={() => setFocusedIndex(idx)}
                  className={`relative rounded-2xl overflow-hidden transition-all duration-300 group h-[430px] shadow-md ${
                    isFocused ? 'ring-2 ring-[#D49B63] shadow-xl' : ''
                  }`}
                >
                  <img
                    src={room.imageUrl}
                    alt={`${room.name} at Hotel Mango Leaf`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Dark Frosted Glass Card Overlay leaving upper room photo unobstructed */}
                  <div
                    className={`absolute inset-x-3 bottom-3 glass-card-dark border border-white/15 rounded-xl p-4 text-white transition-all duration-300 ${
                      isFocused ? 'min-h-[215px] flex flex-col justify-between' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#F6C290]">
                        <span>{room.tier}</span>
                        <span className="tabular-nums text-white/75">{room.area}</span>
                      </div>

                      <h3 className="font-serif-editorial text-2xl font-normal text-white mt-1">{room.name}</h3>

                      <div className="mt-2 pt-2 border-t border-white/15 flex items-baseline justify-between tabular-nums">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-white/65 block">Stay From</span>
                          <span className="text-lg font-bold text-[#F6C290]">
                            ₹{room.directPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-[11px] text-white/70"> / night</span>
                        </div>
                        <span className="text-[11px] text-white/50 line-through">
                          ₹{room.otaPrice.toLocaleString('en-IN')}
                        </span>
                      </div>

                      {isFocused && (
                        <div className="mt-3 space-y-2">
                          <p className="text-xs text-white/80 leading-relaxed">{room.description}</p>
                          <div className="flex items-center gap-3 text-white/75 pt-1">
                            <BedDouble className="w-3.5 h-3.5 text-[#F6C290]" />
                            <Snowflake className="w-3.5 h-3.5 text-[#F6C290]" />
                            <Wifi className="w-3.5 h-3.5 text-[#F6C290]" />
                            <Tv className="w-3.5 h-3.5 text-[#F6C290]" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between">
                      <a
                        href={`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=I%20would%20like%20to%20book%20the%20${encodeURIComponent(
                          room.name
                        )}%20(Rs.${room.directPrice}/night)%20at%20Hotel%20Mango%20Leaf.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onShowToast(`Opening WhatsApp for ${room.name}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F6C290] hover:text-white transition-colors"
                      >
                        <span>Book Direct</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <span className="text-[10px] text-emerald-300 tabular-nums">Save ₹{room.savings}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Indicator & Arrows matching Mockup */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Room"
            className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-500 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2">
            {ROOM_TIERS.map((r, i) => (
              <button
                key={r.id}
                type="button"
                aria-label={`Highlight ${r.name}`}
                onClick={() => setFocusedIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  i === focusedIndex ? 'w-5 bg-[#F6C290]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Room"
            className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-500 text-slate-600 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
