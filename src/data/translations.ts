import { Language } from '../types';

export interface Translations {
  appName: string;
  appSubName: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  browseMenuBtn: string;
  scheduleCateringBtn: string;
  askAssistantBtn: string;
  
  // Navigation
  navHome: string;
  navMenu: string;
  navCatering: string;
  navReviews: string;
  navAbout: string;
  navCart: string;
  
  // About Section
  aboutTitle: string;
  aboutSubtitle: string;
  aboutStoryP1: string;
  aboutStoryP2: string;
  valueFermentationTitle: string;
  valueFermentationDesc: string;
  valueIngredientsTitle: string;
  valueIngredientsDesc: string;
  valueCraftTitle: string;
  valueCraftDesc: string;
  hoursTitle: string;
  hoursWeekdays: string;
  hoursWeekends: string;
  locationTitle: string;
  locationAddress: string;

  // Categories
  catAll: string;
  catViennoiserie: string;
  catSourdough: string;
  catCakes: string;
  catArabicSweets: string;
  catSavory: string;
  catBeverages: string;

  // Dietary Tags
  tagVegan: string;
  tagGlutenFree: string;
  tagNutFree: string;
  tagSugarFree: string;
  tagTraditionalArabic: string;
  tagArtisanFrench: string;

  // Menu Search & Filters
  searchPlaceholder: string;
  filterByDietary: string;
  sortBy: string;
  sortPopular: string;
  sortRating: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  addToCart: string;
  addedToCart: string;
  viewDetails: string;
  customNotes: string;
  ingredientsLabel: string;
  allergensLabel: string;
  caloriesLabel: string;
  
  // Ratings & Reviews
  ratingTitle: string;
  ratingSubtitle: string;
  leaveReview: string;
  yourRating: string;
  yourName: string;
  yourComment: string;
  submitReview: string;
  averageRating: string;
  totalReviews: string;
  noReviewsYet: string;
  
  // Catering & Bulk Orders
  cateringTitle: string;
  cateringSubtitle: string;
  stepEventDetails: string;
  stepPackages: string;
  stepCustomItems: string;
  stepContact: string;
  eventTypeLabel: string;
  guestCountLabel: string;
  eventDateLabel: string;
  eventTimeLabel: string;
  deliveryOption: string;
  pickupOption: string;
  venueAddressLabel: string;
  setupServiceLabel: string;
  setupServiceDesc: string;
  estimatedTotalLabel: string;
  submitCateringRequest: string;
  cateringSuccessTitle: string;
  cateringSuccessDesc: string;
  packageRecommendedFor: string;
  packageIncludes: string;
  selectPackage: string;
  selectedPackage: string;

  // Cart & Checkout
  cartTitle: string;
  cartEmpty: string;
  cartEmptyDesc: string;
  subtotal: string;
  taxLabel: string;
  deliveryFee: string;
  total: string;
  checkoutBtn: string;
  orderTypeLabel: string;
  immediatePickup: string;
  scheduledDelivery: string;
  specialInstructions: string;
  orderSuccessTitle: string;
  orderSuccessDesc: string;
  closeCart: string;

  // AI Assistant
  aiTitle: string;
  aiSubtitle: string;
  aiPlaceholder: string;
  aiSend: string;
  aiGreeting: string;
  aiChip1: string;
  aiChip2: string;
  aiChip3: string;
  aiThinking: string;

  // Common & Footer
  currencySymbol: string;
  perGuest: string;
  itemsCount: string;
  callUs: string;
  followUs: string;
  rightsReserved: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "Kenz Bakery",
    appSubName: "Artisan Bakery & Sweet House",
    tagline: "Where European Artisan Craft Meets Rich Middle Eastern Traditions",
    heroHeadline: "Freshly Baked Perfection, Every Single Morning",
    heroSubheadline: "Savor 24-hour slow-fermented sourdoughs, buttery croissants, and royal pistachio baklava crafted with love and organic stone-ground flour.",
    browseMenuBtn: "Explore Our Menu",
    scheduleCateringBtn: "Schedule Catering & Bulk",
    askAssistantBtn: "Ask AI Baker",

