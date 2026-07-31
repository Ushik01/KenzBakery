import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { Star, MessageSquareQuote, CheckCircle, Send, Sparkles } from 'lucide-react';

export const RatingSystem: React.FC = () => {
  const { lang, reviews, addReview, menuItems } = useApp();
  const t = translations[lang];

  const [selectedStarFilter, setSelectedStarFilter] = useState<number | 'all'>('all');
  
  // New Review Form State
  const [selectedItemId, setSelectedItemId] = useState(menuItems[0]?.id || '');
  const [rating, setRating] = useState(5);
  const [userName, setUserName] = useState('');
  const [comment, setComment] = useState('');

  const filteredReviews = selectedStarFilter === 'all'
    ? reviews
    : reviews.filter(r => r.rating === selectedStarFilter);

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim() || !selectedItemId) return;

    addReview({
      itemId: selectedItemId,
      userName: userName.trim(),
      rating,
      comment: comment.trim(),
    });

    setUserName('');
    setComment('');
  };

  return (
    <section className="py-12 bg-amber-50 text-amber-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200 text-amber-900 text-xs font-bold border border-amber-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.ratingTitle}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-amber-950">
            {t.ratingSubtitle}
          </h2>
        </div>

        {/* Rating Summary & Review Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Rating Metrics Card */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-amber-200/80 shadow-sm space-y-6">
            <div className="text-center pb-6 border-b border-amber-100 space-y-2">
              <div className="text-5xl font-serif font-bold text-amber-950">{averageRating}</div>
              <div className="flex justify-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-6 h-6 fill-amber-400 text-amber-500" />
                ))}
              </div>
              <p className="text-xs text-amber-800/80 font-medium">
                {t.totalReviews} ({reviews.length})
              </p>
            </div>

            {/* Filter by Rating */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-950 block">{lang === 'ar' ? 'تصفية حسب التقييم:' : 'Filter by Stars:'}</span>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedStarFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedStarFilter === 'all'
                      ? 'bg-amber-900 text-amber-50'
                      : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                  }`}
                >
                  {t.catAll} ({reviews.length})
                </button>
                {[5, 4, 3].map((star) => {
                  const count = reviews.filter(r => r.rating === star).length;
                  return (
                    <button
                      key={star}
                      onClick={() => setSelectedStarFilter(star)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                        selectedStarFilter === star
                          ? 'bg-amber-900 text-amber-50'
                          : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                      }`}
                    >
                      <span>★ {star}</span>
                      <span className="text-[10px] opacity-80">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Write a Review Form */}
            <form onSubmit={handleSubmit} className="pt-4 border-t border-amber-100 space-y-4">
              <h3 className="font-serif font-bold text-base text-amber-950 flex items-center gap-2">
                <MessageSquareQuote className="w-5 h-5 text-amber-700" />
                <span>{t.leaveReview}</span>
              </h3>

              {/* Select Bakery Item */}
              <div>
                <label className="text-xs font-semibold text-amber-900 block mb-1">
                  {lang === 'ar' ? 'اختر صنف المخبز:' : 'Select Bakery Item:'}
                </label>
                <select
                  value={selectedItemId}
                  onChange={(e) => setSelectedItemId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-amber-300 bg-amber-50/50 text-xs text-amber-950 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
                >
                  {menuItems.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name[lang]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating Star Picker */}
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-amber-900 me-2">{t.yourRating}</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        star <= rating
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-amber-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Name */}
              <input
                type="text"
                required
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder={t.yourName}
                className="w-full p-3 rounded-xl border border-amber-300 bg-white text-xs text-amber-950 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />

              {/* Comment */}
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.yourComment}
                className="w-full p-3 rounded-xl border border-amber-300 bg-white text-xs text-amber-950 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-50 font-bold text-xs shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>{t.submitReview}</span>
              </button>
            </form>

          </div>

          {/* Reviews List */}
          <div className="lg:col-span-7 space-y-4">
            {filteredReviews.length === 0 ? (
              <div className="bg-white p-8 rounded-3xl border border-amber-200 text-center space-y-2">
                <div className="text-3xl">⭐</div>
                <p className="text-sm text-amber-900 font-medium">{t.noReviewsYet}</p>
              </div>
            ) : (
              filteredReviews.map((rev) => {
                const menuItem = menuItems.find(m => m.id === rev.itemId);
                return (
                  <div
                    key={rev.id}
                    className="bg-white p-5 sm:p-6 rounded-3xl border border-amber-200/80 shadow-xs space-y-3 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-sm">
                          {rev.userName.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-amber-950 flex items-center gap-1.5">
                            <span>{rev.userName}</span>
                            {rev.verifiedOrder && (
                              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-medium px-2 py-0.5 rounded-full flex items-center gap-0.5">
                                <CheckCircle className="w-3 h-3 text-emerald-600" />
                                {lang === 'ar' ? 'طلب مؤكد' : 'Verified Guest'}
                              </span>
                            )}
                          </div>
                          {menuItem && (
                            <span className="text-xs text-amber-700 font-medium">
                              {menuItem.name[lang]}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                        <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                        <span>{rev.rating}.0</span>
                      </div>
                    </div>

                    <p className="text-sm text-amber-900/90 leading-relaxed font-light">
                      "{rev.comment}"
                    </p>

                    <div className="text-[11px] text-amber-700/60 text-end">
                      {rev.date}
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
