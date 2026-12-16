import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Star, Plus, MessageSquare } from 'lucide-react';
import {
  HOTEL_IMAGES,
  REVIEWS_DATA,
  MENU_ITEMS,
  BANQUET_PLANS,
  HOTEL_INFO,
  MenuItem
} from '../data/hotelData.ts';

interface ReviewsAndPackagesProps {
  cartItems: { item: MenuItem; quantity: number }[];
  onAddToCart: (item: MenuItem) => void;
  onOpenCartDrawer: () => void;
  onShowToast: (msg: string) => void;
}

export const ReviewsAndPackages: React.FC<ReviewsAndPackagesProps> = ({
  cartItems,
  onAddToCart,
  onOpenCartDrawer,
  onShowToast
}) => {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [banquetGuests, setBanquetGuests] = useState(50);
  const [banquetPlatePrice, setBanquetPlatePrice] = useState(650);
  const [banquetOccasion, setBanquetOccasion] = useState('Birthday / Anniversary');
  const [activeCuisine, setActiveCuisine] = useState<string>('all');

  const foodScrollRef = useRef<HTMLDivElement>(null);

  const handleScrollFood = (direction: 'left' | 'right') => {
    if (foodScrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      foodScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const activeReview = REVIEWS_DATA[reviewIdx];
  const selectedBanquetPlan =
    BANQUET_PLANS.find((p) => p.pricePerPlate === banquetPlatePrice) || BANQUET_PLANS[1];
  const banquetTotal = banquetGuests * banquetPlatePrice;

  const totalCartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  const filteredMenu = MENU_ITEMS.filter((m) => activeCuisine === 'all' || m.category === activeCuisine);

  const handleSendBanquetWhatsApp = () => {
    const message =
      `*Mini-Banquet Hall Quotation Request - ${HOTEL_INFO.name}*\n\n` +
      `Occasion: ${banquetOccasion}\n` +
      `Guest Count: ${banquetGuests}\n` +
      `Catering Plan: ${selectedBanquetPlan.name} (₹${banquetPlatePrice}/plate)\n` +
      `Estimated Budget: ₹${banquetTotal.toLocaleString('en-IN')}\n\n` +
      `Please confirm date availability and full menu options.`;
    onShowToast('Opening WhatsApp for Banquet quotation...');
    window.open(`https://wa.me/${HOTEL_INFO.banquetWhatsAppNumber}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <>
      {/* SECTION: DINING & BANQUET SHOWCASE (Seamlessly Blended Warm Cream) */}
      <section
        id="dining"
        className="relative bg-gradient-to-b from-transparent via-[#F3EADB]/85 to-transparent text-[#231F1C] py-20 arch-grid-light"
      >
        <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10 space-y-12">
          {/* Dining Header & Filter */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold mb-2">
                THE MANGO LEAF RESTAURANT · 7:00 AM – 10:30 PM
              </p>
              <h2
                className="font-serif-editorial font-normal text-[#231F1C]"
                style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.15rem)' }}
              >
                Multi-Cuisine Dining &amp; Banquet Packages
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Dishes' },
                { id: 'north-indian', label: 'North Indian' },
                { id: 'bengali', label: 'Bengali' },
                { id: 'chinese', label: 'Indo-Chinese' },
                { id: 'breakfast', label: 'Thalis' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveCuisine(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    activeCuisine === tab.id
                      ? 'bg-[#F6C290] text-[#231F1C] shadow-sm'
                      : 'bg-white/75 hover:bg-white text-[#3D342C] border border-[#E0D2BE] backdrop-blur-md'
                  }`}
                >
                  {tab.label}
                </button>
              ))}

              {totalCartCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCartDrawer}
                  className="px-4 py-2 rounded-full bg-[#231F1C] text-[#F6C290] text-xs font-semibold border border-[#F6C290]/40 cursor-pointer"
                >
                  Order Query ({totalCartCount})
                </button>
              )}
            </div>
          </div>

          {/* Menu Horizontal Sliding Carousel */}
          <div className="relative">
            {/* Scroll Navigation Buttons */}
            <div className="flex items-center justify-end gap-3 mb-4">
              <button
                type="button"
                onClick={() => handleScrollFood('left')}
                aria-label="Scroll Left"
                className="w-10 h-10 rounded-full bg-white hover:bg-[#FAF6EF] border border-[#E0D2BE] text-[#231F1C] flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer btn-premium"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollFood('right')}
                aria-label="Scroll Right"
                className="w-10 h-10 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-[#231F1C] flex items-center justify-center shadow-sm transition-transform hover:scale-105 cursor-pointer btn-premium"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={foodScrollRef}
              className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-4 pt-1 px-1"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredMenu.map((item) => (
                <div
                  key={item.id}
                  className="w-[300px] sm:w-[350px] shrink-0 snap-start bg-white/90 backdrop-blur-xl rounded-2xl border border-[#E6DAC8] shadow-xl overflow-hidden flex flex-col justify-between group"
                >
                  {/* Clean Un-Shadowed Image Top */}
                  <div className="relative h-52 overflow-hidden bg-[#EADFD0]">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#231F1C]/80 backdrop-blur-md text-white text-[10px] font-medium uppercase tracking-wider">
                      {item.categoryLabel}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#F6C290] text-slate-900 text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      {item.diet}
                    </div>
                  </div>

                  {/* Clean Content Underneath Image (No Overlays) */}
                  <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-serif-editorial text-xl font-medium text-[#231F1C] leading-snug">{item.name}</h3>
                        <span className="text-base font-bold text-[#8C6239] tabular-nums shrink-0">₹{item.price}</span>
                      </div>
                      <p className="text-xs text-[#5C5147] mt-2 leading-relaxed">{item.description}</p>
                    </div>

                    <div className="pt-3 border-t border-[#EFE5D6] flex items-center justify-between">
                      <span className="text-[11px] text-[#8C6239] font-medium">Freshly Prepared</span>
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold cursor-pointer transition-all shadow-sm btn-premium"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Query</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Banquet Bento Split matching "Package Discount Offer" */}
          <div id="banquet" className="grid lg:grid-cols-12 gap-6 items-stretch pt-6">
            {/* Left Large Featured Banquet Card */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[380px] shadow-2xl border border-white/20 flex items-end">
              <img
                src={HOTEL_IMAGES.restaurantDiningHall}
                alt="Hotel Mango Leaf Restaurant & Mini-Banquet Hall"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(16,22,28,0.2) 0%, rgba(16,22,28,0.88) 75%, rgba(16,22,28,0.96) 100%)'
                }}
              />
              <div className="relative z-10 p-8 space-y-3 w-full">
                <span className="text-xs uppercase tracking-[0.16em] text-[#F6C290] font-semibold block">
                  30 – 150+ Guests · Air-Conditioned Hall
                </span>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl text-white">
                  Mini-Banquet &amp; Celebration Packages
                </h3>
                <p className="text-xs sm:text-sm text-white/80 max-w-md leading-relaxed">
                  Host birthdays, ring ceremonies, anniversaries, and corporate conferences with full PA audio,
                  generator backup, and curated in-house buffets starting ₹450/plate.
                </p>
              </div>
            </div>

            {/* Right Interactive Frosted Glass Banquet Estimator */}
            <div className="lg:col-span-6 bg-[#241E1A]/82 backdrop-blur-2xl border border-white/30 rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-[#F6C290] font-semibold block">
                      Event Cost Estimator
                    </span>
                    <h3 className="font-serif-editorial text-2xl text-white">Calculate Your Banquet Budget</h3>
                  </div>
                  <span className="text-xs text-white/75 tabular-nums">30–150+ Guests</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="banquetOccasion" className="block text-xs text-white/75 mb-1.5">
                      Occasion Type
                    </label>
                    <select
                      id="banquetOccasion"
                      value={banquetOccasion}
                      onChange={(e) => setBanquetOccasion(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F6C290] cursor-pointer"
                    >
                      <option value="Birthday / Anniversary" className="text-slate-900">
                        Birthday / Anniversary
                      </option>
                      <option value="Engagement / Ring Ceremony" className="text-slate-900">
                        Engagement / Ring Ceremony
                      </option>
                      <option value="Corporate Meeting / Seminar" className="text-slate-900">
                        Corporate Meeting / Seminar
                      </option>
                      <option value="Family Get-Together" className="text-slate-900">
                        Family Get-Together
                      </option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="banquetTier" className="block text-xs text-white/75 mb-1.5">
                      Catering Package
                    </label>
                    <select
                      id="banquetTier"
                      value={banquetPlatePrice}
                      onChange={(e) => setBanquetPlatePrice(parseInt(e.target.value, 10))}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#F6C290] cursor-pointer"
                    >
                      {BANQUET_PLANS.map((plan) => (
                        <option key={plan.id} value={plan.pricePerPlate} className="text-slate-900">
                          {plan.name} (₹{plan.pricePerPlate}/plate)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-white/80 mb-1.5 tabular-nums">
                    <label htmlFor="banquetGuestsRange">Guest Count: {banquetGuests} Guests</label>
                    <span>₹{banquetPlatePrice}/plate</span>
                  </div>
                  <input
                    id="banquetGuestsRange"
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={banquetGuests}
                    onChange={(e) => setBanquetGuests(parseInt(e.target.value, 10))}
                    className="w-full accent-[#F6C290] cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="tabular-nums">
                  <span className="text-[11px] uppercase tracking-wider text-white/65 block">Estimated Total</span>
                  <span className="text-3xl font-bold text-[#F6C290]">₹{banquetTotal.toLocaleString('en-IN')}</span>
                </div>

                <button
                  type="button"
                  onClick={handleSendBanquetWhatsApp}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold tracking-wide cursor-pointer transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Quote to Event Desk</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: TESTIMONIALS (Blended Blurred Cream Wash + Frosted Cream Glass Card) */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-[#FAF6EF] via-[#EFE5D6] to-[#FAF6EF]">
        <img
          src={HOTEL_IMAGES.restaurantDiningHall}
          alt="Hotel Mango Leaf restaurant and guest hospitality"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-20 blur-[4px] scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #FAF6EF 0%, rgba(250,246,239,0.72) 25%, rgba(244,234,218,0.68) 75%, #FAF6EF 100%)'
          }}
        />

        <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Serif Title */}
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold">
                TESTIMONIAL · {HOTEL_INFO.reviewScore} ({HOTEL_INFO.reviewCount})
              </p>
              <h2
                className="font-serif-editorial font-normal leading-[1.06] text-[#231F1C]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)' }}
              >
                <span className="block">Guest Said About</span>
                <span className="flex items-center gap-4 mt-1 sm:pl-10">
                  <span className="hidden sm:inline-block w-12 h-[1px] bg-[#C8945E]" aria-hidden="true" />
                  <span>Our Hotel</span>
                </span>
              </h2>
            </div>

            {/* Right Frosted Translucent Warm Cream Testimonial Card */}
            <div className="lg:col-span-7 flex lg:justify-end">
              <div className="glass-testimonial border border-white/85 rounded-2xl p-8 sm:p-10 max-w-xl w-full shadow-[0_24px_60px_rgba(65,45,25,0.10)] text-[#231F1C] space-y-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(activeReview.rating)
                          ? 'fill-[#D9914A] text-[#D9914A]'
                          : 'fill-[#D9914A]/45 text-[#D9914A]'
                      }`}
                    />
                  ))}
                </div>

                <p className="font-serif-editorial italic text-xl sm:text-2xl leading-relaxed text-[#2A231E]">
                  "{activeReview.text}"
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#DECDB6]">
                  <div>
                    <span className="block text-sm font-semibold text-[#231F1C]">{activeReview.author}</span>
                    <span className="block text-xs text-[#8C6239] font-medium">{activeReview.role}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous Review"
                      onClick={() => setReviewIdx((prev) => (prev === 0 ? REVIEWS_DATA.length - 1 : prev - 1))}
                      className="w-9 h-9 rounded-full bg-white hover:bg-[#FAF6EF] border border-[#DECDB6] text-[#231F1C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next Review"
                      onClick={() => setReviewIdx((prev) => (prev === REVIEWS_DATA.length - 1 ? 0 : prev + 1))}
                      className="w-9 h-9 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-[#231F1C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
