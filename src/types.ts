export type Language = 'en' | 'ar';

export type DietaryTag = 'vegan' | 'gluten_free' | 'nut_free' | 'sugar_free' | 'traditional_arabic' | 'artisan_french';

export type MenuCategoryId = 'all' | 'viennoiserie' | 'sourdough' | 'cakes' | 'arabic_sweets' | 'savory' | 'beverages';

export interface Review {
  id: string;
  itemId: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  verifiedOrder?: boolean;
}

export interface MenuItem {
  id: string;
  name: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  price: number; // in USD or local currency equivalent ($/AED)
  currency: string;
  category: MenuCategoryId;
  image: string;
  rating: number; // average e.g. 4.8
  reviewCount: number;
  dietaryTags: DietaryTag[];
  ingredients: {
    en: string[];
    ar: string[];
  };
  allergens: {
    en: string[];
    ar: string[];
  };
  isPopular?: boolean;
  isNew?: boolean;
  calories?: number;
  customizationOptions?: {
    en: string;
    ar: string;
  }[];
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  selectedOptions?: string[];
  notes?: string;
}

export interface CateringPackage {
  id: string;
  title: {
    en: string;
    ar: string;
  };
  description: {
    en: string;
    ar: string;
  };
  minGuests: number;
  pricePerGuest: number;
  recommendedFor: {
    en: string;
    ar: string;
  };
  image: string;
  includes: {
    en: string[];
    ar: string[];
  };
}

export interface BulkOrderRequest {
  id: string;
  eventType: string;
  guestCount: number;
  date: string;
  time: string;
  deliveryType: 'delivery' | 'pickup';
  address?: string;
  packageId?: string;
  selectedItemIds: { itemId: string; quantity: number }[];
  setupServiceNeeded: boolean;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  specialInstructions?: string;
  estimatedTotal: number;
  status: 'pending' | 'confirmed' | 'contacted';
  createdAt: string;
}

export type ActiveTab = 'home' | 'menu' | 'catering' | 'reviews' | 'about';
