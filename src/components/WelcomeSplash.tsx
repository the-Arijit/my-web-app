import React, { useState, useEffect } from 'react';
import { ArrowRight, Leaf } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData.ts';

interface WelcomeSplashProps {
  onEnter: () => void;
}

export const WelcomeSplash: React.FC<WelcomeSplashProps> = ({ onEnter }) => {
  const [fadingOut, setFadingOut] = useState(false);

  const handleEnterClick = () => {
    setFadingOut(true);
    setTimeout(() => {
      onEnter();
    }, 600);
  };

  useEffect(() => {
    // Auto dismiss after 3.8 seconds if user doesn't click
    const timer = setTimeout(() => {
      setFadingOut(true);
      setTimeout(() => {
        onEnter();
      }, 600);
    }, 3800);
    return () => clearTimeout(timer);
  }, [onEnter]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-6 transition-opacity duration-700 bg-[#231F1C]/75 backdrop-blur-[28px] saturate-150 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient Glow Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#F6C290]/25 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-[#C8945E]/30 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-lg w-full bg-[#FAF6EF]/90 backdrop-blur-2xl border border-white/60 rounded-3xl p-8 sm:p-10 shadow-[0_30px_90px_rgba(35,27,22,0.35)] text-center space-y-6 transform transition-all duration-700 animate-float">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-[#8C6239] via-[#C8945E] to-[#F6C290] flex items-center justify-center shadow-xl shadow-amber-950/20">
          <Leaf className="w-8 h-8 text-[#FAF6EF]" />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C6239] font-bold block">
            3-Star Certified Hospitality
          </span>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl text-[#231F1C] tracking-tight">
            {HOTEL_INFO.name}
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5147] font-medium pt-1">
            Rathbari, Malda · Multi-Cuisine Dining &amp; Mini-Banquet Hall
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleEnterClick}
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#231F1C] hover:bg-[#3D342C] text-[#FAF6EF] text-xs font-semibold tracking-wider uppercase transition-all shadow-xl cursor-pointer hover:scale-105"
          >
            <span>Enter Experience</span>
            <ArrowRight className="w-4 h-4 text-[#F6C290]" />
          </button>
        </div>

        <p className="text-[11px] text-[#8C6239] tracking-wide pt-1">
          Direct Booking Desk · Save 15%–20% vs Portals
        </p>
      </div>
    </div>
  );
};
