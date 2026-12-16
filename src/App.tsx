import { useState, useCallback, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { DirectExperience } from './components/DirectExperience.tsx';
import { LocationShowcase } from './components/LocationShowcase.tsx';
import { RoomsSection } from './components/RoomsSection.tsx';
import { AmenitiesShowcase } from './components/AmenitiesShowcase.tsx';
import { ReviewsAndPackages } from './components/ReviewsAndPackages.tsx';
import { DataTablesSection } from './components/DataTablesSection.tsx';
import { Footer } from './components/Footer.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { WelcomeSplash } from './components/WelcomeSplash.tsx';
import { FloatingContacts } from './components/FloatingContacts.tsx';
import { LegalConsentModal } from './components/LegalConsentModal.tsx';
import { PolicyModal } from './components/PolicyModal.tsx';
import { MenuItem } from './data/hotelData.ts';

interface ToastItem {
  id: string;
  msg: string;
}

const ROUTE_SECTION_MAP: Record<string, string> = {
  '/stays': 'experience',
  '/rooms': 'rooms',
  '/dining': 'dining',
  '/banquet': 'banquet',
  '/location': 'location',
  '/tables': 'data-tables',
  '/data': 'data-tables'
};

export default function App() {
  const [cartItems, setCartItems] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [hasAcceptedLegal, setHasAcceptedLegal] = useState<boolean>(() => {
    return localStorage.getItem('hotel_mango_leaf_legal_accepted') === 'true';
  });
  const [activePolicyModal, setActivePolicyModal] = useState<'privacy' | 'terms' | null>(null);

  const handleAcceptLegal = () => {
    localStorage.setItem('hotel_mango_leaf_legal_accepted', 'true');
    setHasAcceptedLegal(true);
    showToast('Legal consent accepted successfully');
  };

  const syncRouteScroll = useCallback((pathname: string) => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/';
    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.href = `${window.location.origin}${cleanPath}`;
    const targetId = ROUTE_SECTION_MAP[cleanPath];
    if (targetId) {
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, []);

  useEffect(() => {
    syncRouteScroll(window.location.pathname);
    const handlePopState = () => syncRouteScroll(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [syncRouteScroll]);

  const showToast = useCallback((msg: string) => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2800);
  }, []);

  const handleAddToCart = useCallback(
    (item: MenuItem) => {
      setCartItems((prev) => {
        const existing = prev.find((entry) => entry.item.id === item.id);
        if (existing) {
          return prev.map((entry) =>
            entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
          );
        }
        return [...prev, { item, quantity: 1 }];
      });
      showToast(`Added "${item.name}" to dining query`);
    },
    [showToast]
  );

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) => {
          if (entry.item.id === itemId) {
            const nextQty = entry.quantity + delta;
            return nextQty > 0 ? { ...entry, quantity: nextQty } : null;
          }
          return entry;
        })
        .filter(Boolean) as { item: MenuItem; quantity: number }[]
    );
  }, []);

  const handleRemoveItem = useCallback(
    (itemId: string) => {
      setCartItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
      showToast('Item removed from query');
    },
    [showToast]
  );

  const handleClearCart = useCallback(() => {
    setCartItems([]);
    showToast('Dining query cleared');
  }, [showToast]);

  const handleJumpToTables = useCallback(() => {
    window.history.pushState({}, '', '/tables');
    const el = document.getElementById('data-tables');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6EF] text-[#231F1C] flex flex-col font-sans relative overflow-x-clip">
      {/* Blurred Luxury Welcome Splash Screen */}
      {showSplash && <WelcomeSplash onEnter={() => setShowSplash(false)} />}

      {/* Continuous Ambient Blurred Warm Cream Atmospheric Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#F6C290]/20 blur-[120px]" />
        <div className="absolute top-[38%] -right-40 w-[560px] h-[560px] rounded-full bg-[#E8D5BC]/35 blur-[130px]" />
        <div className="absolute bottom-[-120px] left-[15%] w-[520px] h-[520px] rounded-full bg-[#F3DFC4]/30 blur-[120px]" />
      </div>

      {/* Translucent Frosted Top Bar */}
      <Header />

      {/* Main Content Flow */}
      <main className="flex-1 relative z-10">
        <Hero onJumpToTables={handleJumpToTables} />
        <DirectExperience onShowToast={showToast} />
        <LocationShowcase />
        <RoomsSection onShowToast={showToast} />
        <AmenitiesShowcase />
        <ReviewsAndPackages
          cartItems={cartItems}
          onAddToCart={handleAddToCart}
          onOpenCartDrawer={() => setIsCartOpen(true)}
          onShowToast={showToast}
        />
        <DataTablesSection onAddToCart={handleAddToCart} onShowToast={showToast} />
      </main>

      <div className="relative z-10">
        <Footer
          onShowToast={showToast}
          onOpenPrivacy={() => setActivePolicyModal('privacy')}
          onOpenTerms={() => setActivePolicyModal('terms')}
        />
      </div>

      {/* Floating Non-Draggable Frosted Translucent Quick Contacts Widget */}
      <FloatingContacts />

      {/* First-Time Legal & Compliance Consent Modal */}
      {!hasAcceptedLegal && <LegalConsentModal onAccept={handleAcceptLegal} />}

      {/* Full Policy Modals */}
      {activePolicyModal && (
        <PolicyModal type={activePolicyModal} onClose={() => setActivePolicyModal(null)} />
      )}

      {/* Translucent Dining Query Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onShowToast={showToast}
      />

      {/* Toast Notification Stack */}
      <div className="fixed top-24 right-6 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-[#231F1C]/90 backdrop-blur-xl text-[#FAF6EF] border border-white/15 font-medium px-4 py-2.5 rounded-full text-xs shadow-2xl flex items-center gap-2 pointer-events-auto"
          >
            <CheckCircle2 className="w-4 h-4 text-[#F6C290] shrink-0" />
            <span>{toast.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
