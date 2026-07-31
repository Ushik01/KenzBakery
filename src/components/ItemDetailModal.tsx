import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { X, Star, Plus, Minus, ShoppingBag, ShieldAlert, Sparkles, Send } from 'lucide-react';

export const ItemDetailModal: React.FC = () => {
  const { lang, selectedItemForDetail, setSelectedItemForDetail, addToCart, reviews, addReview } = useApp();
  const t = translations[lang];

  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  // Review Form state
  const [userRating, setUserRating] = useState(5);
  const [userName, setUserName] = useState('');
  const [userComment, setUserComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  if (!selectedItemForDetail) return null;

  const item = selectedItemForDetail;
  const itemReviews = reviews.filter(r => r.itemId === item.id);

  const toggleOption = (opt: string) => {
    setSelectedOptions(prev => 
      prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]
    );
  };

  const handleAddToCart = () => {
    addToCart(item, quantity, selectedOptions, notes);
    setSelectedItemForDetail(null);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userComment.trim()) return;

    setIsSubmittingReview(true);
    addReview({
      itemId: item.id,
      userName: userName.trim(),
      rating: userRating,
      comment: userComment.trim(),
    });

    setUserName('');
    setUserComment('');
    setIsSubmittingReview(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-amber-200 text-amber-950 relative my-8 max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedItemForDetail(null)}
          className="absolute top-4 ltr:right-4 rtl:left-4 z-10 w-10 h-10 rounded-full bg-black/50 text-white hover:bg-black/70 flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto space-y-6 p-6">
          
          {/* Header Image */}
          <div className="relative h-64 sm:h-72 -mx-6 -mt-6 bg-amber-100 overflow-hidden">
            <img
              src={item.image}
              alt={item.name[lang]}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 ltr:left-6 rtl:right-6 text-white space-y-1">
              <div className="flex items-center gap-2">
                <span className="bg-amber-500 text-amber-950 text-xs font-bold px-3 py-0.5 rounded-full">
                  {item.currency}{item.price.toFixed(2)}
                </span>
                {item.calories && (
                  <span className="bg-black/60 backdrop-blur-md text-amber-200 text-xs font-medium px-2.5 py-0.5 rounded-full border border-amber-500/30">
                    {item.calories} {lang === 'ar' ? 'سعرة' : 'kcal'}
                  </span>
                )}
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold drop-shadow-md">
                {item.name[lang]}
              </h2>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-sm text-amber-900/90 leading-relaxed font-light">
              {item.description[lang]}
            </p>
          </div>

          {/* Ingredients & Allergens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-amber-50/80 p-4 rounded-2xl border border-amber-200/80 text-xs">
            <div>
              <span className="font-bold text-amber-950 block mb-1">{t.ingredientsLabel}</span>
              <ul className="list-disc ltr:pl-4 rtl:pr-4 space-y-0.5 text-amber-900/80">
                {item.ingredients[lang].map((ing, i) => (
                  <li key={i}>{ing}</li>
                ))}
              </ul>
            </div>

            <div>
              <span className="font-bold text-rose-900 flex items-center gap-1 mb-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
                <span>{t.allergensLabel}</span>
              </span>
              <ul className="list-disc ltr:pl-4 rtl:pr-4 space-y-0.5 text-rose-900/80">
                {item.allergens[lang].map((alg, i) => (
                  <li key={i}>{alg}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Customization Options */}
          {item.customizationOptions && item.customizationOptions.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-amber-950 block">
                {lang === 'ar' ? 'تخصيص الطلب:' : 'Customize Options:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {item.customizationOptions.map((opt, i) => {
                  const optText = opt[lang];
                  const isSelected = selectedOptions.includes(optText);
                  return (
                    <button
                      key={i}
                      onClick={() => toggleOption(optText)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        isSelected
                          ? 'bg-amber-900 text-amber-50 font-bold'
                          : 'bg-amber-100/70 text-amber-900 hover:bg-amber-200'
                      }`}
                    >
                      {isSelected ? '✓ ' : '+ '}{optText}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Custom Notes */}
          <div>
            <label className="text-xs font-bold text-amber-950 block mb-1">
              {t.customNotes}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={lang === 'ar' ? 'مثال: بدون سكر إضافي، تسخين خفيف...' : 'e.g. Less sweet, extra napkin...'}
              className="w-full p-3 rounded-xl border border-amber-300 bg-amber-50/50 text-xs text-amber-950 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          {/* Add to Cart Actions Bar */}
          <div className="p-4 rounded-2xl bg-amber-900 text-amber-50 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-amber-950 p-1.5 rounded-xl border border-amber-800">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 flex items-center justify-center text-amber-100 font-bold"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-bold text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-lg bg-amber-900 hover:bg-amber-800 flex items-center justify-center text-amber-100 font-bold"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold text-sm shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              <span>{t.addToCart} • {item.currency}{(item.price * quantity).toFixed(2)}</span>
            </button>
          </div>

          {/* Ratings & Reviews for this item */}
          <div className="pt-4 border-t border-amber-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif font-bold text-lg text-amber-950 flex items-center gap-2">
                <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                <span>{t.totalReviews} ({itemReviews.length})</span>
              </h3>
              <span className="text-xs font-bold text-amber-900 bg-amber-100 px-2.5 py-1 rounded-lg">
                ★ {item.rating} / 5.0
              </span>
            </div>

            {/* Leave a Review Form */}
            <form onSubmit={handleReviewSubmit} className="bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-3">
              <h4 className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                <span>{t.leaveReview}</span>
              </h4>

              {/* Star Rating Input */}
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-amber-900 me-2">{t.yourRating}</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setUserRating(star)}
                    className="p-1 focus:outline-none"
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= userRating
                          ? 'fill-amber-400 text-amber-500'
                          : 'text-amber-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder={t.yourName}
                  className="w-full p-2.5 rounded-xl border border-amber-300 bg-white text-xs text-amber-950 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
              </div>

              <textarea
                required
                rows={2}
                value={userComment}
                onChange={(e) => setUserComment(e.target.value)}
                placeholder={t.yourComment}
                className="w-full p-2.5 rounded-xl border border-amber-300 bg-white text-xs text-amber-950 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
              />

              <button
                type="submit"
                disabled={isSubmittingReview}
                className="w-full py-2.5 rounded-xl bg-amber-900 hover:bg-amber-800 text-amber-100 font-bold text-xs flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t.submitReview}</span>
              </button>
            </form>

            {/* List of Reviews */}
            {itemReviews.length === 0 ? (
              <p className="text-xs text-amber-800/70 italic text-center py-4">
                {t.noReviewsYet}
              </p>
            ) : (
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {itemReviews.map((rev) => (
                  <div key={rev.id} className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-amber-950">{rev.userName}</span>
                      <div className="flex items-center gap-1 text-amber-500 font-bold">
                        <span>★ {rev.rating}</span>
                      </div>
                    </div>
                    <p className="text-amber-900/80 font-light">{rev.comment}</p>
                    <div className="text-[10px] text-amber-700/60 pt-0.5">{rev.date}</div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
