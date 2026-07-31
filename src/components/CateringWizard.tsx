import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { CATERING_PACKAGES } from '../data/menuData';
import { BulkOrderRequest, CateringPackage } from '../types';
import { Users, Calendar, Clock, MapPin, Sparkles, Check, ChevronRight, ChevronLeft, Receipt, CheckCircle2, Building2, PartyPopper, Heart } from 'lucide-react';

import cateringSpreadImg from '../assets/images/kenz_catering_spread_1785416976606.jpg';

export const CateringWizard: React.FC = () => {
  const { lang, addCateringRequest, menuItems } = useApp();
  const t = translations[lang];

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [eventType, setEventType] = useState(lang === 'ar' ? 'اجتماع عمل شركات' : 'Corporate Meeting');
  const [guestCount, setGuestCount] = useState(25);
  const [eventDate, setEventDate] = useState(() => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 3);
    return nextWeek.toISOString().split('T')[0];
  });
  const [eventTime, setEventTime] = useState('10:00');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
  const [venueAddress, setVenueAddress] = useState('');
  
  // Package & Items
  const [selectedPackage, setSelectedPackage] = useState<CateringPackage | null>(CATERING_PACKAGES[0]);
  const [customQuantities, setCustomQuantities] = useState<Record<string, number>>({});
  const [setupServiceNeeded, setSetupServiceNeeded] = useState(true);

  // Contact
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Submitted Booking Result
  const [submittedBooking, setSubmittedBooking] = useState<BulkOrderRequest | null>(null);

  const eventTypes = [
    { id: 'corp', nameEn: 'Corporate Meeting', nameAr: 'اجتماع عمل شركات', icon: <Building2 className="w-4 h-4" /> },
    { id: 'wedding', nameEn: 'Wedding / Engagement', nameAr: 'حفل زفاف / خطوبة', icon: <Heart className="w-4 h-4" /> },
    { id: 'birthday', nameEn: 'Birthday / Party', nameAr: 'عيد ميلاد / حفلة خاصة', icon: <PartyPopper className="w-4 h-4" /> },
    { id: 'family', nameEn: 'Family Gathering', nameAr: 'لقاء عائلي كبير', icon: <Users className="w-4 h-4" /> },
  ];

  // Calculate Live Cost Estimation
  const packageCost = selectedPackage ? selectedPackage.pricePerGuest * guestCount : 0;
  
  const customItemsCost = Object.entries(customQuantities).reduce((sum, [itemId, qty]) => {
    const item = menuItems.find(m => m.id === itemId);
    const itemQty = Number(qty) || 0;
    return sum + (item ? item.price * itemQty : 0);
  }, 0);

  const setupFee = setupServiceNeeded ? 45.00 : 0.00;
  const deliveryFee = deliveryType === 'delivery' ? 25.00 : 0.00;
  const estimatedTotal = packageCost + customItemsCost + setupFee + deliveryFee;

  const handleCustomQtyChange = (itemId: string, delta: number) => {
    setCustomQuantities(prev => {
      const current = prev[itemId] || 0;
      const updated = Math.max(0, current + delta);
      if (updated === 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: updated };
    });
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) return;

    const selectedItemsArray = Object.entries(customQuantities).map(([itemId, quantity]) => ({
      itemId,
      quantity: Number(quantity)
    }));

    const newRequest: BulkOrderRequest = {
      id: 'KENZ-CAT-' + Math.floor(1000 + Math.random() * 9000),
      eventType,
      guestCount,
      date: eventDate,
      time: eventTime,
      deliveryType,
      address: venueAddress,
      packageId: selectedPackage?.id,
      selectedItemIds: selectedItemsArray,
      setupServiceNeeded,
      contactName,
      contactPhone,
      contactEmail,
      specialInstructions,
      estimatedTotal,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    addCateringRequest(newRequest);
    setSubmittedBooking(newRequest);
  };

  return (
    <section className="py-12 bg-amber-950 text-amber-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-amber-800 shadow-2xl p-6 sm:p-10 text-center space-y-4">
          <img
            src={cateringSpreadImg}
            alt="Kenz Bakery Catering"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.cateringTitle}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-amber-100">
              {lang === 'ar' ? 'صمم ضيافتك بلمسة كنز الفاخرة' : 'Design Your Luxury Catering Spread'}
            </h1>
            <p className="text-sm sm:text-base text-amber-200/80 font-light leading-relaxed">
              {t.cateringSubtitle}
            </p>
          </div>
        </div>

        {/* Wizard Card Container */}
        {submittedBooking ? (
          /* Confirmation Receipt Card */
          <div className="bg-amber-900/40 rounded-3xl p-6 sm:p-10 border border-amber-700/60 text-amber-50 max-w-2xl mx-auto text-center space-y-6 shadow-2xl animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold tracking-widest text-amber-400 uppercase">
                {lang === 'ar' ? 'رقم الحجز:' : 'Booking Ref:'} #{submittedBooking.id}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-100">
                {t.cateringSuccessTitle}
              </h2>
              <p className="text-xs sm:text-sm text-amber-200/80 font-light">
                {t.cateringSuccessDesc}
              </p>
            </div>

            {/* Receipt Breakdown */}
            <div className="bg-amber-950 p-6 rounded-2xl border border-amber-800 text-xs text-start space-y-3 font-mono">
              <div className="flex justify-between border-b border-amber-800/80 pb-2 font-bold text-amber-300">
                <span>{lang === 'ar' ? 'المناسبة:' : 'Event:'} {submittedBooking.eventType}</span>
                <span>{submittedBooking.guestCount} {lang === 'ar' ? 'ضيوف' : 'Guests'}</span>
              </div>
              <div className="flex justify-between text-amber-200/80">
                <span>{lang === 'ar' ? 'التاريخ والوقت:' : 'Date & Time:'}</span>
                <span>{submittedBooking.date} @ {submittedBooking.time}</span>
              </div>
              <div className="flex justify-between text-amber-200/80">
                <span>{lang === 'ar' ? 'الاسم والاتصال:' : 'Contact:'}</span>
                <span>{submittedBooking.contactName} ({submittedBooking.contactPhone})</span>
              </div>
              {selectedPackage && (
                <div className="flex justify-between text-amber-200/80">
                  <span>{lang === 'ar' ? 'الباقة:' : 'Package:'} {selectedPackage.title[lang]}</span>
                  <span>${packageCost.toFixed(2)}</span>
                </div>
              )}
              {setupServiceNeeded && (
                <div className="flex justify-between text-amber-200/80">
                  <span>{lang === 'ar' ? 'خدمة التنسيق والعرض:' : 'On-Site Setup Service:'}</span>
                  <span>$45.00</span>
                </div>
              )}
              <div className="flex justify-between border-t border-amber-800/80 pt-3 font-bold text-sm text-amber-400">
                <span>{t.estimatedTotalLabel}</span>
                <span>${submittedBooking.estimatedTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSubmittedBooking(null);
                setStep(1);
              }}
              className="px-8 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm transition-all"
            >
              {lang === 'ar' ? 'حجز طلب جديد' : 'Schedule Another Order'}
            </button>
          </div>
        ) : (
          /* Multi-step Wizard */
          <div className="bg-amber-900/40 rounded-3xl p-6 sm:p-8 border border-amber-700/60 space-y-8 shadow-xl">
            
            {/* Steps Progress Header */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center text-xs font-semibold">
              <button
                onClick={() => setStep(1)}
                className={`p-3 rounded-2xl border transition-all ${
                  step === 1 ? 'bg-amber-500 text-amber-950 font-bold border-amber-400 shadow-md' : 'bg-amber-950/60 text-amber-300/80 border-amber-800'
                }`}
              >
                {t.stepEventDetails}
              </button>
              <button
                onClick={() => setStep(2)}
                className={`p-3 rounded-2xl border transition-all ${
                  step === 2 ? 'bg-amber-500 text-amber-950 font-bold border-amber-400 shadow-md' : 'bg-amber-950/60 text-amber-300/80 border-amber-800'
                }`}
              >
                {t.stepPackages}
              </button>
              <button
                onClick={() => setStep(3)}
                className={`p-3 rounded-2xl border transition-all ${
                  step === 3 ? 'bg-amber-500 text-amber-950 font-bold border-amber-400 shadow-md' : 'bg-amber-950/60 text-amber-300/80 border-amber-800'
                }`}
              >
                {t.stepCustomItems}
              </button>
              <button
                onClick={() => setStep(4)}
                className={`p-3 rounded-2xl border transition-all ${
                  step === 4 ? 'bg-amber-500 text-amber-950 font-bold border-amber-400 shadow-md' : 'bg-amber-950/60 text-amber-300/80 border-amber-800'
                }`}
              >
                {t.stepContact}
              </button>
            </div>

            {/* Step 1: Event Details */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="font-serif font-bold text-xl text-amber-100 border-b border-amber-800 pb-3">
                  {t.stepEventDetails}
                </h3>

                {/* Event Type Grid */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-amber-200 block">{t.eventTypeLabel}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {eventTypes.map((et) => {
                      const name = lang === 'ar' ? et.nameAr : et.nameEn;
                      const isSelected = eventType === name;
                      return (
                        <button
                          type="button"
                          key={et.id}
                          onClick={() => setEventType(name)}
                          className={`p-4 rounded-2xl border text-xs font-bold text-start flex items-center gap-3 transition-all ${
                            isSelected
                              ? 'bg-amber-500 text-amber-950 border-amber-400 shadow-md'
                              : 'bg-amber-950/80 text-amber-200 border-amber-800 hover:bg-amber-900'
                          }`}
                        >
                          <div className={`p-2 rounded-xl ${isSelected ? 'bg-amber-950 text-amber-400' : 'bg-amber-900 text-amber-300'}`}>
                            {et.icon}
                          </div>
                          <span>{name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Count Slider & Number Input */}
                <div className="space-y-3 bg-amber-950/80 p-5 rounded-2xl border border-amber-800">
                  <div className="flex justify-between items-center text-xs font-bold text-amber-200">
                    <span>{t.guestCountLabel}</span>
                    <span className="text-amber-400 text-base">{guestCount} {lang === 'ar' ? 'شخصاً' : 'Guests'}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="200"
                    step="5"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-amber-400/60 font-mono">
                    <span>5</span>
                    <span>50</span>
                    <span>100</span>
                    <span>200+</span>
                  </div>
                </div>

                {/* Date & Time Picker */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-amber-200 block mb-1.5">{t.eventDateLabel}</label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs font-semibold text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-amber-200 block mb-1.5">{t.eventTimeLabel}</label>
                    <input
                      type="time"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs font-semibold text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                {/* Delivery vs Pickup */}
                <div className="space-y-3">
                  <label className="text-xs font-bold text-amber-200 block">{t.orderTypeLabel}</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryType('delivery')}
                      className={`p-3.5 rounded-2xl border text-xs font-bold transition-all ${
                        deliveryType === 'delivery'
                          ? 'bg-amber-500 text-amber-950 border-amber-400'
                          : 'bg-amber-950 text-amber-200 border-amber-800'
                      }`}
                    >
                      {t.deliveryOption} (+$25)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType('pickup')}
                      className={`p-3.5 rounded-2xl border text-xs font-bold transition-all ${
                        deliveryType === 'pickup'
                          ? 'bg-amber-500 text-amber-950 border-amber-400'
                          : 'bg-amber-950 text-amber-200 border-amber-800'
                      }`}
                    >
                      {t.pickupOption} ($0)
                    </button>
                  </div>
                </div>

                {deliveryType === 'delivery' && (
                  <div>
                    <label className="text-xs font-bold text-amber-200 block mb-1.5">{t.venueAddressLabel}</label>
                    <input
                      type="text"
                      value={venueAddress}
                      onChange={(e) => setVenueAddress(e.target.value)}
                      placeholder={lang === 'ar' ? 'العنوان أو اسم القاعة...' : 'e.g., Grand Ballroom, Floor 4, Financial Center'}
                      className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                )}

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs flex items-center gap-2 transition-all"
                  >
                    <span>{t.stepPackages}</span>
                    {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Select Package */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="font-serif font-bold text-xl text-amber-100 border-b border-amber-800 pb-3">
                  {t.stepPackages}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {CATERING_PACKAGES.map((pkg) => {
                    const isSelected = selectedPackage?.id === pkg.id;
                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedPackage(pkg)}
                        className={`rounded-3xl p-5 border cursor-pointer transition-all flex flex-col justify-between space-y-4 ${
                          isSelected
                            ? 'bg-amber-900/90 border-amber-400 shadow-2xl ring-2 ring-amber-400'
                            : 'bg-amber-950/80 border-amber-800/80 hover:bg-amber-900/50'
                        }`}
                      >
                        <div className="space-y-3">
                          <img
                            src={pkg.image}
                            alt={pkg.title[lang]}
                            className="w-full h-36 object-cover rounded-2xl"
                            referrerPolicy="no-referrer"
                          />
                          <h4 className="font-serif font-bold text-base text-amber-100">
                            {pkg.title[lang]}
                          </h4>
                          <p className="text-xs text-amber-200/80 line-clamp-3 leading-relaxed">
                            {pkg.description[lang]}
                          </p>

                          <div className="pt-2">
                            <span className="text-xs font-bold text-amber-300 block mb-1">
                              {t.packageIncludes}
                            </span>
                            <ul className="text-[11px] text-amber-200/70 space-y-1 list-disc ltr:pl-4 rtl:pr-4">
                              {pkg.includes[lang].slice(0, 3).map((inc, i) => (
                                <li key={i}>{inc}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-amber-800/60 flex items-center justify-between">
                          <span className="font-bold text-amber-400 text-sm">
                            ${pkg.pricePerGuest.toFixed(2)} {t.perGuest}
                          </span>
                          <span className={`text-xs font-bold px-3 py-1.5 rounded-xl ${isSelected ? 'bg-amber-500 text-amber-950' : 'bg-amber-800 text-amber-200'}`}>
                            {isSelected ? t.selectedPackage : t.selectPackage}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between pt-4 border-t border-amber-800">
                  <button
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-2xl bg-amber-950 text-amber-200 font-bold text-xs border border-amber-800"
                  >
                    {lang === 'ar' ? 'السابق' : 'Back'}
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs flex items-center gap-2"
                  >
                    <span>{t.stepCustomItems}</span>
                    {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Add Custom Bakery Items & Setup */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h3 className="font-serif font-bold text-xl text-amber-100 border-b border-amber-800 pb-3">
                  {t.stepCustomItems}
                </h3>

                {/* Setup Service Toggle */}
                <div className="bg-amber-950/80 p-5 rounded-2xl border border-amber-800 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <span className="font-bold text-sm text-amber-100 block">
                      {t.setupServiceLabel} (+$45.00)
                    </span>
                    <p className="text-xs text-amber-300/70 font-light">
                      {t.setupServiceDesc}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={setupServiceNeeded}
                    onChange={(e) => setSetupServiceNeeded(e.target.checked)}
                    className="w-5 h-5 accent-amber-500 rounded cursor-pointer"
                  />
                </div>

                {/* Extra Menu Items Picker */}
                <div className="space-y-3">
                  <span className="text-xs font-bold text-amber-200 block">
                    {lang === 'ar' ? 'إضافة قطع مخبوزات إضافية بالصواني:' : 'Add Extra Bakery Trays / Items:'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto p-1">
                    {menuItems.map((item) => {
                      const currentQty = customQuantities[item.id] || 0;
                      return (
                        <div
                          key={item.id}
                          className="bg-amber-950/60 p-3 rounded-2xl border border-amber-800 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <img src={item.image} alt={item.name[lang]} className="w-12 h-12 object-cover rounded-xl shrink-0" referrerPolicy="no-referrer" />
                            <div>
                              <div className="font-bold text-amber-100">{item.name[lang]}</div>
                              <div className="text-amber-400 font-mono">${item.price.toFixed(2)}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 bg-amber-900 p-1 rounded-xl">
                            <button
                              type="button"
                              onClick={() => handleCustomQtyChange(item.id, -1)}
                              className="w-6 h-6 rounded-lg bg-amber-950 text-amber-100 font-bold"
                            >
                              -
                            </button>
                            <span className="w-5 text-center font-bold text-amber-200">{currentQty}</span>
                            <button
                              type="button"
                              onClick={() => handleCustomQtyChange(item.id, 1)}
                              className="w-6 h-6 rounded-lg bg-amber-950 text-amber-100 font-bold"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-amber-800">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 rounded-2xl bg-amber-950 text-amber-200 font-bold text-xs border border-amber-800"
                  >
                    {lang === 'ar' ? 'السابق' : 'Back'}
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-xs flex items-center gap-2"
                  >
                    <span>{t.stepContact}</span>
                    {lang === 'ar' ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Contact & Final Review */}
            {step === 4 && (
              <form onSubmit={handleSubmitBooking} className="space-y-6 animate-fade-in">
                <h3 className="font-serif font-bold text-xl text-amber-100 border-b border-amber-800 pb-3">
                  {t.stepContact}
                </h3>

                {/* Estimated Total Summary Banner */}
                <div className="bg-amber-500 text-amber-950 p-5 rounded-2xl flex items-center justify-between font-bold">
                  <div>
                    <div className="text-xs uppercase tracking-wider">{t.estimatedTotalLabel}</div>
                    <div className="text-xs font-normal text-amber-900 mt-0.5">
                      {guestCount} {lang === 'ar' ? 'ضيوف' : 'guests'} • {eventType}
                    </div>
                  </div>
                  <div className="text-3xl font-serif">
                    ${estimatedTotal.toFixed(2)}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-amber-200 block mb-1">{t.yourName}</label>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={lang === 'ar' ? 'الاسم الكامل...' : 'Full Name'}
                      className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-amber-200 block mb-1">{lang === 'ar' ? 'رقم الهاتف / الواتساب:' : 'Phone / WhatsApp:'}</label>
                    <input
                      type="tel"
                      required
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                      className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-200 block mb-1">{lang === 'ar' ? 'البريد الإلكتروني:' : 'Email Address:'}</label>
                  <input
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="guest@example.com"
                    className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-amber-200 block mb-1">{t.specialInstructions}</label>
                  <textarea
                    rows={2}
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder={lang === 'ar' ? 'أي شروط خاصة للحساسية أو ترتيب الطاولات...' : 'Any dietary restrictions, theme colors or timing instructions...'}
                    className="w-full p-3 rounded-2xl bg-amber-950 border border-amber-800 text-xs text-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  />
                </div>

                <div className="flex justify-between pt-4 border-t border-amber-800">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="px-6 py-3 rounded-2xl bg-amber-950 text-amber-200 font-bold text-xs border border-amber-800"
                  >
                    {lang === 'ar' ? 'السابق' : 'Back'}
                  </button>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm shadow-xl flex items-center gap-2 transition-all active:scale-95"
                  >
                    <Receipt className="w-4 h-4" />
                    <span>{t.submitCateringRequest}</span>
                  </button>
                </div>
              </form>
            )}

          </div>
        )}

      </div>
    </section>
  );
};