    navHome: "Home",
    navMenu: "Menu",
    navCatering: "Bulk & Catering",
    navReviews: "Reviews & Ratings",
    navAbout: "Our Story",
    navCart: "Cart",

    aboutTitle: "Our Craft & Story",
    aboutSubtitle: "The Essence of Kenz (Treasure) Bakery",
    aboutStoryP1: "At Kenz Bakery ('Kenz' meaning Treasure in Arabic), every loaf and pastry is born from a deep passion for authenticity. We blend time-honored French baking techniques with centuries-old Arabian sweet heritage.",
    aboutStoryP2: "Our master bakers rise before dawn, utilizing 100% natural levain sourdough starters, premium French Normandy butter, Iranian green pistachios, and organic saffron from local ethically sourced farms.",
    valueFermentationTitle: "24-Hour Slow Fermentation",
    valueFermentationDesc: "Gentle long fermentation for maximum flavor, crisp golden crusts, and soft airy crumb that is easy on digestion.",
    valueIngredientsTitle: "Pure & Organic Ingredients",
    valueIngredientsDesc: "Unbleached stone-ground wheat, pure honeycomb, fresh pistachios, cardamom, and zero artificial preservatives.",
    valueCraftTitle: "Handcrafted Fresh Daily",
    valueCraftDesc: "Baked continuously throughout the day so every item arrives warm, fragrant, and exceptionally fresh.",
    hoursTitle: "Opening Hours",
    hoursWeekdays: "Mon - Thu: 6:30 AM - 10:00 PM",
    hoursWeekends: "Fri - Sun: 7:00 AM - 11:30 PM",
    locationTitle: "Visit Our Bakery",
    locationAddress: "142 Culinary Boulevard, Artisan Quarter, City Center",

    catAll: "All Items",
    catViennoiserie: "Viennoiserie & Croissants",
    catSourdough: "Sourdough & Breads",
    catCakes: "Cakes & Tartlets",
    catArabicSweets: "Eastern Sweets & Baklava",
    catSavory: "Savory & Fatayer",
    catBeverages: "Specialty Drinks & Tea",

    tagVegan: "Vegan",
    tagGlutenFree: "Gluten-Free",
    tagNutFree: "Nut-Free",
    tagSugarFree: "Sugar-Free",
    tagTraditionalArabic: "Arabic Sweets",
    tagArtisanFrench: "Artisan French",

    searchPlaceholder: "Search pastries, sourdough, baklava, coffee...",
    filterByDietary: "Filter by Diet:",
    sortBy: "Sort by:",
    sortPopular: "Most Popular",
    sortRating: "Highest Rated",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    addToCart: "Add to Order",
    addedToCart: "Added ✓",
    viewDetails: "View Details & Rate",
    customNotes: "Special Requests / Notes:",
    ingredientsLabel: "Ingredients:",
    allergensLabel: "Allergens Info:",
    caloriesLabel: "Calories:",

    ratingTitle: "Community Ratings & Reviews",
    ratingSubtitle: "See what our guests say or share your own taste experience",
    leaveReview: "Leave a Review",
    yourRating: "Your Rating:",
    yourName: "Your Name:",
    yourComment: "Your Review / Thoughts:",
    submitReview: "Post Review",
    averageRating: "Average Rating",
    totalReviews: "Customer Reviews",
    noReviewsYet: "No reviews for this item yet. Be the first to share your experience!",

