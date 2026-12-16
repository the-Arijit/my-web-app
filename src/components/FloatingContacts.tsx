import React from 'react';
import { MessageCircle, Mail, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData.ts';

export const FloatingContacts: React.FC = () => {
  return (
    <aside aria-label="Quick Contacts" className="fixed bottom-6 right-6 z-40 flex flex-col gap-3.5 select-none pointer-events-auto">
      {/* WhatsApp Floating Button */}
      <a
        href={`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=Hello,%20I%20would%20like%20to%20inquire%20about%20Hotel%20Mango%20Leaf.`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        draggable="false"
        className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-2xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.12)] text-[#231F1C] flex items-center justify-center hover:bg-white/40 hover:scale-110 active:scale-95 transition-all group relative cursor-pointer"
      >
        <MessageCircle className="w-5 h-5 text-emerald-800 fill-emerald-800/20" />
        <span className="absolute right-14 px-2.5 py-1 rounded-lg bg-[#231F1C]/85 backdrop-blur-md text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          WhatsApp Chat
        </span>
      </a>

      {/* Phone Call Floating Button */}
      <a
        href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, '')}`}
        aria-label="Call Front Desk"
        draggable="false"
        className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-2xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.12)] text-[#231F1C] flex items-center justify-center hover:bg-white/40 hover:scale-110 active:scale-95 transition-all group relative cursor-pointer"
      >
        <Phone className="w-5 h-5 text-[#8C6239]" />
        <span className="absolute right-14 px-2.5 py-1 rounded-lg bg-[#231F1C]/85 backdrop-blur-md text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          Call Front Desk
        </span>
      </a>

      {/* Email Floating Button */}
      <a
        href={`mailto:${HOTEL_INFO.email}`}
        aria-label="Send Email"
        draggable="false"
        className="w-12 h-12 rounded-full bg-white/25 backdrop-blur-2xl border border-white/50 shadow-[0_8px_30px_rgba(0,0,0,0.12)] text-[#231F1C] flex items-center justify-center hover:bg-white/40 hover:scale-110 active:scale-95 transition-all group relative cursor-pointer"
      >
        <Mail className="w-5 h-5 text-[#8C6239]" />
        <span className="absolute right-14 px-2.5 py-1 rounded-lg bg-[#231F1C]/85 backdrop-blur-md text-white text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
          Send Email
        </span>
      </a>
    </aside>
  );
};
