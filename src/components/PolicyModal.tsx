import React from 'react';
import { X } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData.ts';

interface PolicyModalProps {
  type: 'privacy' | 'terms';
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({ type, onClose }) => {
  const isPrivacy = type === 'privacy';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-[#FAF6Ref] bg-[#FAF6EF] border border-[#D8C8B2] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#231F1C]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#D8C8B2]/70 bg-white/50 backdrop-blur-md">
          <h3 className="font-serif-editorial text-2xl font-medium text-[#231F1C]">
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Modal"
            className="w-9 h-9 rounded-full bg-[#EFE5D6] hover:bg-[#E5DAC8] text-[#231F1C] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#5C5147] leading-relaxed">
          <p className="text-xs uppercase tracking-wider text-[#8C6239] font-semibold">
            Effective Date: December 2026 · {HOTEL_INFO.name}, Rathbari, Malda, India
          </p>

          {isPrivacy ? (
            <>
              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">1. Information We Collect</h4>
                <p>
                  Hotel Mango Leaf ("we", "our", or "us") operates this web application to provide seamless room bookings,
                  dining inquiries, and banquet estimates. When you interact with our app, we may collect information such
                  as check-in/check-out dates, guest preferences, dietary notes in your dining query, and basic device information.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">2. Use of Local Storage</h4>
                <p>
                  Our application utilizes browser localStorage to save your legal consent preference, active language settings,
                  and temporary dining order query items. This data remains securely on your device and is not shared with any external third parties.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">3. Direct Inquiries via WhatsApp &amp; Email</h4>
                <p>
                  When you submit a direct room booking or banquet quotation via WhatsApp or email ({HOTEL_INFO.email}),
                  your structured inquiry details are transmitted directly to our front desk management team in Rathbari, Malda.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">4. Contact Us</h4>
                <p>
                  If you have any questions regarding this Privacy Policy, please contact us at {HOTEL_INFO.email} or call {HOTEL_INFO.phonePrimary}.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">1. Acceptance of Terms</h4>
                <p>
                  By accessing and using the Hotel Mango Leaf web application, you agree to comply with and be bound by these
                  Terms &amp; Conditions. If you do not agree with any part of these terms, please discontinue use of this application.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">2. Room Reservations &amp; Direct Tariffs</h4>
                <p>
                  Tariffs quoted on this platform reflect our direct desk advantage (saving 15%–20% compared to third-party OTA portals).
                  All reservations are subject to confirmation by our front desk at Rathbari, Malda upon presentation of valid government ID.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">3. Check-In &amp; Hotel Policies</h4>
                <p>
                  Standard check-in is between 12:00 PM and 2:00 PM, and check-out is at 12:00 PM. Guests must abide by hotel house rules,
                  governed by local jurisdiction in West Bengal, India.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-semibold text-[#231F1C] text-sm">4. Modifications</h4>
                <p>
                  We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of updated terms.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-white/50 border-t border-[#D8C8B2]/70 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold shadow-md transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
