import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import { Home, Utensils, Users, Star, ShoppingBag } from 'lucide-react';
import { ActiveTab } from '../types';

export const MobileNav: React.FC = () => {
  const { lang, activeTab, setActiveTab, cart, setIsCartOpen } = useApp();
  const t = translations[lang];

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const items: { id: ActiveTab | 'cart'; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: t.navHome, icon: <Home className="w-5 h-5" /> },
    { id: 'menu', label: t.navMenu, icon: <Utensils className="w-5 h-5" /> },
    { id: 'catering', label: t.navCatering, icon: <Users className="w-5 h-5" /> },
    { id: 'reviews', label: t.navReviews, icon: <Star className="w-5 h-5" /> },
    {
      id: 'cart',
      label: t.navCart,
      icon: (
        <div className="relative">
          <ShoppingBag className="w-5 h-5" />
          {totalCartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-amber-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {totalCartCount}
            </span>
          )}
        </div>
      )
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-amber-950/95 backdrop-blur-md border-t border-amber-800/40 text-amber-200 px-2 py-2">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'cart') {
                  setIsCartOpen(true);
                } else {
                  setActiveTab(item.id as ActiveTab);
                }
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl min-w-[60px] transition-all ${
                isActive
                  ? 'text-amber-400 font-bold bg-amber-900/50'
                  : 'text-amber-300/70 hover:text-amber-200'
              }`}
            >
              <div className="mb-1">{item.icon}</div>
              <span className="text-[11px] truncate max-w-[64px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
