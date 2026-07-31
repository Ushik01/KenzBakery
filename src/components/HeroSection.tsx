import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { ArrowRight, ArrowLeft, Sparkles, Star, Calendar, ChevronRight, ChevronLeft } from 'lucide-react';

import heroImg from '../assets/images/kenz_hero_bakery_1785416961773.jpg';

export const HeroSection: React.FC = () => {
  const { lang, setActiveTab, setIsAiOpen, setSelectedCategory, menuItems, setSelectedItemForDetail } = useApp();
  const t = translations[lang];

  // Pick top items for Bento tiles
  const bestsellerItem = menuItems.find(i => i.isBestseller) || menuItems[0];
  const seasonalItem = menuItems.find(i => i.isSeasonal) || menuItems[1];

  return (
    <section className="py-8 bg-stone-100 text-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]">
          
          {/* Tile 1: Main Story & Hero (Spans 2 cols, 2 rows on large screens) */}
          <div className="lg:col-span-2 lg:row-span-2 bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 ltr:right-0 rtl:left-0 w-40 h-40 bg-amber-50 rounded-full -mt-20 ltr:-mr-20 rtl:-ml-20 group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
            
            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>{t.tagline}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-stone-800 leading-tight">
                {lang === 'ar' ? (
                  <>مخبز كنز: حيث تلتقي <br/><span className="text-amber-800">الأصالة</span> بالحداثة.</>
                ) : (
                  <>Kenz Bakery: Where <br/><span className="text-amber-800">Tradition</span> Meets Modern Taste.</>
                )}
              </h1>

              <p className="text-stone-600 text-sm sm:text-base leading-relaxed max-w-md font-light">
                {t.heroSubheadline}
              </p>
            </div>

            {/* Bottom Metrics & Actions */}
            <div className="relative z-10 pt-6 mt-6 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-6">
                <div className="ltr:border-r rtl:border-l ltr:pr-6 rtl:pl-6 border-stone-200">
                  <div className="text-2xl font-bold text-stone-800">+15</div>
                  <div className="text-[11px] text-stone-400 font-bold uppercase tracking-wider">
                    {lang === 'ar' ? 'عاماً خبرة' : 'Years Heritage'}
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-stone-800">4.9</div>
                  <div className="text-[11px] text-stone-400 font-bold uppercase tracking-wider">
                    {lang === 'ar' ? 'تقييم العملاء' : 'Guest Rating'}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('menu')}
                className="px-6 py-3 rounded-full bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs sm:text-sm shadow-lg shadow-amber-900/10 flex items-center gap-2 transition-all active:scale-95"
              >
                <span>{t.browseMenuBtn}</span>
                {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Tile 2: Bestseller Item (Amber Card) */}
          <div 
            onClick={() => setSelectedItemForDetail(bestsellerItem)}
            className="lg:col-span-1 lg:row-span-1 bg-amber-800 rounded-3xl p-6 text-white flex flex-col justify-between shadow-sm relative overflow-hidden group cursor-pointer hover:bg-amber-900 transition-colors"
          >
            <div className="flex justify-between items-start z-10">
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
                {t.badgeBestseller}
              </span>
              <span className="text-sm font-bold flex items-center gap-1 bg-black/20 px-2 py-0.5 rounded-full">
                ★ {bestsellerItem.rating}
              </span>
            </div>

            <div className="z-10 pt-8 space-y-1">
              <h3 className="text-xl font-bold font-serif leading-snug group-hover:text-amber-200 transition-colors">
                {bestsellerItem.name[lang]}
              </h3>
              <p className="text-amber-200/90 text-xs line-clamp-1 font-light">
                {bestsellerItem.description[lang]}
              </p>
              <div className="text-sm font-bold text-amber-300 pt-1">
                ${bestsellerItem.price.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Tile 3: Seasonal Special (Dark Stone Card) */}
          <div 
            onClick={() => setSelectedItemForDetail(seasonalItem)}
            className="lg:col-span-1 lg:row-span-1 bg-stone-900 rounded-3xl p-6 text-white flex flex-col justify-between shadow-sm relative overflow-hidden group cursor-pointer hover:bg-stone-800 transition-colors"
          >
            <div className="flex justify-between items-start z-10">
              <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase text-amber-300 border border-amber-500/20">
                {t.badgeSeasonal}
              </span>
              <span className="text-sm font-bold flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded-full">
                ★ {seasonalItem.rating}
              </span>
            </div>

            <div className="z-10 pt-8 space-y-1">
              <h3 className="text-xl font-bold font-serif leading-snug group-hover:text-amber-300 transition-colors">
                {seasonalItem.name[lang]}
              </h3>
              <p className="text-stone-400 text-xs line-clamp-1 font-light">
                {seasonalItem.description[lang]}
              </p>
              <div className="text-sm font-bold text-amber-400 pt-1">
                ${seasonalItem.price.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Tile 4: Quick Menu Category Explorer (Stone card with 3 mini sub-cards) */}
          <div className="lg:col-span-2 lg:row-span-1 bg-stone-200/60 rounded-3xl p-6 border border-stone-300/60 flex flex-col justify-between gap-4">
            <div className="flex justify-between items-center">
              <span className="font-bold text-sm text-stone-800">{lang === 'ar' ? 'تصفح القائمة السريعة' : 'Quick Menu Browse'}</span>
              <button 
                onClick={() => setActiveTab('menu')}
                className="text-xs text-amber-800 font-bold hover:underline flex items-center gap-1"
              >
                <span>{lang === 'ar' ? 'مشاهدة الكل' : 'View All'}</span>
                {lang === 'ar' ? <ChevronLeft className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => {
                  setSelectedCategory('viennoiserie');
                  setActiveTab('menu');
                }}
                className="bg-white p-3.5 rounded-2xl text-center shadow-xs border border-stone-200/80 hover:border-amber-800 hover:shadow-md transition-all group"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🥐</div>
                <div className="text-xs font-bold text-stone-800">{t.catViennoiserie}</div>
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('sourdough');
                  setActiveTab('menu');
                }}
                className="bg-white p-3.5 rounded-2xl text-center shadow-xs border border-stone-200/80 hover:border-amber-800 hover:shadow-md transition-all group"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🥖</div>
                <div className="text-xs font-bold text-stone-800">{t.catSourdough}</div>
              </button>

              <button
                onClick={() => {
                  setSelectedCategory('arabic_sweets');
                  setActiveTab('menu');
                }}
                className="bg-white p-3.5 rounded-2xl text-center shadow-xs border border-stone-200/80 hover:border-amber-800 hover:shadow-md transition-all group"
              >
                <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🍰</div>
                <div className="text-xs font-bold text-stone-800">{t.catArabicSweets}</div>
              </button>
            </div>
          </div>

          {/* Tile 5: Catering & Bulk Orders (White Card with Image & Action) */}
          <div className="lg:col-span-2 lg:row-span-1 bg-white rounded-3xl p-6 border border-stone-200 shadow-sm flex flex-col sm:flex-row items-center gap-6">
            <div className="w-full sm:w-1/3 h-32 sm:h-full rounded-2xl overflow-hidden relative shrink-0 border border-stone-200">
              <img
                src={heroImg}
                alt="Catering"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
            </div>

            <div className="flex-1 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold">
                <Calendar className="w-3 h-3 text-amber-700" />
                <span>{t.cateringTitle}</span>
              </div>
              <h3 className="text-xl font-bold text-stone-800 font-serif">
                {lang === 'ar' ? 'خدمات الضيافة والمناسبات' : 'Luxury Event Catering'}
              </h3>
              <p className="text-stone-500 text-xs leading-relaxed font-light">
                {lang === 'ar' ? 'نلبي طلبات مناسباتكم الخاصة والشركات بأرقى صواني المخبوزات والحلويات.' : 'Custom gourmet spreads for corporate meetings, weddings, and special celebrations.'}
              </p>
              <button
                onClick={() => setActiveTab('catering')}
                className="inline-block pt-1 text-amber-800 text-xs font-bold underline underline-offset-4 hover:text-amber-900"
              >
                {t.scheduleCateringBtn}
              </button>
            </div>
          </div>

          {/* Tile 6: Featured Review Card */}
          <div className="lg:col-span-2 lg:row-span-1 bg-amber-50/60 border border-amber-200/80 rounded-3xl p-6 flex flex-col justify-between space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-800 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                  S
                </div>
                <div>
                  <div className="text-sm font-bold text-stone-900">سارة محمد (Sara M.)</div>
                  <div className="flex text-amber-500 text-xs">★★★★★</div>
                </div>
              </div>

              <span className="text-[10px] bg-amber-200/70 text-amber-900 px-2.5 py-1 rounded-full font-bold">
                {lang === 'ar' ? 'طلب مؤكد' : 'Verified Guest'}
              </span>
            </div>

            <p className="italic text-stone-700 text-xs sm:text-sm leading-relaxed font-light">
              "{lang === 'ar' ? 'أفضل تجربة تذوق للحلويات والكرواسون في المنطقة، الجودة دائماً ثابتة والخدمة ممتازة جداً!' : 'The finest sourdough and pastries! The kunafa croissant is absolutely extraordinary.'}"
            </p>

            <button
              onClick={() => setActiveTab('reviews')}
              className="w-full py-2 bg-white hover:bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold text-stone-700 shadow-xs transition-colors"
            >
              {t.leaveReview}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
