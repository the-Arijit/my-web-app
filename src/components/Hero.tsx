import React from 'react';
import { ArrowRight, Table2 } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData.ts';

interface HeroProps {
  onJumpToTables: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onJumpToTables }) => {
  return (
    <section className="relative min-h-[90vh] flex items-end pb-24 pt-32 overflow-hidden bg-[#FAF6EF]">
      {/* Hotel Mango Leaf Architectural Facade */}
      <img
        src={HOTEL_IMAGES.exteriorBuilding}
        alt="Hotel Mango Leaf building facade in Rathbari, Malda"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-[center_35%]"
      />

      {/* Warm Atmospheric Scrim + Smooth Cream Bottom Feather (No Hard Color Seam) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(35,28,22,0.22) 0%, rgba(28,22,18,0.48) 46%, rgba(28,22,18,0.72) 74%, rgba(250,246,239,0.92) 94%, #FAF6EF 100%)'
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28 backdrop-blur-[6px] pointer-events-none"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, black)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, black)'
        }}
      />
      <div className="absolute inset-0 arch-grid-slate pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          {/* Editorial Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.22em] text-white/85 font-medium">
              3-Star Certified Hospitality · Rathbari, Malda · Near NH 34
            </p>

            <h1
              className="font-serif-editorial font-normal text-white leading-[1.03] tracking-tight"
              style={{ fontSize: 'clamp(2.75rem, 5.5vw, 4.75rem)' }}
            >
              <span className="block">Unlock Your</span>
              <span className="flex items-center gap-5 mt-1 sm:pl-14">
                <span className="hidden sm:inline-block w-14 h-[1px] bg-[#F6C290]/80" aria-hidden="true" />
                <span>Best Stays</span>
              </span>
            </h1>

            <p className="text-sm sm:text-[15px] text-white/85 max-w-xl leading-relaxed font-normal">
              Welcome to {HOTEL_INFO.name} on Uma Roy Sarani — offering refined A/C accommodations, multi-cuisine
              Bengali and North Indian dining, and an intimate mini-banquet hall just 1.5 km from Malda Town Railway
              Station.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#booking-bar"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold tracking-wide transition-all shadow-lg shadow-black/20"
              >
                <span>Book Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <div className="flex items-center gap-3 text-xs text-white/85 tabular-nums pl-2">
                <span>{HOTEL_INFO.reviewScore} Rating</span>
                <span aria-hidden="true">·</span>
                <span>From ₹{HOTEL_INFO.startingTariff.toLocaleString('en-IN')}/night</span>
              </div>
            </div>
          </div>

          {/* Right: Frosted Translucent Glass Quick-Jump Card */}
          <div className="lg:col-span-5 flex lg:justify-end">
            <button
              type="button"
              onClick={onJumpToTables}
              className="glass-card-hero border border-white/25 hover:border-[#F6C290]/70 rounded-2xl p-3.5 sm:p-4 flex items-center gap-4 text-left transition-all group max-w-sm w-full shadow-2xl cursor-pointer"
            >
              <div className="space-y-1 flex-1 pl-1">
                <span className="block text-[11px] uppercase tracking-[0.16em] text-[#F6C290] font-semibold">
                  Parsed Directory
                </span>
                <span className="block font-serif-editorial text-xl text-white leading-snug">
                  Explore Rates &amp; Clean Tables
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-white/80 group-hover:text-white">
                  <span>View Tariffs, Menu &amp; Distances</span>
                  <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                </span>
              </div>

              <div className="relative w-24 h-20 rounded-xl overflow-hidden shrink-0 border border-white/20">
                <img
                  src={HOTEL_IMAGES.restaurantDiningHall}
                  alt="Hotel Mango Leaf restaurant lounge preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-md">
                    <Table2 className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
