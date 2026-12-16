import React, { useState, useMemo } from 'react';
import { ArrowRight, Calendar, Users, Bed, Check, Copy } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_INFO, ROOM_TIERS } from '../data/hotelData.ts';

interface DirectExperienceProps {
  onShowToast: (msg: string) => void;
}

export const DirectExperience: React.FC<DirectExperienceProps> = ({ onShowToast }) => {
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const tomorrowStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }, []);

  const [checkIn, setCheckIn] = useState(todayStr);
  const [checkOut, setCheckOut] = useState(tomorrowStr);
  const [selectedRoomId, setSelectedRoomId] = useState(ROOM_TIERS[0].id);
  const [guests, setGuests] = useState('2 Adults');
  const [copied, setCopied] = useState(false);

  const selectedRoom = useMemo(
    () => ROOM_TIERS.find((r) => r.id === selectedRoomId) || ROOM_TIERS[0],
    [selectedRoomId]
  );

  const nights = useMemo(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.ceil((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const directTotal = selectedRoom.directPrice * nights;
  const otaTotal = selectedRoom.otaPrice * nights;
  const savingsTotal = otaTotal - directTotal;

  const handleCheckInChange = (val: string) => {
    setCheckIn(val);
    const next = new Date(val);
    next.setDate(next.getDate() + 1);
    const nextStr = next.toISOString().split('T')[0];
    if (new Date(checkOut) <= new Date(val)) {
      setCheckOut(nextStr);
    }
  };

  const buildBookingMessage = () =>
    `*Direct Booking Inquiry - ${HOTEL_INFO.name}*\n\n` +
    `Room Category: ${selectedRoom.name} (${selectedRoom.area})\n` +
    `Check-In: ${checkIn}\n` +
    `Check-Out: ${checkOut} (${nights} night${nights > 1 ? 's' : ''})\n` +
    `Guests: ${guests}\n` +
    `Estimated Direct Rate: ₹${directTotal.toLocaleString('en-IN')} (Saving ₹${savingsTotal.toLocaleString('en-IN')} vs OTA)\n\n` +
    `Please confirm availability and direct discount tariff.`;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = buildBookingMessage();
    onShowToast('Opening WhatsApp with your direct room calculation...');
    window.open(`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(buildBookingMessage());
    setCopied(true);
    onShowToast('Booking inquiry copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="experience"
      className="relative bg-gradient-to-b from-[#FAF6EF] via-[#F4ECE0]/85 to-[#FAF6EF] text-[#231F1C] pt-10 pb-36"
    >
      <div className="absolute inset-0 arch-grid-light pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold">
              THE LUXURY HOTEL · DIRECT DESK ADVANTAGE
            </p>

            <h2
              className="font-serif-editorial font-normal leading-[1.08] text-[#231F1C]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
            >
              Enjoy a Luxury Experience
            </h2>

            <p className="text-sm text-[#5C5147] leading-relaxed">
              Third-party travel portals charge 15%–20% extra commission. Reserve directly with our Rathbari reception
              desk to unlock our lowest room tariffs, priority early check-in, and complimentary breakfast options on
              Club &amp; Suite stays.
            </p>

            <div className="pt-2 space-y-2 text-xs text-[#3D342C] border-t border-[#D8C8B2]/70">
              <div className="flex items-center justify-between py-1">
                <span>Direct Deluxe Tariff</span>
                <span className="font-semibold tabular-nums text-[#231F1C]">₹1,560 / night (OTA ₹1,950)</span>
              </div>
              <div className="flex items-center justify-between py-1 border-t border-[#D8C8B2]/45">
                <span>Check-In / Check-Out</span>
                <span className="font-semibold tabular-nums text-[#231F1C]">12:00 PM – 2:00 PM / 12:00 PM</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=Hello,%20I%20want%20to%20claim%20the%20Direct%20Booking%20Rate%20at%20Hotel%20Mango%20Leaf.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-[#231F1C] text-xs font-semibold tracking-wide transition-all shadow-md"
              >
                <span>Claim Direct Rate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Architectural Lounge Photograph */}
          <div className="lg:col-span-7 relative">
            {/* Soft Dynamic Ambient Color-Blurred Aura Radiating Outside Image Edges */}
            <div
              className="absolute -inset-3.5 sm:-inset-5 rounded-3xl opacity-65 blur-2xl transition-all duration-700 pointer-events-none scale-102"
              style={{
                backgroundImage: `url(${HOTEL_IMAGES.restaurantDiningHall})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'blur(32px) saturate(160%) brightness(1.05)'
              }}
            />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/70 h-[360px] sm:h-[430px] bg-[#EADFD0] z-10">
              <img
                src={HOTEL_IMAGES.restaurantDiningHall}
                alt="Hotel Mango Leaf glass-walled restaurant and dining lounge"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Frosted Translucent Cream Glass Booking Bar */}
      <div id="booking-bar" className="relative z-20 max-w-[1160px] mx-auto px-6 lg:px-10 -mb-56 mt-12">
        <form
          onSubmit={handleSearchSubmit}
          className="glass-bar-light border border-white/90 rounded-2xl p-4 sm:p-5 shadow-[0_24px_60px_rgba(65,45,25,0.10)]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-stretch">
            {/* Check In */}
            <div className="lg:col-span-2 bg-white/90 rounded-xl p-3.5 border border-[#E6DAC8] flex flex-col justify-between">
              <label htmlFor="barCheckIn" className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A6B5D]">
                Check In
              </label>
              <div className="flex items-center gap-2 mt-1.5">
                <input
                  id="barCheckIn"
                  type="date"
                  value={checkIn}
                  min={todayStr}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  required
                  className="w-full text-xs font-medium text-[#231F1C] bg-transparent focus:outline-none tabular-nums"
                />
                <Calendar className="w-3.5 h-3.5 text-[#8C6239] shrink-0 pointer-events-none" />
              </div>
            </div>

            {/* Check Out */}
            <div className="lg:col-span-2 bg-white/90 rounded-xl p-3.5 border border-[#E6DAC8] flex flex-col justify-between">
              <label htmlFor="barCheckOut" className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A6B5D]">
                Check Out
              </label>
              <div className="flex items-center gap-2 mt-1.5">
                <input
                  id="barCheckOut"
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full text-xs font-medium text-[#231F1C] bg-transparent focus:outline-none tabular-nums"
                />
                <Calendar className="w-3.5 h-3.5 text-[#8C6239] shrink-0 pointer-events-none" />
              </div>
            </div>

            {/* Room Tier */}
            <div className="lg:col-span-3 bg-white/90 rounded-xl p-3.5 border border-[#E6DAC8] flex flex-col justify-between">
              <label htmlFor="barRoom" className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A6B5D]">
                Room Category
              </label>
              <div className="flex items-center gap-2 mt-1.5">
                <Bed className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                <select
                  id="barRoom"
                  value={selectedRoomId}
                  onChange={(e) => setSelectedRoomId(e.target.value)}
                  className="w-full text-xs font-medium text-[#231F1C] bg-transparent focus:outline-none cursor-pointer"
                >
                  {ROOM_TIERS.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} (₹{r.directPrice}/nt)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guests */}
            <div className="lg:col-span-2 bg-white/90 rounded-xl p-3.5 border border-[#E6DAC8] flex flex-col justify-between">
              <label htmlFor="barGuests" className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#7A6B5D]">
                Guests
              </label>
              <div className="flex items-center gap-2 mt-1.5">
                <Users className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                <select
                  id="barGuests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full text-xs font-medium text-slate-800 bg-transparent focus:outline-none cursor-pointer"
                >
                  <option value="1 Adult">1 Adult</option>
                  <option value="2 Adults">2 Adults</option>
                  <option value="2 Adults + 1 Child">2 Adults + 1 Child</option>
                  <option value="3+ Family Group">3+ Family Group</option>
                </select>
              </div>
            </div>

            {/* Primary Search & Book CTA */}
            <div className="lg:col-span-3 flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-[#F6C290] hover:bg-[#f1b479] text-slate-900 font-semibold text-xs sm:text-sm rounded-xl px-4 py-3.5 transition-all cursor-pointer shadow-sm whitespace-nowrap"
              >
                Search &amp; Book
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                title="Copy Booking Estimate"
                className="px-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/80 text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Quiet Tabular Estimate Footer inside Booking Bar */}
          <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-700 px-1 tabular-nums">
            <div>
              <span>{selectedRoom.name}</span>
              <span className="mx-2 text-slate-400">·</span>
              <span>{nights} Night{nights > 1 ? 's' : ''}</span>
              <span className="mx-2 text-slate-400">·</span>
              <span className="font-semibold text-slate-900">Direct Rate: ₹{directTotal.toLocaleString('en-IN')}</span>
              <span className="ml-2 text-slate-400 line-through">OTA ₹{otaTotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="font-semibold text-emerald-800">
              Direct Desk Savings: ₹{savingsTotal.toLocaleString('en-IN')} (0% Commission)
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
