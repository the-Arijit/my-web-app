import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData.ts';

interface HeaderProps {
  onOpenInquiryDrawer?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Stays', href: '#experience', path: '/stays' },
    { label: 'Rooms', href: '#rooms', path: '/rooms' },
    { label: 'Dining', href: '#dining', path: '/dining' },
    { label: 'Banquet', href: '#banquet', path: '/banquet' },
    { label: 'Data Tables', href: '#data-tables', path: '/tables' }
  ];

  const handleNavigate = (e: React.MouseEvent<HTMLAnchorElement>, href: string, path: string) => {
    e.preventDefault();
    window.history.pushState({}, '', path);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const target = document.getElementById(href.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-header border-b border-white/25 transition-all duration-300">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavigate(e, '#', '/')}
          className="font-serif-editorial text-2xl sm:text-[26px] font-medium tracking-[0.14em] text-white whitespace-nowrap shrink-0 drop-shadow-sm"
        >
          {HOTEL_INFO.wordmark}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-white/95">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.path}
              onClick={(e) => handleNavigate(e, link.href, link.path)}
              className="btn-premium hover:text-[#F6C290] transition-colors whitespace-nowrap shrink-0 py-1 px-2 rounded-lg border-b border-transparent hover:border-[#F6C290] hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#booking-bar"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F6C290]/95 hover:bg-[#F6C290] text-slate-900 text-xs font-semibold tracking-wide btn-premium whitespace-nowrap shrink-0 shadow-sm backdrop-blur-md"
          >
            <span>Book Direct</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2.5 rounded-xl bg-white/15 text-white border border-white/25 backdrop-blur-md cursor-pointer btn-premium"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Translucent Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#26201B]/85 backdrop-blur-2xl border-b border-white/20 px-6 py-6">
          <nav className="flex flex-col gap-4 text-sm font-medium text-white">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.path}
                onClick={(e) => handleNavigate(e, link.href, link.path)}
                className="py-1.5 border-b border-white/15 hover:text-[#F6C290] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#booking-bar"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 py-3 rounded-full bg-[#F6C290] text-slate-900 font-semibold text-center text-xs tracking-wide"
            >
              Book Direct &amp; Save 15–20%
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
