import React from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, Copy } from 'lucide-react';
import { MenuItem, HOTEL_INFO } from '../data/hotelData.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: { item: MenuItem; quantity: number }[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onShowToast: (msg: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onShowToast
}) => {
  if (!isOpen) return null;

  const total = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);

  const getOrderMessage = () => {
    const list = cartItems
      .map((entry) => `• ${entry.item.name} x${entry.quantity} (₹${entry.item.price * entry.quantity})`)
      .join('\n');
    return (
      `*Restaurant Pre-Order / Table Query - ${HOTEL_INFO.name}*\n\n` +
      `Selected Items:\n${list}\n\n` +
      `Approx Total: ₹${total}\n\n` +
      `Please confirm table readiness or parcel takeaway timing.`
    );
  };

  const handleSendWhatsApp = () => {
    onShowToast('Opening WhatsApp with food order inquiry...');
    window.open(
      `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(getOrderMessage())}`,
      '_blank'
    );
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getOrderMessage());
    onShowToast('Order query copied to clipboard');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/50 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-md bg-[#FAF6EF]/95 backdrop-blur-2xl border-l border-white/60 h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto text-[#231F1C]">
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-[#DECDB6]">
            <div>
              <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#8C6239] block">
                Dining Inquiry
              </span>
              <h3 className="font-serif-editorial text-2xl text-[#231F1C]">Selected Dishes</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-white text-[#5C5147] hover:text-[#231F1C] border border-[#E4D7C5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {cartItems.length === 0 ? (
            <div className="py-16 text-center text-[#7A6B5D]">
              <p className="text-sm">No dishes added to your query yet.</p>
              <p className="text-xs mt-1">Select dishes from the dining menu or data table.</p>
            </div>
          ) : (
            <div className="divide-y divide-[#E6DAC8] mt-4">
              {cartItems.map(({ item, quantity }) => (
                <div key={item.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <h5 className="font-semibold text-[#231F1C] text-xs">{item.name}</h5>
                    <span className="text-xs font-semibold text-[#8C6239] tabular-nums">
                      ₹{item.price * quantity} (₹{item.price} each)
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center bg-white rounded-full border border-slate-300/80">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold tabular-nums">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-1 text-slate-600 hover:text-slate-900 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="pt-6 border-t border-slate-300/70 space-y-4">
            <div className="flex items-center justify-between tabular-nums">
              <span className="text-sm text-slate-600">Approximate Total</span>
              <span className="text-xl font-bold text-slate-900">₹{total.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 py-3 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                title="Copy order text"
                className="px-4 py-3 rounded-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 flex items-center justify-center cursor-pointer"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClearCart}
              className="w-full text-center text-xs text-slate-500 hover:text-red-600 cursor-pointer"
            >
              Clear selected dishes
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
