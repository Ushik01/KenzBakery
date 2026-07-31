import { MenuItem, CateringPackage, Review } from '../types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'k1',
    name: {
      en: 'Pistachio Kunafa Croissant',
      ar: 'كرواسون الكنافة بالفستق الحلبي'
    },
    description: {
      en: 'Flaky French butter croissant stuffed with rich pistachio cream, crunchy golden kunafa threads, and drizzled with orange blossom syrup.',
      ar: 'كرواسون فرنسي هش بزبدة نورماندي، محشو بكريمة الفستق الحلبي الملكية، خيوط الكنافة المقرمشة، ولمسة من قطر زهر البرتقال.'
    },
    price: 6.50,
    currency: '$',
    category: 'viennoiserie',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewCount: 128,
    dietaryTags: ['traditional_arabic', 'artisan_french'],
    isPopular: true,
    calories: 420,
    ingredients: {
      en: ['French Butter', 'Pistachio Cream', 'Kunafa Dough', 'Orange Blossom Syrup', 'Organic Flour'],
      ar: ['زبدة فرنسية', 'كريمة الفستق', 'عجينة كنافة', 'قطر زهر البرتقال', 'دقيق عضوي']
    },
    allergens: {
      en: ['Dairy', 'Gluten', 'Tree Nuts (Pistachio)'],
      ar: ['مشتقات الحليب', 'غلوتين', 'مكسرات (فستق حلبي)']
    },
    customizationOptions: [
      { en: 'Extra Pistachio Drizzle', ar: 'إضافة صوص فستق إضافي' },
      { en: 'Warm Before Serving', ar: 'تسخين قبل التقديم' }
    ]
  },
  {
    id: 'k2',
    name: {
      en: 'Classic Country Sourdough Loaf',
      ar: 'خبز الساوردو الريفي الفاخر'
    },
    description: {
      en: '24-hour slow fermented levain loaf with a dark blistered crust and open glossy crumb. Baked on stone hearths daily.',
      ar: 'رغيف ساوردو فاخر مخمر طبيعياً لمدة 24 ساعة، يتميز بقشرة ذهبية مقرمشة ولُب مهوّى وسهل الهضم.'
    },
    price: 8.00,
    currency: '$',
    category: 'sourdough',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviewCount: 94,
    dietaryTags: ['vegan', 'artisan_french'],
    isPopular: true,
    calories: 210,
    ingredients: {
      en: ['Organic Stone-Ground Wheat Flour', 'Natural Levain Starter', 'Filtered Water', 'Sea Salt'],
      ar: ['دقيق قمح عضوي مطحون بالحجر', 'خميرة ساوردو طبيعية', 'ماء مصفى', 'ملح بحري']
    },
    allergens: {
      en: ['Gluten'],
      ar: ['غلوتين']
    },
    customizationOptions: [
      { en: 'Sliced', ar: 'مقطع شرائح' },
      { en: 'Whole Loaf', ar: 'رغيف كامل' }
    ]
  },
  {
    id: 'k3',
    name: {
      en: 'Royal Baklava & Cardamom Box',
      ar: 'صندوق البقلاوة الملكية بالهيل'
    },
    description: {
      en: 'Assortment of handcrafted phyllo pastry nests filled with Iranian green pistachios, cashews, infused with cardamom syrup and wild honeycomb.',
      ar: 'تشكيلة فاخرة من رقائق الفيلو الهشة المحشوة بالفستق الأخضر والجوز، المعطرة بالهيل وعسل النحل الصافي.'
    },
    price: 18.00,
    currency: '$',
    category: 'arabic_sweets',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=800',
    rating: 5.0,
    reviewCount: 210,
    dietaryTags: ['traditional_arabic'],
    isPopular: true,
    calories: 380,
    ingredients: {
      en: ['Phyllo Pastry', 'Iranian Green Pistachios', 'Pure Ghee', 'Wild Honeycomb', 'Green Cardamom'],
      ar: ['عجينة فيلو', 'فستق حلبي أخضر', 'سمن حيواني نقي', 'عسل نحل طبيعي', 'هيل أخضر']
    },
    allergens: {
      en: ['Gluten', 'Tree Nuts (Pistachio, Cashew)', 'Dairy'],
      ar: ['غلوتين', 'مكسرات (فستق وجوز)', 'مشتقات الحليب']
    }
  },
  {
    id: 'k4',
    name: {
      en: 'Saffron & Rose Petal Tartlet',
      ar: 'تارت الزعفران وماء الورد الملكي'
    },
    description: {
      en: 'Crisp almond sablé shell filled with saffron custard, organic rose water whip, and garnished with candied edible gold leaf.',
      ar: 'قاعدة سابليه باللوز المقرمش محشوة بكاسترد الزعفران الإيراني، كريمة ماء الورد العضوي، ومزينة بورق الذهب المأكول.'
    },
    price: 7.50,
    currency: '$',
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewCount: 76,
    dietaryTags: ['artisan_french', 'traditional_arabic'],
    calories: 310,
    ingredients: {
      en: ['Almond Sable', 'Organic Saffron Custard', 'Damask Rose Water Whip', 'Edible Gold Leaf'],
      ar: ['سابليه اللوز', 'كاسترد الزعفران العضوي', 'كريمة ماء الورد الجوري', 'ورق ذهب مأكول']
    },
    allergens: {
      en: ['Dairy', 'Eggs', 'Gluten', 'Tree Nuts (Almond)'],
      ar: ['مشتقات الحليب', 'بيض', 'غلوتين', 'مكسرات (لوز)']
    }
  },
  {
    id: 'k5',
    name: {
      en: 'Cheese & Zaatar Gourmet Fatayer',
      ar: 'فطائر أجبان بالزعتر البلدي'
    },
    description: {
      en: 'Soft sourdough pastry pocket filled with authentic Akkawi cheese, halloumi, and wild thyme zaatar blended with cold-pressed olive oil.',
      ar: 'فطيرة ساوردو هشة محشوة بجبن العكاوي والحلوم البلدي، مغطاة بالزعتر البري وزيت الزيتون المعصور على البارد.'
    },
    price: 4.50,
    currency: '$',
    category: 'savory',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviewCount: 150,
    dietaryTags: ['traditional_arabic'],
    isPopular: true,
    calories: 280,
    ingredients: {
      en: ['Akkawi Cheese', 'Halloumi Cheese', 'Wild Thyme Zaatar', 'Extra Virgin Olive Oil', 'Sourdough Dough'],
      ar: ['جبن عكاوي', 'جبن حلوم', 'زعتر بري', 'زيت زيتون بكر ممتاز', 'عجين ساوردو']
    },
    allergens: {
      en: ['Dairy', 'Gluten', 'Sesame'],
      ar: ['مشتقات الحليب', 'غلوتين', 'سمسم']
    },
    customizationOptions: [
      { en: 'Extra Zaatar Drizzle', ar: 'إضافة زيت وزعتر جانبي' },
      { en: 'Toasted Warm', ar: 'محمصة دافئة' }
    ]
  },
  {
    id: 'k6',
    name: {
      en: 'Gluten-Free Date & Almond Cake',
      ar: 'كيكة التمر واللوز (خالية من الغلوتين)'
    },
    description: {
      en: 'Moist almond flour sponge naturally sweetened with organic Medjool dates, topped with warm salted caramel sauce and toasted almond flakes.',
      ar: 'كيكة طرية بطحين اللوز ومحلاة بطبيعة تمر المجدول العضوي، يعلوها صوص التوفي بالكراميل المملح ورقائق اللوز المحمصة.'
    },
    price: 7.00,
    currency: '$',
    category: 'cakes',
    image: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    reviewCount: 62,
    dietaryTags: ['gluten_free', 'sugar_free'],
    isNew: true,
    calories: 260,
    ingredients: {
      en: ['Blanched Almond Flour', 'Medjool Dates', 'Organic Eggs', 'Salted Date Caramel', 'Cardamom'],
      ar: ['طحين لوز مقشر', 'تمر مجدول عضوي', 'بيض عضوي', 'كراميل التمر المملح', 'هيل']
    },
    allergens: {
      en: ['Tree Nuts (Almond)', 'Eggs', 'Dairy'],
      ar: ['مكسرات (لوز)', 'بيض', 'مشتقات الحليب']
    }
  },
  {
    id: 'k7',
    name: {
      en: 'Cardamom Saffron Karak Latte',
      ar: 'كرك لاتيه بالهيل والزعفران'
    },
    description: {
      en: 'Slow-simmered black tea infused with cracked green cardamom pods, pure saffron threads, steamed whole milk, and subtle honeycomb sweetness.',
      ar: 'شاي أسود معتق مغلي مع حبوب الهيل الأخضر ورشات الزعفران الأصلي، محضر بحليب كامل الدسم مبخر ولطيف الحلاوة.'
    },
    price: 4.00,
    currency: '$',
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    reviewCount: 180,
    dietaryTags: ['traditional_arabic'],
    isPopular: true,
    calories: 140,
    ingredients: {
      en: ['Ceylon Black Tea', 'Green Cardamom', 'Saffron Threads', 'Whole Milk or Oat Milk', 'Raw Honey'],
      ar: ['شاي أسام أسود', 'هيل أخضر', 'خيوط الزعفران', 'حليب كامل الدسم أو حليب الشوفان', 'عسل طبيعي']
    },
    allergens: {
      en: ['Dairy (Option for Oat Milk)'],
      ar: ['حليب (يتوفر خيار حليب الشوفان)']
    },
    customizationOptions: [
      { en: 'Oat Milk Substitute', ar: 'استبدال بحليب الشوفان' },
      { en: 'Less Sweet', ar: 'قليل السكر' }
    ]
  },
  {
    id: 'k8',
    name: {
      en: 'Vegan Chocolate Hazelnut Brioche',
      ar: 'بريوش الشوكولاتة والبندق (نباتي)'
    },
    description: {
      en: '100% plant-based soft brioche swirl filled with rich dark cocoa and roasted hazelnut praline paste.',
      ar: 'لفافة بريوش نباتية 100% هشة ولذيذة محشوة بفرن الشوكولاتة الداكنة ومعجون البندق المحمص.'
    },
    price: 5.50,
    currency: '$',
    category: 'viennoiserie',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    reviewCount: 45,
    dietaryTags: ['vegan', 'artisan_french'],
    calories: 340,
    ingredients: {
      en: ['Organic Unbleached Flour', 'Coconut Butter', 'Dark Cocoa 70%', 'Roasted Hazelnut Paste', 'Agave Syrup'],
      ar: ['طحين عضوي', 'زبدة جوز الهند', 'شوكولاتة داكنة 70%', 'معجون بندق محمص', 'شراب الأفاف']
    },
    allergens: {
      en: ['Gluten', 'Tree Nuts (Hazelnut)'],
      ar: ['غلوتين', 'مكسرات (بندق)']
    }
  }
];