    cateringTitle: "Bulk Orders & Event Catering",
    cateringSubtitle: "Tailored sweet spreads, fatayer trays, and artisan bread towers for weddings, corporate meetings, and family celebrations.",
    stepEventDetails: "1. Event Details",
    stepPackages: "2. Select Package",
    stepCustomItems: "3. Add Extra Items",
    stepContact: "4. Contact & Booking",
    eventTypeLabel: "Event Type:",
    guestCountLabel: "Number of Guests:",
    eventDateLabel: "Event Date:",
    eventTimeLabel: "Preferred Delivery/Pickup Time:",
    deliveryOption: "Delivery to Venue",
    pickupOption: "Bakery Pickup",
    venueAddressLabel: "Venue Address:",
    setupServiceLabel: "Include On-site Display & Setup Service",
    setupServiceDesc: "Our catering team handles elegant rustic platter arrangement, floral decoration, and table warming.",
    estimatedTotalLabel: "Estimated Catering Cost:",
    submitCateringRequest: "Confirm Catering Request",
    cateringSuccessTitle: "Catering Request Submitted!",
    cateringSuccessDesc: "Thank you! Our head catering manager will review your choices and call you within 2 hours to finalize details.",
    packageRecommendedFor: "Ideal for:",
    packageIncludes: "Package Highlights:",
    selectPackage: "Select This Package",
    selectedPackage: "Package Selected ✓",

    cartTitle: "Your Bakery Cart",
    cartEmpty: "Your cart is currently empty",
    cartEmptyDesc: "Explore our freshly baked menu to add delicious items to your order.",
    subtotal: "Subtotal",
    taxLabel: "Estimated Tax (5%)",
    deliveryFee: "Delivery Fee",
    total: "Total",
    checkoutBtn: "Place Order Now",
    orderTypeLabel: "Order Fulfillment:",
    immediatePickup: "Pickup in 20 mins",
    scheduledDelivery: "Scheduled Delivery",
    specialInstructions: "Delivery / Pickup Note:",
    orderSuccessTitle: "Order Confirmed!",
    orderSuccessDesc: "Your order is being prepared by our baker team. You will receive an SMS status update shortly.",
    closeCart: "Close Cart",

    aiTitle: "Kenz AI Culinary Concierge",
    aiSubtitle: "Get instant menu pairings, allergy advice & catering estimates",
    aiPlaceholder: "Ask anything (e.g., 'What pairs best with Karak Tea?' or 'Plan catering for 20 guests')...",
    aiSend: "Send",
    aiGreeting: "Peace be upon you! Welcome to Kenz Bakery. I am your AI Culinary Assistant. How can I delight your palate today?",
    aiChip1: "Suggest catering for 20 guests",
    aiChip2: "Show Gluten-Free & Vegan options",
    aiChip3: "What are your signature sweets?",
    aiThinking: "Consulting Kenz Master Baker...",

