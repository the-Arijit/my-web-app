import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Link2, Copy, Check } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData.ts';

interface FooterProps {
  onShowToast?: (msg: string) => void;
  onOpenPrivacy?: () => void;
  onOpenTerms?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onShowToast, onOpenPrivacy, onOpenTerms }) => {
  const currentYear = new Date().getFullYear();
  const [siteOrigin, setSiteOrigin] = useState<string>('');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  useEffect(() => {
    setSiteOrigin(window.location.origin);
  }, []);

  const siteRoutes = [
    { label: 'Main Website', path: '/', targetId: '' },
    { label: 'Stays & Direct Rates', path: '/stays', targetId: 'experience' },
    { label: 'Rooms & Suites', path: '/rooms', targetId: 'rooms' },
    { label: 'Dining & Menu', path: '/dining', targetId: 'dining' },
    { label: 'Mini-Banquet Hall', path: '/banquet', targetId: 'banquet' },
    { label: 'Location & Landmarks', path: '/location', targetId: 'location' },
    { label: 'Clean Data Tables', path: '/tables', targetId: 'data-tables' },
    { label: 'Standalone HTML', path: '/hotel.html', targetId: '', isExternalFile: true }
  ];

  const handleCopyUrl = (path: string) => {
    const fullUrl = `${siteOrigin || window.location.origin}${path}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedPath(path);
    onShowToast?.(`Copied URL: ${fullUrl}`);
    setTimeout(() => setCopiedPath(null), 2000);
  };

  const handleRouteNavigate = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    targetId: string,
    isExternalFile?: boolean
  ) => {
    if (isExternalFile) return;
    e.preventDefault();
    window.history.pushState({}, '', path);
    if (!targetId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#FAF6EF] via-[#F2E9DA] to-[#EAE0CF] text-[#3D342C] pt-16 pb-10 text-xs">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Centered Editorial Wordmark */}
        <div className="text-center pb-12 mb-12 border-b border-[#D8C8B2]/70">
          <span className="font-serif-editorial text-3xl tracking-[0.18em] text-[#231F1C] block">
            {HOTEL_INFO.wordmark}
          </span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239] font-semibold mt-1 block">
            Hotel · Dining · Banquet · Malda
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">About Property</h4>
            <p className="text-slate-600 leading-relaxed">
              A recognized 3-star hospitality property in Rathbari, Malda, West Bengal. Providing comfortable lodging,
              authentic multi-cuisine dining, and an air-conditioned mini-banquet near NH 34.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2 text-slate-600">
              <li>
                <a
                  href="/stays"
                  onClick={(e) => handleRouteNavigate(e, '/stays', 'experience')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Direct Booking &amp; Savings
                </a>
              </li>
              <li>
                <a
                  href="/rooms"
                  onClick={(e) => handleRouteNavigate(e, '/rooms', 'rooms')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Rooms &amp; Suites
                </a>
              </li>
              <li>
                <a
                  href="/dining"
                  onClick={(e) => handleRouteNavigate(e, '/dining', 'dining')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Restaurant &amp; Menu
                </a>
              </li>
              <li>
                <a
                  href="/banquet"
                  onClick={(e) => handleRouteNavigate(e, '/banquet', 'banquet')}
                  className="hover:text-slate-950 transition-colors"
                >
                  Mini-Banquet Hall
                </a>
              </li>
              <li>
                <a
                  href="/tables"
                  onClick={(e) => handleRouteNavigate(e, '/tables', 'data-tables')}
                  className="hover:text-slate-950 transition-colors font-medium text-[#8C6239]"
                >
                  Parsed Data Tables
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Official Contacts</h4>
            <ul className="space-y-2.5 text-slate-600 tabular-nums">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                <a href={`tel:${HOTEL_INFO.phonePrimary.replace(/\s+/g, '')}`} className="hover:text-slate-950">
                  {HOTEL_INFO.phonePrimary}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                <a href={`tel:${HOTEL_INFO.phoneSecondary.replace(/[\s-]+/g, '')}`} className="hover:text-slate-950">
                  {HOTEL_INFO.phoneSecondary} (Banquet)
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#8C6239] shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-slate-950">
                  {HOTEL_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-slate-900 text-xs uppercase tracking-wider">Location</h4>
            <address className="not-italic text-slate-600 leading-relaxed flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#8C6239] mt-0.5 shrink-0" />
              <span>
                {HOTEL_INFO.address}. Landmark: Opposite Nabin Cinema Hall / Near NH 34.
              </span>
            </address>
          </div>
        </div>



        <div className="pt-6 border-t border-[#D8C8B2]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#6B5E52] text-[11px]">
          <p>&copy; {currentYear} {HOTEL_INFO.name}, Rathbari, Malda. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#231F1C] underline underline-offset-2 cursor-pointer font-medium"
            >
              Privacy Policy
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenTerms}
              className="hover:text-[#231F1C] underline underline-offset-2 cursor-pointer font-medium"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
