import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { UtensilsCrossed, Heart, MapPin, Phone, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const { lang, setActiveTab } = useApp();
  const t = translations[lang];

  return (
    <footer className="bg-amber-950 text-amber-50 border-t border-amber-800/60 pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-amber-800/50">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-amber-950 flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-amber-100">
                {lang === 'ar' ? 'مخبز كنز' : 'Kenz Bakery'}
              </span>
            </div>
            <p className="text-xs text-amber-200/80 leading-relaxed max-w-sm font-light">
              {t.heroSubheadline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider">{t.navMenu}</h4>
            <ul className="space-y-2 text-amber-200/80">
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-amber-400 transition-colors">
                  {t.catViennoiserie}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-amber-400 transition-colors">
                  {t.catSourdough}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-amber-400 transition-colors">
                  {t.catArabicSweets}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('catering')} className="hover:text-amber-400 transition-colors font-semibold text-amber-300">
                  {t.cateringTitle}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="md:col-span-4 space-y-3 text-xs">
            <h4 className="font-bold text-amber-300 uppercase tracking-wider">{t.locationTitle}</h4>
            <div className="space-y-2 text-amber-200/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.locationAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{t.callUs}</span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a href="#instagram" className="p-2 rounded-xl bg-amber-900/60 hover:bg-amber-800 text-amber-300 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-2 rounded-xl bg-amber-900/60 hover:bg-amber-800 text-amber-300 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-amber-400/60 font-light gap-2">
          <div>{t.rightsReserved}</div>
          <div className="flex items-center gap-1">
            <span>{lang === 'ar' ? 'صُنع بـ' : 'Handcrafted with'}</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
