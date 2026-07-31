import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, ArrowLeft, CheckCircle2, Clock, Truck } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { lang, isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, clearCart } = useApp();
  const t = translations[lang];

  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [isCheckoutComplete, setIsCheckoutComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const tax = subtotal * 0.05;
  const deliveryFee = fulfillmentType === 'delivery' ? 5.00 : 0.00;
  const grandTotal = subtotal + tax + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) return;
    const newOrderId = 'KENZ-ORD-' + Math.floor(10000 + Math.random() * 90000);
    setOrderId(newOrderId);
    setIsCheckoutComplete(true);
  };

  const handleFinish = () => {
    clearCart();
    setIsCheckoutComplete(false);
    setIsCartOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fade-in flex justify-end">
      <div className="bg-white max-w-md w-full h-full flex flex-col justify-between shadow-2xl border-s border-amber-200 text-amber-950 relative">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-amber-200 bg-amber-950 text-amber-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif font-bold text-lg text-amber-100">{t.cartTitle}</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-full hover:bg-amber-900 text-amber-300 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        {isCheckoutComplete ? (
          /* Checkout Completed View */
          <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center border border-emerald-300">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest text-amber-800 uppercase">
                {lang === 'ar' ? 'رقم الطلب:' : 'Order ID:'} #{orderId}
              </span>
              <h3 className="text-2xl font-serif font-bold text-amber-950">
                {t.orderSuccessTitle}
              </h3>
              <p className="text-xs text-amber-900/80 leading-relaxed font-light">
                {t.orderSuccessDesc}
              </p>
            </div>

            <div className="w-full bg-amber-50 p-4 rounded-2xl border border-amber-200 text-start space-y-2 text-xs">
              <div className="flex justify-between font-bold text-amber-950">
                <span>{t.total}</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-800 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>
                  {fulfillmentType === 'pickup'
                    ? (lang === 'ar' ? 'جاهز للاستلام خلال 20 دقيقة' : 'Ready for pickup in 20 mins')
                    : (lang === 'ar' ? 'التوصيل مجدول لمنزلك' : 'Scheduled for home delivery')}
                </span>
              </div>
            </div>

            <button
              onClick={handleFinish}
              className="w-full py-3 rounded-2xl bg-amber-900 hover:bg-amber-800 text-amber-50 font-bold text-sm transition-all"
            >
              {t.closeCart}
            </button>
          </div>
        ) : cart.length === 0 ? (
          /* Empty Cart State */
          <div className="p-8 flex-1 flex flex-col items-center justify-center text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-2xl">
              🥐
            </div>
            <h3 className="font-bold text-base text-amber-950">{t.cartEmpty}</h3>
            <p className="text-xs text-amber-900/70 font-light max-w-xs">{t.cartEmptyDesc}</p>
            <button
              onClick={() => setIsCartOpen(false)}
              className="mt-4 px-6 py-2.5 rounded-xl bg-amber-900 text-amber-50 text-xs font-bold"
            >
              {t.browseMenuBtn}
            </button>
          </div>
        ) : (
          /* Cart Items List */
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            
            {/* Fulfillment Type Selector */}
            <div className="bg-amber-50 p-1.5 rounded-2xl border border-amber-200 grid grid-cols-2 gap-1 text-xs font-bold">
              <button
                onClick={() => setFulfillmentType('pickup')}
                className={`py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                  fulfillmentType === 'pickup'
                    ? 'bg-amber-900 text-amber-50 shadow-sm'
                    : 'text-amber-900 hover:bg-amber-200/60'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{t.immediatePickup}</span>
              </button>
              <button
                onClick={() => setFulfillmentType('delivery')}
                className={`py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all ${
                  fulfillmentType === 'delivery'
                    ? 'bg-amber-900 text-amber-50 shadow-sm'
                    : 'text-amber-900 hover:bg-amber-200/60'
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>{t.scheduledDelivery}</span>
              </button>
            </div>

            {/* Items Cards */}
            <div className="space-y-3">
              {cart.map((ci) => (
                <div
                  key={ci.item.id}
                  className="bg-white p-3 rounded-2xl border border-amber-200/80 shadow-xs flex items-center gap-3"
                >
                  <img
                    src={ci.item.image}
                    alt={ci.item.name[lang]}
                    className="w-16 h-16 object-cover rounded-xl shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between items-start gap-1">
                      <h4 className="font-bold text-xs text-amber-950 truncate">
                        {ci.item.name[lang]}
                      </h4>
                      <button
                        onClick={() => removeFromCart(ci.item.id)}
                        className="text-rose-600 hover:text-rose-800 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-xs font-bold text-amber-800">
                      ${(ci.item.price * ci.quantity).toFixed(2)}
                    </div>

                    {ci.notes && (
                      <p className="text-[10px] text-amber-700 italic truncate">
                        Note: {ci.notes}
                      </p>
                    )}

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex items-center gap-1 bg-amber-100 px-1.5 py-0.5 rounded-lg text-xs font-bold">
                        <button
                          onClick={() => updateQuantity(ci.item.id, ci.quantity - 1)}
                          className="w-5 h-5 rounded hover:bg-amber-200 flex items-center justify-center text-amber-950"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center">{ci.quantity}</span>
                        <button
                          onClick={() => updateQuantity(ci.item.id, ci.quantity + 1)}
                          className="w-5 h-5 rounded hover:bg-amber-200 flex items-center justify-center text-amber-950"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>

            {/* Special Instructions */}
            <div className="pt-2">
              <label className="text-xs font-bold text-amber-950 block mb-1">
                {t.specialInstructions}
              </label>
              <input
                type="text"
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                placeholder={lang === 'ar' ? 'عنوان الشقة، أو رقم التواصل...' : 'Apartment #, floor or gate instructions...'}
                className="w-full p-2.5 rounded-xl border border-amber-300 bg-amber-50/50 text-xs text-amber-950 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

          </div>
        )}

        {/* Drawer Footer Summary */}
        {!isCheckoutComplete && cart.length > 0 && (
          <div className="p-5 border-t border-amber-200 bg-amber-50/80 space-y-3">
            <div className="space-y-1.5 text-xs text-amber-900 font-medium">
              <div className="flex justify-between">
                <span>{t.subtotal}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>{t.taxLabel}</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              {fulfillmentType === 'delivery' && (
                <div className="flex justify-between">
                  <span>{t.deliveryFee}</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-sm text-amber-950 pt-2 border-t border-amber-200">
                <span>{t.total}</span>
                <span className="text-base text-amber-900">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm shadow-xl flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <span>{t.checkoutBtn}</span>
              {lang === 'ar' ? <ArrowLeft className="w-4 h-4 stroke-[2.5]" /> : <ArrowRight className="w-4 h-4 stroke-[2.5]" />}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
