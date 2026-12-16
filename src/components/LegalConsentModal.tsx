import React, { useState } from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData.ts';
import { PolicyModal } from './PolicyModal.tsx';

interface LegalConsentModalProps {
  onAccept: () => void;
}

export const LegalConsentModal: React.FC<LegalConsentModalProps> = ({ onAccept }) => {
  const [activePolicy, setActivePolicy] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1713]/80 backdrop-blur-xl animate-fadeIn">
        <div className="relative w-full max-w-lg bg-[#FAF6EF] border border-[#D8C8B2] rounded-3xl shadow-[0_30px_90px_rgba(35,31,28,0.35)] p-6 sm:p-8 text-[#231F1C] flex flex-col space-y-6">
          <div className="w-12 h-12 rounded-2xl bg-[#F6C290]/30 border border-[#E6DAC8] flex items-center justify-center text-[#8C6239]">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold">
              {HOTEL_INFO.name} · Legal &amp; Compliance
            </span>
            <h3 className="font-serif-editorial text-2xl sm:text-3xl font-normal text-[#231F1C]">
              Welcome to Our Hospitality Portal
            </h3>
            <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed">
              Before you explore our rooms, dining menu, and direct booking advantages, please review and accept our{' '}
              <button
                type="button"
                onClick={() => setActivePolicy('privacy')}
                className="text-[#8C6239] font-semibold underline underline-offset-2 hover:text-[#231F1C] cursor-pointer"
              >
                Privacy Policy
              </button>{' '}
              and{' '}
              <button
                type="button"
                onClick={() => setActivePolicy('terms')}
                className="text-[#8C6239] font-semibold underline underline-offset-2 hover:text-[#231F1C] cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              .
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#EFE5D6]/70 border border-[#E0D2BE] text-xs text-[#5C5147] space-y-2">
            <p className="font-semibold text-[#231F1C]">What we store:</p>
            <p>
              We use secure browser storage only to remember your legal consent and temporary dining order queries. No personal data is tracked or sold.
            </p>
          </div>

          <div>
            <button
              type="button"
              onClick={onAccept}
              className="w-full py-3.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 font-semibold text-xs sm:text-sm tracking-wide flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer btn-premium"
            >
              <span>I Agree &amp; Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {activePolicy && <PolicyModal type={activePolicy} onClose={() => setActivePolicy(null)} />}
    </>
  );
};
