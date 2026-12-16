import React, { useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { HIGHLIGHT_RESOURCES, HOTEL_INFO } from '../data/hotelData.ts';

export const AmenitiesShowcase: React.FC = () => {
  const [activeId, setActiveId] = useState(HIGHLIGHT_RESOURCES[1].id);
  const activeResource = HIGHLIGHT_RESOURCES.find((r) => r.id === activeId) || HIGHLIGHT_RESOURCES[0];

  return (
    <section className="relative bg-gradient-to-b from-transparent via-[#F2E9DA]/80 to-transparent text-[#231F1C] py-20 arch-grid-light overflow-hidden">
      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Top Row: Title + Warm Apricot Help Line Pill */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold mb-2">
              EXPLORE THE HIGHLIGHTS
            </p>
            <h2
              className="font-serif-editorial font-normal leading-[1.08] text-[#231F1C]"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.15rem)' }}
            >
              Hotel &amp; Hospitality Resources
            </h2>
          </div>

          <a
            href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, '')}`}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-[#231F1C] shadow-md transition-all self-start sm:self-auto shrink-0"
          >
            <span className="w-8 h-8 rounded-full bg-white text-[#231F1C] flex items-center justify-center shrink-0">
              <Phone className="w-3.5 h-3.5" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-[10px] uppercase tracking-wider text-[#5C5147] font-semibold">
                Front Desk Help Line
              </span>
              <span className="block text-xs font-bold tabular-nums">{HOTEL_INFO.phonePrimary}</span>
            </span>
          </a>
        </div>

        {/* Interactive Split: Numbered List on Left + Dark Frosted Glass Feature Card on Right */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Numbered Navigation List */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-2.5">
            {HIGHLIGHT_RESOURCES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl flex items-center gap-3 transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#F6C290] border-[#E8AD74] text-[#231F1C] font-semibold shadow-md'
                      : 'bg-white/75 backdrop-blur-md hover:bg-white border-[#E4D7C5] text-[#3D342C]'
                  }`}
                >
                  <span className="text-xs font-bold tabular-nums opacity-75">{item.index}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Split Feature Showcase Card */}
          <div className="lg:col-span-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full min-h-[340px] bg-[#1E1915] grid md:grid-cols-12 border border-white/40">
              {/* Left Warm Espresso Frosted Panel */}
              <div className="md:col-span-5 bg-[#1E1915]/95 backdrop-blur-xl p-6 sm:p-8 flex flex-col justify-between z-10">
                <div className="space-y-4">
                  <span className="font-serif-editorial text-2xl text-[#F6C290] tabular-nums block">
                    {activeResource.index}
                  </span>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-white leading-snug">
                    {activeResource.title}
                  </h3>
                  <ul className="space-y-2.5 text-xs text-white/80 leading-relaxed pt-1">
                    {activeResource.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#F6C290] mt-0.5">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-4 border-t border-white/10">
                  <a
                    href={activeResource.ctaTarget}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#F6C290] transition-colors"
                  >
                    <span>{activeResource.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Photography */}
              <div className="md:col-span-7 relative min-h-[220px]">
                {/* Soft Dynamic Ambient Color-Blurred Aura Radiating Outside Image Edges */}
                <div
                  key={activeResource.id}
                  className="absolute -inset-3.5 sm:-inset-5 rounded-3xl opacity-65 blur-2xl transition-all duration-700 pointer-events-none scale-102"
                  style={{
                    backgroundImage: `url(${activeResource.imageUrl})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    filter: 'blur(32px) saturate(160%) brightness(1.05)'
                  }}
                />
                <img
                  src={activeResource.imageUrl}
                  alt={activeResource.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover relative z-10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
