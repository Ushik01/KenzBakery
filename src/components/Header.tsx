import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { ShoppingBag, Sparkles, Globe, UtensilsCrossed } from 'lucide-react';
import { ActiveTab } from '../types';

export const Header: React.FC = () => {
  const { lang, setLang, activeTab, setActiveTab, cart, setIsCartOpen, setIsAiOpen } = useApp();
  const t = translations[lang];

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'menu', label: t.navMenu },
    { id: 'catering', label: t.navCatering },
    { id: 'reviews', label: t.navReviews },
    { id: 'about', label: t.navAbout },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md text-stone-800 border-b border-stone-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Name */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-2xl bg-amber-800 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl font-bold tracking-tight text-amber-900 group-hover:text-amber-700 transition-colors">
                  {lang === 'ar' ? 'مخبز كنز' : 'Kenz Bakery'}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 hidden sm:inline-block">
                  {lang === 'ar' ? 'فاخر' : 'Artisan'}
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-light tracking-wide hidden sm:block">
                {lang === 'ar' ? 'مخبز وحلويات كنز الفاخرة' : 'Artisan Bakery & Sweet House'}
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-stone-100/80 p-1.5 rounded-full border border-stone-200">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                  activeTab === item.id
                    ? 'bg-amber-800 text-white shadow-sm'
                    : 'text-stone-600 hover:text-amber-900 hover:bg-stone-200/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2.5">
            
            {/* AI Assistant Button */}
            <button
              onClick={() => setIsAiOpen(true)}
              className="flex items-center gap-2 bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-full transition-all shadow-md shadow-amber-900/10 active:scale-95"
              title={t.askAssistantBtn}
            >
              <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
              <span className="hidden sm:inline">{t.askAssistantBtn}</span>
            </button>

            {/* Language Switcher Button */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 bg-white hover:bg-stone-100 text-stone-700 text-xs sm:text-sm px-3.5 py-2 rounded-full border border-stone-300 font-bold transition-all active:scale-95"
              title="Toggle Language / تغيير اللغة"
            >
              <Globe className="w-4 h-4 text-amber-800" />
              <span className="tracking-wider">{lang === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2.5 rounded-full bg-stone-900 text-white hover:bg-stone-800 transition-all shadow-md active:scale-95"
              title={t.cartTitle}
            >
              <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-amber-600 text-white font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-md animate-bounce">
                  {totalCartCount}
                </span>
              )}
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
