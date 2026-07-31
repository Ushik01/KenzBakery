import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, MenuItem, CartItem, Review, BulkOrderRequest, ActiveTab } from '../types';
import { MENU_ITEMS, INITIAL_REVIEWS } from '../data/menuData';

interface AppContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, selectedOptions?: string[], notes?: string) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, qty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  reviews: Review[];
  addReview: (reviewData: Omit<Review, 'id' | 'date'>) => void;
  selectedItemForDetail: MenuItem | null;
  setSelectedItemForDetail: (item: MenuItem | null) => void;
  isAiOpen: boolean;
  setIsAiOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  cateringRequests: BulkOrderRequest[];
  addCateringRequest: (request: BulkOrderRequest) => void;
  menuItems: MenuItem[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem('kenz_lang');
    return (saved === 'ar' || saved === 'en') ? saved : 'en';
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kenz_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('kenz_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [selectedItemForDetail, setSelectedItemForDetail] = useState<MenuItem | null>(null);
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cateringRequests, setCateringRequests] = useState<BulkOrderRequest[]>(() => {
    try {
      const saved = localStorage.getItem('kenz_catering');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Calculate live average ratings on menu items
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);

  useEffect(() => {
    // Save lang & set HTML direction
    localStorage.setItem('kenz_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('kenz_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('kenz_reviews', JSON.stringify(reviews));
    
    // Recalculate menu ratings
    setMenuItems(prev => prev.map(item => {
      const itemReviews = reviews.filter(r => r.itemId === item.id);
      if (itemReviews.length === 0) return item;
      const sum = itemReviews.reduce((acc, r) => acc + r.rating, 0);
      const avg = Number((sum / itemReviews.length).toFixed(1));
      return {
        ...item,
        rating: avg,
        reviewCount: itemReviews.length
      };
    }));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('kenz_catering', JSON.stringify(cateringRequests));
  }, [cateringRequests]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const addToCart = (item: MenuItem, quantity = 1, selectedOptions: string[] = [], notes = '') => {
    setCart(prev => {
      const existingIndex = prev.findIndex(ci => ci.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          selectedOptions: [...(updated[existingIndex].selectedOptions || []), ...selectedOptions],
          notes: notes || updated[existingIndex].notes
        };
        return updated;
      } else {
        return [...prev, { item, quantity, selectedOptions, notes }];
      }
    });

    const itemTitle = item.name[lang];
    const toastText = lang === 'ar' 
      ? `تمت إضافة "${itemTitle}" إلى السلة`
      : `Added "${itemTitle}" to cart`;
    showToast(toastText);
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(ci => ci.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(ci => ci.item.id === itemId ? { ...ci, quantity: qty } : ci));
  };

  const clearCart = () => {
    setCart([]);
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewData,
      id: 'rev_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      verifiedOrder: true
    };
    setReviews(prev => [newReview, ...prev]);
    showToast(lang === 'ar' ? 'شكراً لك! تم إدراج تقييمك بنجاح' : 'Thank you! Your review has been posted');
  };

  const addCateringRequest = (req: BulkOrderRequest) => {
    setCateringRequests(prev => [req, ...prev]);
    showToast(lang === 'ar' ? 'تم تقديم طلب الضيافة بنجاح' : 'Catering booking request submitted');
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        activeTab,
        setActiveTab,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        reviews,
        addReview,
        selectedItemForDetail,
        setSelectedItemForDetail,
        isAiOpen,
        setIsAiOpen,
        toastMessage,
        showToast,
        cateringRequests,
        addCateringRequest,
        menuItems
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