    currencySymbol: "$",
    perGuest: "/ guest",
    itemsCount: "items",
    callUs: "Phone: +971 4 800 5369",
    followUs: "Follow @KenzBakery",
    rightsReserved: "© 2026 Kenz Bakery. All rights reserved. Handcrafted with passion."
  },
  ar: {
    appName: "مخبز كنز",
    appSubName: "مخبز وحلويات كنز الفاخرة",
    tagline: "حيث يلتقي إتقان المخابز الأوروبية مع أصالة الحلويات الشرقية الملكية",
    heroHeadline: "طازج، دافئ ومخبوز بحب في كل صباح",
    heroSubheadline: "استمتع بكرواسون الزبدة الفاخر، خبز الساوردو المخمر لمدة 24 ساعة، والبقلاوة الملكية بالفستق الحلبي والزعفران السوبر نيم.",
    browseMenuBtn: "استعرض قائمة الطعام",
    scheduleCateringBtn: "حجز الطلبات الكبيرة والضيافة",
    askAssistantBtn: "مساعد مخبز كنز الذكي",

    navHome: "الرئيسية",
    navMenu: "القائمة",
    navCatering: "الطلبات الكبيرة والضيافة",
    navReviews: "التقييمات والآراء",
    navAbout: "قصتنا",
    navCart: "سلة الطلبات",

    aboutTitle: "قصتنا وحرفتنا",
    aboutSubtitle: "سر الكنز في خبزنا وحلوياتنا",
    aboutStoryP1: "في مخبز كنز، نبدأ يومنا بالشغف والأصالة. نجمع بين تقنيات الخبز الفرنسية العريقة مع تراث الحلويات العربية الأصيلة الممتد عبر أجيال.",
    aboutStoryP2: "يبدأ خبازونا الماهرون العمل قبل طوع الفجر، معتمدين على الخميرة الطبيعية 100%، زبدة نورماندي الفرنسية، الفستق الإيراني الأخضر، والزعفران الطبيعي من مزارع موثوقة.",
    valueFermentationTitle: "تخمير بطيء لمدة 24 ساعة",
    valueFermentationDesc: "تخمير طبيعي طري وسهل الهضم لضمان قشرة مقرمشة وذهبية ولُب هشش وغني بالنكهة.",
    valueIngredientsTitle: "مكونات نقية وعضوية 100%",
    valueIngredientsDesc: "دقيق مطحون بالحجر، عسل نحل طبيعي، فستق طازج، هيل، وخالٍ تماماً من المواد الحافظة.",
    valueCraftTitle: "خبز طازج على مدار اليوم",
    valueCraftDesc: "نخبز على دفعات متواصلة لضمان وصول كل قطعة إليك دافئة وعبقة بالنكهة الطازجة.",
    hoursTitle: "أوقات العمل",
    hoursWeekdays: "الإثنين - الخميس: 6:30 صباحاً - 10:00 مساءً",
    hoursWeekends: "الجمعة - الأحد: 7:00 صباحاً - 11:30 مساءً",
    locationTitle: "تفضل بزيارتنا",
    locationAddress: "142 شارع الضيافة، حي الحرفيين، وسط المدينة",

    catAll: "جميع الأصناف",
    catViennoiserie: "المخبوزات والكرواسون",
    catSourdough: "خبز الساوردو والمخبوزات",
    catCakes: "الكيك والتارت الفاخر",
    catArabicSweets: "الحلويات الشرقية والبقلاوة",
    catSavory: "الفطائر والموالح",
    catBeverages: "المشروبات والقهوة المختصة",

    tagVegan: "نباتي",
    tagGlutenFree: "خالي من الغلوتين",
    tagNutFree: "خالي من المكسرات",
    tagSugarFree: "خالي من السكر",
    tagTraditionalArabic: "حلويات شرقية",
    tagArtisanFrench: "خبز فرنسي فاخر",

    searchPlaceholder: "ابحث عن كرواسون، ساوردو، بقلاوة، قهوة...",
    filterByDietary: "تصفية حسب النظام الغذائي:",
    sortBy: "ترتيب حسب:",
    sortPopular: "الأكثر شعبية",
    sortRating: "الأعلى تقييماً",
    sortPriceAsc: "السعر: من الأقل للأعلى",
    sortPriceDesc: "السعر: من الأعلى للأقل",
    addToCart: "إضافة للسلة",
    addedToCart: "تمت الإضافة ✓",
    viewDetails: "التفاصيل والتقييم",
    customNotes: "ملاحظات وتعديلات خاصة:",
    ingredientsLabel: "المكونات:",
    allergensLabel: "معلومات الحساسية:",
    caloriesLabel: "السعرات الحرارية:",

    ratingTitle: "تقييمات وآراء مجتمع كنز",
    ratingSubtitle: "اطلع على تجارب زبائننا أو شاركنا رأيك في أصنافنا",
    leaveReview: "إضافة تقييم جديد",
    yourRating: "تقييمك:",
    yourName: "اسمك الكريم:",
    yourComment: "رأيك وتجربتك:",
    submitReview: "نشر التقييم",
    averageRating: "متوسط التقييم",
    totalReviews: "آراء الزبائن",
    noReviewsYet: "لا توجد تقييمات لهذا الصنف بعد. كن أول من يشاركنا تجريبه!",

    cateringTitle: "حجز الطلبات الكبيرة والضيافة",
    cateringSubtitle: "صواني حلويات ملكية، أبراج كرواسون، وفطائر فاخرة للأعراس، اجتماعات الشركات، واللقاءات العائلية.",
    stepEventDetails: "1. تفاصيل المناسبة",
    stepPackages: "2. اختيار الباقة",
    stepCustomItems: "3. أصناف إضافية",
    stepContact: "4. التأكيد والتواصل",
    eventTypeLabel: "نوع المناسبة:",
    guestCountLabel: "عدد الضيوف المتوقع:",
    eventDateLabel: "تاريخ المناسبة:",
    eventTimeLabel: "وقت التوصيل أو الاستلام:",
    deliveryOption: "توصيل لموقع المناسبة",
    pickupOption: "استلام من المخبز",
    venueAddressLabel: "عنوان القاعة أو الموقع:",
    setupServiceLabel: "إضافة خدمة التنسيق والعرض بلمسة كنز",
    setupServiceDesc: "يتكفل فريقنا بتنسيق الطاولات، الأواني الخشبية الفاخرة، والورود الطبيعية لمظهر لا يُنسى.",
    estimatedTotalLabel: "التكلفة التقديرية للضيافة:",
    submitCateringRequest: "إرسال طلب الحجز",
    cateringSuccessTitle: "تم إرسال طلب الضيافة بنجاح!",
    cateringSuccessDesc: "شكراً لك! سيقوم مدير قسم الضيافة بمراجعة تفاصيل طلبك والتواصل معك خلال ساعتين لتأكيد كافة الترتيبات.",
    packageRecommendedFor: "مناسبة لـ:",
    packageIncludes: "محتويات الباقة:",
    selectPackage: "اختيار هذه الباقة",
    selectedPackage: "تم اختيار الباقة ✓",

    cartTitle: "سلة طلباتك",
    cartEmpty: "سلة الطلبات فارغة حالياً",
    cartEmptyDesc: "استمتع بتصفح قائمتنا المخبوزة طازجاً وأضف أصنافك المفضلة.",
    subtotal: "المجموع الفرعي",
    taxLabel: "الضريبة المضافة التقديرية (5%)",
    deliveryFee: "رسوم التوصيل",
    total: "الإجمالي النهائي",
    checkoutBtn: "تأكيد الطلب الآن",
    orderTypeLabel: "طريقة الاستلام:",
    immediatePickup: "استلام من الفرع خلال 20 دقيقة",
    scheduledDelivery: "توصيل مجدول للمنزل",
    specialInstructions: "ملاحظات التوصيل / الاستلام:",
    orderSuccessTitle: "تم تأكيد طلبك بنجاح!",
    orderSuccessDesc: "يقوم فريق الخبّازين بتحضير طلبك بحب. ستصلك رسالة نصية لمتابعة حالة الطلب قريباً.",
    closeCart: "إغلاق السلة",

    aiTitle: "مساعد مخبز كنز الذكي",
    aiSubtitle: "استشارات فورية لاختيار الأصناف، مسببات الحساسية، وحساب تكاليف الضيافة",
    aiPlaceholder: "اسأل عن أي شيء (مثال: 'ما الأصناف الخالية من الغلوتين؟' أو 'باقة لمناسبة 25 شخص')...",
    aiSend: "إرسال",
    aiGreeting: "السلام عليكم ورحمة الله وبركاته! مرحباً بك في مخبز كنز. أنا مساعدك الذكي، كيف يمكنني مساعدتك اليوم؟",
    aiChip1: "اقترح باقة ضيافة لـ 20 شخصاً",
    aiChip2: "أصناف خالية من الغلوتين ونباتية",
    aiChip3: "ما هي الحلويات المميزة لديكم؟",
    aiThinking: "جاري الاستشارة مع كبير خبّازي كنز...",

    currencySymbol: "$",
    perGuest: "/ شخص",
    itemsCount: "أصناف",
    callUs: "الهاتف: +971 4 800 5369",
    followUs: "تابعنا على @KenzBakery",
    rightsReserved: "© 2026 مخبز كنز. جميع الحقوق محفوظة. صُنع بشغف وحب."
  }
};
