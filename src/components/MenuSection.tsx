import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { MenuCategoryId, DietaryTag, MenuItem } from '../types';
import { Search, Star, Plus, Eye, Sparkles, SlidersHorizontal, Check } from 'lucide-react';

export const MenuSection: React.FC = () => {
  const { lang, addToCart, setSelectedItemForDetail, menuItems } = useApp();
  const t = translations[lang];

  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');
  const [selectedDietary, setSelectedDietary] = useState<DietaryTag | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price_asc' | 'price_desc'>('popular');

  const categories: { id: MenuCategoryId; label: string }[] = [
    { id: 'all', label: t.catAll },
    { id: 'viennoiserie', label: t.catViennoiserie },
    { id: 'sourdough', label: t.catSourdough },
    { id: 'cakes', label: t.catCakes },
    { id: 'arabic_sweets', label: t.catArabicSweets },
    { id: 'savory', label: t.catSavory },
    { id: 'beverages', label: t.catBeverages },
  ];

  const dietaryOptions: { id: DietaryTag | 'all'; label: string }[] = [
    { id: 'all', label: t.catAll },
    { id: 'vegan', label: t.tagVegan },
    { id: 'gluten_free', label: t.tagGlutenFree },
    { id: 'nut_free', label: t.tagNutFree },
    { id: 'sugar_free', label: t.tagSugarFree },
    { id: 'traditional_arabic', label: t.tagTraditionalArabic },
    { id: 'artisan_french', label: t.tagArtisanFrench },
  ];

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      // Category check
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Dietary check
      if (selectedDietary !== 'all' && !item.dietaryTags.includes(selectedDietary)) {
        return false;
      }
      // Search check
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const enName = item.name.en.toLowerCase();
        const arName = item.name.ar.toLowerCase();
        const enDesc = item.description.en.toLowerCase();
        const arDesc = item.description.ar.toLowerCase();
        if (!enName.includes(query) && !arName.includes(query) && !enDesc.includes(query) && !arDesc.includes(query)) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'popular') return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return 0;
    });
  }, [menuItems, selectedCategory, selectedDietary, searchQuery, sortBy]);

  return (
    <section className="py-12 bg-stone-100 text-stone-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200">
            <Sparkles className="w-3.5 h-3.5 text-amber-800" />
            <span>{t.appSubName}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-800">
            {t.navMenu}
          </h2>
          <p className="text-sm text-stone-600 font-light">
            {lang === 'ar' ? 'تصفح مخبوزاتنا اليومية وحلوياتنا الفاخرة المحضرة بفرن الحطب' : 'Handcrafted daily using organic flour, Normandy butter and natural yeast'}
          </p>
        </div>

        {/* Search & Sort Controls Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-stone-200 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-8 relative">
              <Search className="w-5 h-5 absolute top-1/2 -translate-y-1/2 ltr:left-3.5 rtl:right-3.5 text-stone-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full ltr:pl-11 rtl:pr-11 ltr:pr-4 rtl:pl-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-amber-800 text-sm text-stone-900 placeholder-stone-400 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 -translate-y-1/2 ltr:right-3 rtl:left-3 text-stone-500 text-xs hover:bg-stone-200 p-1 rounded-full"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Sort Selector */}
            <div className="md:col-span-4 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-amber-800 shrink-0" />
              <span className="text-xs font-bold text-stone-700 shrink-0">{t.sortBy}</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="w-full py-3 px-3 rounded-2xl bg-stone-50 border border-stone-200 text-xs font-bold text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-800"
              >
                <option value="popular">{t.sortPopular}</option>
                <option value="rating">{t.sortRating}</option>
                <option value="price_asc">{t.sortPriceAsc}</option>
                <option value="price_desc">{t.sortPriceDesc}</option>
              </select>
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-t border-stone-100 pt-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-amber-800 text-white shadow-sm'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Dietary Filter Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="font-bold text-stone-600 shrink-0">{t.filterByDietary}</span>
            {dietaryOptions.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedDietary(opt.id)}
                className={`px-3 py-1 rounded-full font-bold transition-all shrink-0 flex items-center gap-1 ${
                  selectedDietary === opt.id
                    ? 'bg-stone-800 text-white font-bold'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 border border-stone-200'
                }`}
              >
                {selectedDietary === opt.id && <Check className="w-3 h-3" />}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8">
            <div className="text-4xl mb-3">🥐</div>
            <h3 className="text-lg font-bold text-stone-800">
              {lang === 'ar' ? 'لم نجد أي صنف يطابق بحثك' : 'No menu items match your filter'}
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              {lang === 'ar' ? 'يرجى تغيير كلمات البحث أو إعادة ضبط تصفية النظام الغذائي' : 'Try searching for something else or reset dietary filters.'}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedDietary('all');
                setSearchQuery('');
              }}
              className="mt-4 px-5 py-2.5 rounded-full bg-amber-800 text-white text-xs font-bold hover:bg-amber-900"
            >
              {lang === 'ar' ? 'إعادة ضبط البحث' : 'Reset Search'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Item Image & Badge Container */}
                  <div className="relative h-48 overflow-hidden bg-stone-100">
                    <img
                      src={item.image}
                      alt={item.name[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Top Badges */}
                    <div className="absolute top-3 ltr:left-3 rtl:right-3 flex flex-wrap gap-1">
                      {item.isPopular && (
                        <span className="bg-amber-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                          {lang === 'ar' ? 'الأكثر طلباً' : 'Popular'}
                        </span>
                      )}
                      {item.isNew && (
                        <span className="bg-stone-800 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                          {lang === 'ar' ? 'جديد' : 'New'}
                        </span>
                      )}
                    </div>

                    {/* Price Tag */}
                    <div className="absolute bottom-3 ltr:right-3 rtl:left-3 bg-stone-900/90 backdrop-blur-md text-white font-bold text-sm px-3 py-1 rounded-full shadow-sm">
                      {item.currency}{item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-5 space-y-3">
                    
                    {/* Name & Rating */}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif font-bold text-lg text-stone-800 leading-snug">
                        {item.name[lang]}
                      </h3>
                      <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-full border border-amber-200 shrink-0 text-xs font-bold text-amber-900">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span>{item.rating}</span>
                        <span className="text-[10px] text-stone-400 font-normal">({item.reviewCount})</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-xs text-stone-500 line-clamp-2 font-light leading-relaxed">
                      {item.description[lang]}
                    </p>

                    {/* Dietary Tags */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.dietaryTags.map((tag) => {
                        let label = tag;
                        if (tag === 'vegan') label = t.tagVegan;
                        if (tag === 'gluten_free') label = t.tagGlutenFree;
                        if (tag === 'nut_free') label = t.tagNutFree;
                        if (tag === 'sugar_free') label = t.tagSugarFree;
                        if (tag === 'traditional_arabic') label = t.tagTraditionalArabic;
                        if (tag === 'artisan_french') label = t.tagArtisanFrench;

                        return (
                          <span
                            key={tag}
                            className="text-[10px] bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-full font-bold"
                          >
                            {label}
                          </span>
                        );
                      })}
                    </div>

                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedItemForDetail(item)}
                    className="py-2.5 px-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Eye className="w-4 h-4 text-stone-600" />
                    <span>{lang === 'ar' ? 'التفاصيل' : 'Details'}</span>
                  </button>

                  <button
                    onClick={() => addToCart(item, 1)}
                    className="py-2.5 px-3 rounded-full bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-amber-900/10 active:scale-95"
                  >
                    <Plus className="w-4 h-4 stroke-[2.5]" />
                    <span>{t.addToCart}</span>
                  </button>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
