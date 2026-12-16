import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { DISTANCE_DATA, HOTEL_INFO } from '../data/hotelData.ts';

export const LocationShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showMap, setShowMap] = useState(false);

  const activeLandmark = DISTANCE_DATA[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? DISTANCE_DATA.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === DISTANCE_DATA.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="location" className="relative bg-transparent text-[#231F1C] pt-64 sm:pt-56 lg:pt-52 pb-24 arch-grid-light">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Editorial Destination Switcher */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold mb-2">
                HEART OF RATHBARI, MALDA
              </p>
              <h2
                className="font-serif-editorial font-normal leading-[1.06] text-slate-900"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)' }}
              >
                Connected to Every Landmark
              </h2>
            </div>

            {/* Active Landmark Spotlight */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-3">
                <h3 className="font-serif-editorial text-xl font-medium text-slate-900">{activeLandmark.landmark}</h3>
                <span className="h-[1px] flex-1 bg-[#F6C290]" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {activeLandmark.distance} · {activeLandmark.timeEstimate}. {activeLandmark.notes}
              </p>
            </div>

            {/* Clickable Landmark List */}
            <div className="space-y-3 pt-2 border-t border-slate-300/60">
              {DISTANCE_DATA.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setShowMap(false);
                    }}
                    className={`w-full text-left flex items-center justify-between py-1.5 transition-colors cursor-pointer ${
                      isActive ? 'text-slate-900 font-semibold' : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <span className="font-serif-editorial text-lg">{item.landmark}</span>
                    <span className="text-xs tabular-nums text-[#8C6239]">{item.distance}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex items-center gap-5">
              <a
                href="https://maps.google.com/?q=Hotel+Mango+Leaf+Rathbari+Malda"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D342C] hover:text-black transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => setShowMap(!showMap)}
                className="text-xs font-semibold text-[#8C6239] hover:text-[#231F1C] underline underline-offset-4 cursor-pointer"
              >
                {showMap ? 'Show Property View' : 'Toggle Live Map'}
              </button>
            </div>
          </div>

          {/* Right Column: Description + Showcase Frame with Apricot Navigation Arrows */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
                Situated on Uma Roy Sarani (Opposite Nabin Cinema Hall), offering effortless connectivity to Malda Town
                Station, NH 34, and the historic monuments of Gour &amp; Pandua.
              </p>
              <a
                href="#data-tables"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold whitespace-nowrap shrink-0 self-start sm:self-auto transition-all"
              >
                <span>Full Distance Matrix</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative">
              {/* Soft Dynamic Ambient Color-Blurred Aura Radiating Outside Image Edges */}
              <div
                key={activeLandmark.id}
                className="absolute -inset-3.5 sm:-inset-5 rounded-3xl opacity-65 blur-2xl transition-all duration-700 pointer-events-none scale-102"
                style={{
                  backgroundImage: `url(${activeLandmark.imageUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  filter: 'blur(32px) saturate(160%) brightness(1.05)'
                }}
              />

              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-[#1E1915] h-[340px] sm:h-[420px] border border-white/40">
                {showMap ? (
                  <iframe
                    title="Hotel Mango Leaf Location Map"
                    className="w-full h-full border-0"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3618.3243916964117!2d88.13689437537305!3d24.921021442838977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fafd1f6e2b6187%3A0x86133be46b0fa3bc!2sRathbari%2C%20Malda%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    allowFullScreen
                    loading="lazy"
                  />
                ) : (
                  <img
                    src={activeLandmark.imageUrl}
                    alt={activeLandmark.landmark}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                )}

                {/* Frosted Glass Address Caption Bar */}
                <div className="absolute bottom-4 left-4 right-4 glass-card-dark border border-white/20 rounded-xl p-3.5 flex items-center justify-between gap-4 text-white z-20 shadow-xl">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <MapPin className="w-4 h-4 text-[#F6C290] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-[#F6C290] block">
                        {activeLandmark.landmark} · {activeLandmark.distance}
                      </span>
                      <span className="text-[11px] text-white/80 block truncate">{HOTEL_INFO.address}</span>
                    </div>
                  </div>
                  <span className="text-[11px] text-white/80 whitespace-nowrap shrink-0 tabular-nums hidden sm:inline">
                    {activeLandmark.timeEstimate}
                  </span>
                </div>

                {/* Left / Right Circular Apricot Buttons */}
                {!showMap && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous Landmark"
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next Landmark"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer z-20"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
