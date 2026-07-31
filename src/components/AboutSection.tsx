import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { Clock, MapPin, Sparkles, Flame, ShieldCheck, Heart } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { lang, setActiveTab } = useApp();
  const t = translations[lang];

  return (
    <section className="py-16 bg-amber-900/10 text-amber-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-200/80 text-amber-900 text-xs font-bold border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.aboutSubtitle}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-950">
            {t.aboutTitle}
          </h2>
          <p className="text-base text-amber-900/80 leading-relaxed font-light">
            {t.aboutStoryP1}
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-amber-50 rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-sm">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-amber-950">
              {lang === 'ar' ? 'فن الخبز الأصيل وشغف الضيافة' : 'The Passion Behind Every Crumb'}
            </h3>
            <p className="text-sm sm:text-base text-amber-900/80 leading-relaxed">
              {t.aboutStoryP2}
            </p>
            <div className="pt-2 flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 bg-amber-200/60 px-3 py-1.5 rounded-xl border border-amber-300">
                <Heart className="w-4 h-4 text-amber-700 fill-amber-700" />
                <span>{lang === 'ar' ? 'وصفات متوارثة' : 'Heritage Recipes'}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 bg-amber-200/60 px-3 py-1.5 rounded-xl border border-amber-300">
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>{lang === 'ar' ? 'مكونات حلال 100%' : '100% Halal & Pure'}</span>
              </div>
            </div>
          </div>

          {/* Value Cards */}
          <div className="space-y-4">
            <div className="flex gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-amber-950">{t.valueFermentationTitle}</h4>
                <p className="text-xs text-amber-800/80 mt-1 leading-relaxed">{t.valueFermentationDesc}</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-amber-950">{t.valueIngredientsTitle}</h4>
                <p className="text-xs text-amber-800/80 mt-1 leading-relaxed">{t.valueIngredientsDesc}</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-2xl bg-white border border-amber-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-amber-950">{t.valueCraftTitle}</h4>
                <p className="text-xs text-amber-800/80 mt-1 leading-relaxed">{t.valueCraftDesc}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Hours & Location Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-amber-950 text-amber-50 rounded-3xl p-6 sm:p-8 border border-amber-800 flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-800/60 text-amber-400">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-amber-100">{t.hoursTitle}</h3>
                <p className="text-xs text-amber-300/80">{lang === 'ar' ? 'نستقبلكم بكل حب طوال الأسبوع' : 'Welcoming you daily'}</p>
              </div>
            </div>

            <div className="space-y-3 divide-y divide-amber-800/50 text-sm">
              <div className="pt-3 flex justify-between items-center">
                <span className="text-amber-200/80">{t.hoursWeekdays}</span>
              </div>
              <div className="pt-3 flex justify-between items-center">
                <span className="text-amber-200/80">{t.hoursWeekends}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('catering')}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm transition-all text-center"
            >
              {t.scheduleCateringBtn}
            </button>
          </div>

          <div className="bg-amber-950 text-amber-50 rounded-3xl p-6 sm:p-8 border border-amber-800 flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-800/60 text-amber-400">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-xl text-amber-100">{t.locationTitle}</h3>
                <p className="text-xs text-amber-300/80">{lang === 'ar' ? 'التوصيل متاح لجميع أرجاء المدينة' : 'City-wide express delivery'}</p>
              </div>
            </div>

            <p className="text-sm text-amber-200/90 leading-relaxed font-light">
              {t.locationAddress}
            </p>

            <div className="p-4 rounded-2xl bg-amber-900/40 border border-amber-800/60 text-xs text-amber-200 space-y-1">
              <div className="font-semibold text-amber-300">{t.callUs}</div>
              <div className="text-amber-300/70">{t.followUs}</div>
            </div>

            <button
              onClick={() => setActiveTab('menu')}
              className="w-full py-3 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-100 font-bold text-sm border border-amber-700/60 transition-all text-center"
            >
              {t.browseMenuBtn}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