export const CATERING_PACKAGES: CateringPackage[] = [
  {
    id: 'pkg-royal',
    title: {
      en: 'The Royal Arabian Sweets & Baklava Platter',
      ar: 'صينية الحلويات الملكية والبقلاوة'
    },
    description: {
      en: 'An opulent luxury presentation of pistachio kunafa tartlets, saffron baklava nests, cardamom date bites, and edible gold-dusted sweets.',
      ar: 'عرض فاخر ومبهر يضم صواني خشبية ملكية مع تارت الكنافة، عش البقلاوة بالزعفران، كرات التمر بالهيل، وحلويات مزينة بالذهب.'
    },
    minGuests: 15,
    pricePerGuest: 16.00,
    recommendedFor: {
      en: 'Weddings, VIP Corporate Events, Engagement Receptions',
      ar: 'الأعراس، المناسبات الرسمية للشركات، وحفلات الخطوبة'
    },
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=800',
    includes: {
      en: [
        '50+ Assorted Royal Baklava & Pistachio Kunafa Pieces',
        'Saffron & Cardamom Tartlets',
        'Custom Wooden Presentation Trays & Floral Decor',
        'Option for On-Site Tea & Coffee Server'
      ],
      ar: [
        '50+ قطعة متنوعة من البقلاوة الملكية وتارت الكنافة بالفستق',
        'تارتlet الزعفران والهيل العطري',
        'صواني تقديم خشبية وأكريليك مع تنسيق الزهور',
        'إمكانية توفير صباب شاي وقهوة للموقع'
      ]
    }
  },
  {
    id: 'pkg-morning',
    title: {
      en: 'Artisan Morning Viennoiserie & Sourdough Tower',
      ar: 'برج الإفطار الفرنسي المخبوز طازجاً'
    },
    description: {
      en: 'Freshly baked butter croissants, pistachio pastries, sourdough loaves, mini cheese fatayer, paired with organic jams and artisan butter.',
      ar: 'تشكيلة إفطار صباحية تضم كرواسون الزبدة، خبز الساوردو المقطع، فطائر الأجبان، مربيات طبيعية وزبدة نورماندي المستوردة.'
    },
    minGuests: 10,
    pricePerGuest: 12.00,
    recommendedFor: {
      en: 'Office Breakfast Meetings, Team Celebrations, Family Gatherings',
      ar: 'اجتماعات العمل الصباحية، حفل إفطار الفريق، والجمعات العائلية'
    },
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800',
    includes: {
      en: [
        'Mini Croissant Assortment (Butter, Pistachio, Zaatar)',
        'Fresh Sourdough Slices with Whipped Honey Butter',
        'Mini Cheese & Spinach Fatayer Trays',
        'Freshly Squeezed Orange Juice Carafes'
      ],
      ar: [
        'تشكيلة ميني كرواسون (زبدة، فستق، زعتر)',
        'شرائح خبز ساوردو طازجة مع زبدة العسل المخفوقة',
        'صواني ميني فطائر أجبان وسبانخ',
        'أباريق عصير برتقال طبيعي طازج'
      ]
    }
  },
  {
    id: 'pkg-savory',
    title: {
      en: 'Gourmet Savory Fatayer & Canape Tray',
      ar: 'صواني الموالح والفطائر الملكية'
    },
    description: {
      en: 'Delicate mini sourdough fatayer filled with halloumi, akkawi, spiced minced lamb, spinach sumac, and roasted eggplant mutabbal cups.',
      ar: 'تشكيلة صواني موالح فاخرة تضم فطائر الساوردو الهشة بالجبن والزعتر، لحم بالصنوبر، سبانخ بالسماق، وكؤوس المتبل والمحمصة.'
    },
    minGuests: 12,
    pricePerGuest: 14.00,
    recommendedFor: {
      en: 'Evening Receptions, Birthday Parties, Product Launches',
      ar: 'حفلات المساء، أعياد الميلاد، وإطلاق المنتجات'
    },
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    includes: {
      en: [
        '60+ Mini Savory Fatayer Pieces',
        'Spiced Lamb & Pine Nut Sourdough Bites',
        'Wild Thyme Halloumi Canapes',
        'Dip Platter with Organic Pita Chips'
      ],
      ar: [
        '60+ قطعة ميني فطائر وموالح متنوعة',
        'لقيمات ساوردو باللحم المتبل والصنوبر',
        'كانابيه حلوم بالزعتر البري',
        'طبق مقبلات مع رقائق الخبز العضوي'
      ]
    }
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    itemId: 'k1',
    userName: 'Aisha Al-Mansoori',
    rating: 5,
    comment: 'The Pistachio Kunafa Croissant is unbelievable! The crunch of kunafa mixed with warm French butter pastry is pure perfection.',
    date: '2026-07-28',
    verifiedOrder: true
  },
  {
    id: 'r2',
    itemId: 'k1',
    userName: 'Tariq Hassan',
    rating: 5,
    comment: 'مزيج الكنافة مع الكرواسون هائل جداً! الفستق طازج ونكهة ماء الزهر معتدلة ولذيذة جداً.',
    date: '2026-07-25',
    verifiedOrder: true
  },
  {
    id: 'r3',
    itemId: 'k2',
    userName: 'David Miller',
    rating: 5,
    comment: 'Best sourdough loaf in town. Great crust, easy to digest, perfect for morning toasts.',
    date: '2026-07-20',
    verifiedOrder: true
  },
  {
    id: 'r4',
    itemId: 'k3',
    userName: 'Fatima Al-Zahra',
    rating: 5,
    comment: 'طلبنا صندوق البقلاوة الملكية لضيافة عائلية، التغليف فاخر جداً والطعم يذوب في الفم!',
    date: '2026-07-29',
    verifiedOrder: true
  }
];
