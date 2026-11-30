import { Category, Product } from "./types";

export const INITIAL_CATEGORIES: Category[] = [
  {
    "id": "iphone",
    "name": "آبل آيفون جديد",
    "nameEnglish": "New iPhones",
    "description": "أجهزة آبل آيفون جديدة بالكرتونة بتغليف المصنع بضمان محلي معتمد سنتين وبأفضل سعر في مصر.",
    "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
    "badge": "جديد زيرو بالضمان",
    "itemCount": 29
  },
  {
    "id": "used-iphones",
    "name": "آيفون كسر زيرو ومستعمل",
    "nameEnglish": "Pre-Owned iPhones",
    "description": "أجهزة آيفون مستعملة كسر زيرو بحالة الوكالة Grade A+، مفحوصة بدقة مع بطاريات أصلية وضمان استبدال 30 يوم من دبي ستور.",
    "image": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
    "badge": "فحص فني معتمد",
    "itemCount": 29
  },
  {
    "id": "chargers",
    "name": "شواحن آبل ومعتمدة",
    "nameEnglish": "Original Chargers",
    "description": "رؤوس شواحن آبل الأصلية المعتمدة 20W و30W و35W و70W وشواحن معتمدة آمنة على البطارية.",
    "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
    "badge": "أصلي 100%",
    "itemCount": 7
  },
  {
    "id": "cables",
    "name": "كابلات ووصلات أصلية",
    "nameEnglish": "Cables & Connectors",
    "description": "كابلات آبل المجدولة USB-C ووصلات لايتنينج الأصلية المعتمدة ضد القطع وسرعة شحن فائقة.",
    "image": "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80",
    "badge": "معتمد من آبل",
    "itemCount": 5
  },
  {
    "id": "accessories",
    "name": "ماج سيف وإكسسوارات",
    "nameEnglish": "MagSafe & Accessories",
    "description": "شواحن ماج سيف، باور بانك آبل، محافظ جلدية ذكية Find My، وحوامل هواتف أصلية.",
    "image": "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=800&q=80",
    "badge": "MagSafe أصلي",
    "itemCount": 2
  },
  {
    "id": "earbuds",
    "name": "إيربودز وسماعات",
    "nameEnglish": "AirPods & Audio",
    "description": "سماعات آبل إيربودز 4، برو 2، وماكس الأصلية مع عزل ضوضاء فعال وسماعات EarPods السلكية.",
    "image": "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80",
    "badge": "صوت استوديو",
    "itemCount": 5
  },
  {
    "id": "samsung",
    "name": "سامسونج جالاكسي",
    "nameEnglish": "Samsung Galaxy",
    "description": "سلسلة جالاكسي S25 وS24 ألترا مع قلم S Pen وميزات ذكاء اصطناعي Galaxy AI.",
    "image": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
    "badge": "Galaxy AI",
    "itemCount": 3
  },
  {
    "id": "smartwatches",
    "name": "ساعات سمارت",
    "nameEnglish": "Smart Watches",
    "description": "ساعات آبل واتش ألترا وسلسلة جالاكسي ووتش لمتابعة صحتك وتمارينك اليومية.",
    "image": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
    "badge": "صحتك ولياقتك",
    "itemCount": 3
  },
  {
    "id": "cases",
    "name": "جرابات وكفرات",
    "nameEnglish": "Cases & Covers",
    "description": "جرابات آبل سيليكون الأصلية ماج سيف وجرابات سبيجن المضادة للصدمات لحماية هاتفك بأناقة.",
    "image": "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80",
    "badge": "أناقة وحماية",
    "itemCount": 3
  },
  {
    "id": "protection",
    "name": "اسكرينات وحماية",
    "nameEnglish": "Screen Protection",
    "description": "اسكرينات حماية زجاجية 9H مع قوالب تركيب سريعة وحماية عدسات الكاميرا زجاج ياقوتي.",
    "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    "badge": "حماية كاملة",
    "itemCount": 2
  },
  {
    "id": "smartphones",
    "name": "موبايلات تانية",
    "nameEnglish": "Other Smartphones",
    "description": "موبايلات فلاجشيب ومميزة من جوجل بيكسل وشاومي بأعلى أداء وأفضل كاميرات.",
    "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
    "badge": "فلاجشيب",
    "itemCount": 1
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    "id": "iphone-16-pro-max-new",
    "name": "آبل آيفون 16 برو ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 16 Pro Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3296",
    "price": 74500,
    "originalPrice": 78225,
    "discountPercentage": 5,
    "description": "الهاتف الأقوى والأكبر في تاريخ آبل. شاشة عملاقة 6.9 بوصة مع أنحف حواف في أي جهاز ذكي، معالج A18 Pro الخارق، ونظام كاميرات 48 ميجابكسل المتطور مع تقريب بصري 5x وزر التحكم بالكاميرا الجديد كلياً.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A18 Pro سداسي النواة (تقنية 3 نانومتر من الجيل الثاني)",
      "الشاشة": "6.9 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion وشاشة دائمة التشغيل",
      "الكاميرا الخلفية": "نظام ثلاثي احترافي 48MP رئيسية Fusion + 48MP زاوية واسعة + 12MP تليفوتو 5x تقريب بصري",
      "الكاميرا الأمامية": "12MP TrueDepth مع ضبط تلقائي وتصوير 4K Dolby Vision",
      "البطارية": "4685 مللي أمبير (حتى 33 ساعة تشغيل فيديو متواصل)",
      "الخامات": "هيكل تيتانيوم من الدرجة الخامسة مع واجهة درع سيراميك Ceramic Shield الأحدث",
      "الميزات": "زر التحكم بالكاميرا الجديد Camera Control، زر الإجراءات Action Button، ذكاء Apple Intelligence",
      "الشحن": "يدعم الشحن السريع 50% في 30 دقيقة، شحن لاسلكي MagSafe بقدرة 25 واط"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم صحراوي",
        "nameEnglish": "Desert Titanium",
        "hex": "#C5B39B"
      },
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9F988F"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#F0F1F2"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#36383B"
      }
    ],
    "storageOptions": [
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "256 جيجا": 74500,
      "512 جيجا": 82000,
      "1 تيرا": 89500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 74500,
        "originalPrice": 78225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 74500,
        "originalPrice": 78225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 74500,
        "originalPrice": 78225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 74500,
        "originalPrice": 78225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 82000,
        "originalPrice": 86100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 82000,
        "originalPrice": 86100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 82000,
        "originalPrice": 86100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 82000,
        "originalPrice": 86100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 89500,
        "originalPrice": 93975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 89500,
        "originalPrice": 93975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 89500,
        "originalPrice": 93975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 89500,
        "originalPrice": 93975,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 42,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-pro-max-used",
    "name": "آبل آيفون 16 برو ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 16 Pro Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3296",
    "price": 66000,
    "originalPrice": 71280,
    "discountPercentage": 7,
    "description": "جهاز آيفون 16 برو ماكس كسر زيرو استخدام أسابيع قليلة، بحالة المصنع تماماً 100% بدون أي خدش، بطارية 98-100% مع كامل ملحقات الكرتونة الأصلية وضمان تجربة معتمد من دبي ستور.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 99%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A18 Pro سداسي النواة (تقنية 3 نانومتر من الجيل الثاني)",
      "الشاشة": "6.9 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion وشاشة دائمة التشغيل",
      "الكاميرا الخلفية": "نظام ثلاثي احترافي 48MP رئيسية Fusion + 48MP زاوية واسعة + 12MP تليفوتو 5x تقريب بصري",
      "الكاميرا الأمامية": "12MP TrueDepth مع ضبط تلقائي وتصوير 4K Dolby Vision",
      "البطارية": "4685 مللي أمبير (حتى 33 ساعة تشغيل فيديو متواصل)",
      "الخامات": "هيكل تيتانيوم من الدرجة الخامسة مع واجهة درع سيراميك Ceramic Shield الأحدث",
      "الميزات": "زر التحكم بالكاميرا الجديد Camera Control، زر الإجراءات Action Button، ذكاء Apple Intelligence",
      "الشحن": "يدعم الشحن السريع 50% في 30 دقيقة، شحن لاسلكي MagSafe بقدرة 25 واط"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم صحراوي",
        "nameEnglish": "Desert Titanium",
        "hex": "#C5B39B"
      },
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9F988F"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#F0F1F2"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#36383B"
      }
    ],
    "storageOptions": [
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "256 جيجا": 66000,
      "512 جيجا": 73000,
      "1 تيرا": 79500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 66000,
        "originalPrice": 71280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 66000,
        "originalPrice": 71280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 66000,
        "originalPrice": 71280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-256-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 66000,
        "originalPrice": 71280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 73000,
        "originalPrice": 78840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 73000,
        "originalPrice": 78840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 73000,
        "originalPrice": 78840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-512-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 73000,
        "originalPrice": 78840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 79500,
        "originalPrice": 85860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 79500,
        "originalPrice": 85860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 79500,
        "originalPrice": 85860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-MAX-1-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 79500,
        "originalPrice": 85860,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 99,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-pro-new",
    "name": "آبل آيفون 16 برو (جديد بالكرتونة)",
    "nameEnglish": "iPhone 16 Pro (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3293",
    "price": 63500,
    "originalPrice": 66675,
    "discountPercentage": 5,
    "description": "الحجم المثالي مع قوة البرو الكاملة. شاشة 6.3 بوصة مع كاميرا 5x تليفوتو ومعالج A18 Pro التيتانيوم.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A18 Pro سداسي النواة",
      "الشاشة": "6.3 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion",
      "الكاميرا الخلفية": "48MP رئيسية + 48MP زاوية واسعة + 12MP تليفوتو 5x بصري",
      "البطارية": "3582 مللي أمبير تدوم حتى 27 ساعة فيديو",
      "الخامات": "تيتانيوم الدرجة 5 ودرع سيراميك جيل ثاني",
      "الميزات": "Camera Control، زر الإجراءات، Apple Intelligence، USB 3 بسرعة 10Gbps"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم صحراوي",
        "nameEnglish": "Desert Titanium",
        "hex": "#C5B39B"
      },
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9F988F"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#F0F1F2"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#36383B"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 63500,
      "256 جيجا": 68500,
      "512 جيجا": 75500,
      "1 تيرا": 82500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-PRO-128-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-128-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-128-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-128-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 68500,
        "originalPrice": 71925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 68500,
        "originalPrice": 71925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 68500,
        "originalPrice": 71925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 68500,
        "originalPrice": 71925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 75500,
        "originalPrice": 79275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 75500,
        "originalPrice": 79275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 75500,
        "originalPrice": 79275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 75500,
        "originalPrice": 79275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-DE-NEW",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 82500,
        "originalPrice": 86625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 82500,
        "originalPrice": 86625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 82500,
        "originalPrice": 86625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 82500,
        "originalPrice": 86625,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 42,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-pro-used",
    "name": "آبل آيفون 16 برو (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 16 Pro (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3293",
    "price": 55000,
    "originalPrice": 59400,
    "discountPercentage": 7,
    "description": "آيفون 16 برو بحالة استثنائية كسر زيرو، خالي من أي أثر استخدام، فحص كامل وشامل بضمان دبي ستور.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 99%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A18 Pro سداسي النواة",
      "الشاشة": "6.3 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion",
      "الكاميرا الخلفية": "48MP رئيسية + 48MP زاوية واسعة + 12MP تليفوتو 5x بصري",
      "البطارية": "3582 مللي أمبير تدوم حتى 27 ساعة فيديو",
      "الخامات": "تيتانيوم الدرجة 5 ودرع سيراميك جيل ثاني",
      "الميزات": "Camera Control، زر الإجراءات، Apple Intelligence، USB 3 بسرعة 10Gbps"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم صحراوي",
        "nameEnglish": "Desert Titanium",
        "hex": "#C5B39B"
      },
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9F988F"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#F0F1F2"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#36383B"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 55000,
      "256 جيجا": 59500,
      "512 جيجا": 65500,
      "1 تيرا": 71500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-PRO-128-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 55000,
        "originalPrice": 59400,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-128-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 55000,
        "originalPrice": 59400,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-128-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 55000,
        "originalPrice": 59400,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-128-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 55000,
        "originalPrice": 59400,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 59500,
        "originalPrice": 64260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 59500,
        "originalPrice": 64260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 59500,
        "originalPrice": 64260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-256-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 59500,
        "originalPrice": 64260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 65500,
        "originalPrice": 70740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 65500,
        "originalPrice": 70740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 65500,
        "originalPrice": 70740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-512-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 65500,
        "originalPrice": 70740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-DE-USED",
        "color": {
          "name": "تيتانيوم صحراوي",
          "nameEnglish": "Desert Titanium",
          "hex": "#C5B39B"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 71500,
        "originalPrice": 77220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9F988F"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 71500,
        "originalPrice": 77220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#F0F1F2"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 71500,
        "originalPrice": 77220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PRO-1-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#36383B"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 71500,
        "originalPrice": 77220,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 99,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-plus-new",
    "name": "آبل آيفون 16 بلس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 16 Plus (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3290",
    "price": 52500,
    "originalPrice": 55125,
    "discountPercentage": 5,
    "description": "شاشة كبيرة 6.7 بوصة وبطارية عملاقة هي الأطول عمراً في فئتها مع معالج A18 وألوان زاهية مذهلة.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A18 سداسي النواة",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED مع جزيرة تفاعلية Dynamic Island",
      "الكاميرا الخلفية": "نظام ثنائي 48MP Fusion مع 2x تقريب بصري + 12MP واسعة جداً مع تصوير ماكرو",
      "البطارية": "4674 مللي أمبير (بطارية عملاقة تدوم يومين من الاستخدام العادي)",
      "الميزات": "Camera Control، زر الإجراءات، Apple Intelligence، ألوان ملونة جديدة مشبعة"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق بحري",
        "nameEnglish": "Ultramarine",
        "hex": "#5E73A3"
      },
      {
        "name": "أخضر تركواز",
        "nameEnglish": "Teal",
        "hex": "#98CCD3"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#E7A2B0"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F2F3F5"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#3C3F40"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 52500,
      "256 جيجا": 57500,
      "512 جيجا": 63500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-PLUS-128-UL-NEW",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-TE-NEW",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-UL-NEW",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-TE-NEW",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-UL-NEW",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-TE-NEW",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 42,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-plus-used",
    "name": "آبل آيفون 16 بلس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 16 Plus (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3290",
    "price": 45000,
    "originalPrice": 48600,
    "discountPercentage": 7,
    "description": "آيفون 16 بلس مستعمل حالة ممتازة كالجديد، بطارية قوية جداً 97-100%، بالكرتونة والملحقات.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 99%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A18 سداسي النواة",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED مع جزيرة تفاعلية Dynamic Island",
      "الكاميرا الخلفية": "نظام ثنائي 48MP Fusion مع 2x تقريب بصري + 12MP واسعة جداً مع تصوير ماكرو",
      "البطارية": "4674 مللي أمبير (بطارية عملاقة تدوم يومين من الاستخدام العادي)",
      "الميزات": "Camera Control، زر الإجراءات، Apple Intelligence، ألوان ملونة جديدة مشبعة"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق بحري",
        "nameEnglish": "Ultramarine",
        "hex": "#5E73A3"
      },
      {
        "name": "أخضر تركواز",
        "nameEnglish": "Teal",
        "hex": "#98CCD3"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#E7A2B0"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F2F3F5"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#3C3F40"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 45000,
      "256 جيجا": 49500,
      "512 جيجا": 54500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-PLUS-128-UL-USED",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-TE-USED",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-UL-USED",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 49500,
        "originalPrice": 53460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-TE-USED",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 49500,
        "originalPrice": 53460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 49500,
        "originalPrice": 53460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 49500,
        "originalPrice": 53460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 49500,
        "originalPrice": 53460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-UL-USED",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 54500,
        "originalPrice": 58860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-TE-USED",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 54500,
        "originalPrice": 58860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 54500,
        "originalPrice": 58860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 54500,
        "originalPrice": 58860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-PLUS-512-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 54500,
        "originalPrice": 58860,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 99,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-new",
    "name": "آبل آيفون 16 (جديد بالكرتونة)",
    "nameEnglish": "iPhone 16 (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3287",
    "price": 46500,
    "originalPrice": 48825,
    "discountPercentage": 5,
    "description": "الجيل الجديد كلياً من آيفون. معالج A18 المتطور، زر التحكم بالكاميرا وزر الإجراءات، وتصميم ألوان خلاب.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A18 سداسي النواة بتكنولوجيا 3nm",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED بدقة 2556×1179 مع Dynamic Island",
      "الكاميرا الخلفية": "48MP Fusion تدعم تقريب 2x بدون فقدان الجودة + 12MP Ultra Wide ماكرو",
      "البطارية": "3561 مللي أمبير تدوم حتى 22 ساعة فيديو",
      "الميزات": "Camera Control اللمسي، زر الإجراءات السريع، ألوان منفوخة بالزجاج الخلفي"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق بحري",
        "nameEnglish": "Ultramarine",
        "hex": "#5E73A3"
      },
      {
        "name": "أخضر تركواز",
        "nameEnglish": "Teal",
        "hex": "#98CCD3"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#E7A2B0"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F2F3F5"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#3C3F40"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 46500,
      "256 جيجا": 51500,
      "512 جيجا": 57500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-128-UL-NEW",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 46500,
        "originalPrice": 48825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-TE-NEW",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 46500,
        "originalPrice": 48825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 46500,
        "originalPrice": 48825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 46500,
        "originalPrice": 48825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 46500,
        "originalPrice": 48825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-UL-NEW",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-TE-NEW",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-UL-NEW",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-TE-NEW",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 42,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-16-used",
    "name": "آبل آيفون 16 (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 16 (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 16",
    "officialModelCode": "A3287",
    "price": 39500,
    "originalPrice": 42660,
    "discountPercentage": 7,
    "description": "آيفون 16 كسر زيرو خالي من الخدوش، مفحوص فحصاً دقيقاً 100% بضمان دبي ستور المعتمد.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 99%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A18 سداسي النواة بتكنولوجيا 3nm",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED بدقة 2556×1179 مع Dynamic Island",
      "الكاميرا الخلفية": "48MP Fusion تدعم تقريب 2x بدون فقدان الجودة + 12MP Ultra Wide ماكرو",
      "البطارية": "3561 مللي أمبير تدوم حتى 22 ساعة فيديو",
      "الميزات": "Camera Control اللمسي، زر الإجراءات السريع، ألوان منفوخة بالزجاج الخلفي"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق بحري",
        "nameEnglish": "Ultramarine",
        "hex": "#5E73A3"
      },
      {
        "name": "أخضر تركواز",
        "nameEnglish": "Teal",
        "hex": "#98CCD3"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#E7A2B0"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F2F3F5"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#3C3F40"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 39500,
      "256 جيجا": 44000,
      "512 جيجا": 49000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-16-128-UL-USED",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-TE-USED",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-UL-USED",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 44000,
        "originalPrice": 47520,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-TE-USED",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 44000,
        "originalPrice": 47520,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 44000,
        "originalPrice": 47520,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 44000,
        "originalPrice": 47520,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 44000,
        "originalPrice": 47520,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-UL-USED",
        "color": {
          "name": "أزرق بحري",
          "nameEnglish": "Ultramarine",
          "hex": "#5E73A3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 49000,
        "originalPrice": 52920,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-TE-USED",
        "color": {
          "name": "أخضر تركواز",
          "nameEnglish": "Teal",
          "hex": "#98CCD3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 49000,
        "originalPrice": 52920,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#E7A2B0"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 49000,
        "originalPrice": 52920,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F2F3F5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 49000,
        "originalPrice": 52920,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-16-512-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#3C3F40"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 49000,
        "originalPrice": 52920,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 99,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 16",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-pro-max-new",
    "name": "آبل آيفون 15 برو ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 15 Pro Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3106",
    "price": 58500,
    "originalPrice": 61425,
    "discountPercentage": 5,
    "description": "أول آيفون بهيكل التيتانيوم الخفيف ومنفذ USB-C ومعالج A17 Pro الجبار وكاميرا تقريب 5x بصري.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A17 Pro (3 نانومتر) الأول من نوعه لألعاب الكونسول",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion وشاشة دائمة",
      "الكاميرا الخلفية": "48MP رئيسية + 12MP زاوية واسعة + 12MP تليفوتو بتصميم المنشور الرباعي 5x زووم",
      "منفذ الشحن": "USB-C متوافق مع سرعة USB 3 فائقة السرعة 10Gbps",
      "الخامات": "شاسيه تيتانيوم مصقول فائق الخفة والصلابة مع حواف دائرية مريحة",
      "البطارية": "4422 مللي أمبير تدوم حتى 29 ساعة تشغيل فيديو"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9C958C"
      },
      {
        "name": "تيتانيوم أزرق",
        "nameEnglish": "Blue Titanium",
        "hex": "#2F3843"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#E3E4E5"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#3B3B3D"
      }
    ],
    "storageOptions": [
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "256 جيجا": 58500,
      "512 جيجا": 65000,
      "1 تيرا": 72000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 58500,
        "originalPrice": 61425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 58500,
        "originalPrice": 61425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 58500,
        "originalPrice": 61425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 58500,
        "originalPrice": 61425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 65000,
        "originalPrice": 68250,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 65000,
        "originalPrice": 68250,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 65000,
        "originalPrice": 68250,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 65000,
        "originalPrice": 68250,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 72000,
        "originalPrice": 75600,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 72000,
        "originalPrice": 75600,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 72000,
        "originalPrice": 75600,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 72000,
        "originalPrice": 75600,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-pro-max-used",
    "name": "آبل آيفون 15 برو ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 15 Pro Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3106",
    "price": 48000,
    "originalPrice": 51840,
    "discountPercentage": 7,
    "description": "آيفون 15 برو ماكس مستعمل حالة كسر زيرو Grade A+، بطارية ممتازة 89-94%، أصلي بالكامل بدون أي صيانة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 93%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A17 Pro (3 نانومتر) الأول من نوعه لألعاب الكونسول",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion وشاشة دائمة",
      "الكاميرا الخلفية": "48MP رئيسية + 12MP زاوية واسعة + 12MP تليفوتو بتصميم المنشور الرباعي 5x زووم",
      "منفذ الشحن": "USB-C متوافق مع سرعة USB 3 فائقة السرعة 10Gbps",
      "الخامات": "شاسيه تيتانيوم مصقول فائق الخفة والصلابة مع حواف دائرية مريحة",
      "البطارية": "4422 مللي أمبير تدوم حتى 29 ساعة تشغيل فيديو"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9C958C"
      },
      {
        "name": "تيتانيوم أزرق",
        "nameEnglish": "Blue Titanium",
        "hex": "#2F3843"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#E3E4E5"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#3B3B3D"
      }
    ],
    "storageOptions": [
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "256 جيجا": 48000,
      "512 جيجا": 53500,
      "1 تيرا": 59000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 48000,
        "originalPrice": 51840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 48000,
        "originalPrice": 51840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 48000,
        "originalPrice": 51840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-256-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 48000,
        "originalPrice": 51840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 53500,
        "originalPrice": 57780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 53500,
        "originalPrice": 57780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 53500,
        "originalPrice": 57780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-512-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 53500,
        "originalPrice": 57780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 59000,
        "originalPrice": 63720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 59000,
        "originalPrice": 63720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 59000,
        "originalPrice": 63720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-MAX-1-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 59000,
        "originalPrice": 63720,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 93,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-pro-new",
    "name": "آبل آيفون 15 برو (جديد بالكرتونة)",
    "nameEnglish": "iPhone 15 Pro (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3102",
    "price": 51500,
    "originalPrice": 54075,
    "discountPercentage": 5,
    "description": "أداء البرو الخارق في حجم مريح 6.1 بوصة مع التيتانيوم ومنفذ USB-C وزر الإجراءات.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A17 Pro (3 نانومتر)",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion",
      "الكاميرا الخلفية": "48MP رئيسية + 12MP زاوية واسعة + 12MP تليفوتو 3x زووم",
      "منفذ الشحن": "USB-C USB 3",
      "الخامات": "شاسيه تيتانيوم من الدرجة الخامسة وزر الإجراءات Action Button",
      "البطارية": "3274 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9C958C"
      },
      {
        "name": "تيتانيوم أزرق",
        "nameEnglish": "Blue Titanium",
        "hex": "#2F3843"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#E3E4E5"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#3B3B3D"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 51500,
      "256 جيجا": 56000,
      "512 جيجا": 62000,
      "1 تيرا": 68000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-PRO-128-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-128-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-128-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-128-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 56000,
        "originalPrice": 58800,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 56000,
        "originalPrice": 58800,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 56000,
        "originalPrice": 58800,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 56000,
        "originalPrice": 58800,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 62000,
        "originalPrice": 65100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 62000,
        "originalPrice": 65100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 62000,
        "originalPrice": 65100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 62000,
        "originalPrice": 65100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-NA-NEW",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 68000,
        "originalPrice": 71400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-BL-NEW",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 68000,
        "originalPrice": 71400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-WH-NEW",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 68000,
        "originalPrice": 71400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-BL-NEW",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 68000,
        "originalPrice": 71400,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-pro-used",
    "name": "آبل آيفون 15 برو (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 15 Pro (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3102",
    "price": 42000,
    "originalPrice": 45360,
    "discountPercentage": 7,
    "description": "آيفون 15 برو مستعمل بحالة الوكالة، لم يدخل صيانة ولم يفتح نهائياً، أداء بطارية ممتاز.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 93%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A17 Pro (3 نانومتر)",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion",
      "الكاميرا الخلفية": "48MP رئيسية + 12MP زاوية واسعة + 12MP تليفوتو 3x زووم",
      "منفذ الشحن": "USB-C USB 3",
      "الخامات": "شاسيه تيتانيوم من الدرجة الخامسة وزر الإجراءات Action Button",
      "البطارية": "3274 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم طبيعي",
        "nameEnglish": "Natural Titanium",
        "hex": "#9C958C"
      },
      {
        "name": "تيتانيوم أزرق",
        "nameEnglish": "Blue Titanium",
        "hex": "#2F3843"
      },
      {
        "name": "تيتانيوم أبيض",
        "nameEnglish": "White Titanium",
        "hex": "#E3E4E5"
      },
      {
        "name": "تيتانيوم أسود",
        "nameEnglish": "Black Titanium",
        "hex": "#3B3B3D"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 42000,
      "256 جيجا": 46000,
      "512 جيجا": 51000,
      "1 تيرا": 56000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-PRO-128-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-128-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-128-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-128-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 46000,
        "originalPrice": 49680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 46000,
        "originalPrice": 49680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 46000,
        "originalPrice": 49680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-256-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 46000,
        "originalPrice": 49680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-512-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-NA-USED",
        "color": {
          "name": "تيتانيوم طبيعي",
          "nameEnglish": "Natural Titanium",
          "hex": "#9C958C"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 56000,
        "originalPrice": 60480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-BL-USED",
        "color": {
          "name": "تيتانيوم أزرق",
          "nameEnglish": "Blue Titanium",
          "hex": "#2F3843"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 56000,
        "originalPrice": 60480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-WH-USED",
        "color": {
          "name": "تيتانيوم أبيض",
          "nameEnglish": "White Titanium",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 56000,
        "originalPrice": 60480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PRO-1-BL-USED",
        "color": {
          "name": "تيتانيوم أسود",
          "nameEnglish": "Black Titanium",
          "hex": "#3B3B3D"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 56000,
        "originalPrice": 60480,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 93,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-plus-new",
    "name": "آبل آيفون 15 بلس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 15 Plus (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3094",
    "price": 42500,
    "originalPrice": 44625,
    "discountPercentage": 5,
    "description": "شاشة كبيرة ومنفذ Type-C وكاميرا 48MP وجزيرة تفاعلية، مع أطول بطارية ممكنة في هواتف آيفون 15.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A16 Bionic سداسي النواة",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED مع Dynamic Island",
      "الكاميرا": "48MP رئيسية مع 2x Optical Telephoto + 12MP واسعة",
      "الشحن": "منفذ عالمي USB-C",
      "البطارية": "4383 مللي أمبير (بطارية أسطورية تدوم طويلاً)"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#F4D7DB"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F5E8C8"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#D2E4D6"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#D4E0E6"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#35393B"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 42500,
      "256 جيجا": 47000,
      "512 جيجا": 52500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-PLUS-128-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 42500,
        "originalPrice": 44625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 42500,
        "originalPrice": 44625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 42500,
        "originalPrice": 44625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 42500,
        "originalPrice": 44625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 42500,
        "originalPrice": 44625,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-plus-used",
    "name": "آبل آيفون 15 بلس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 15 Plus (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3094",
    "price": 34500,
    "originalPrice": 37260,
    "discountPercentage": 7,
    "description": "آيفون 15 بلس مستعمل بحالة ممتازة كسر زيرو، بطارية 90%+، بضمان تجربة واستبدال من المتجر.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 93%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A16 Bionic سداسي النواة",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED مع Dynamic Island",
      "الكاميرا": "48MP رئيسية مع 2x Optical Telephoto + 12MP واسعة",
      "الشحن": "منفذ عالمي USB-C",
      "البطارية": "4383 مللي أمبير (بطارية أسطورية تدوم طويلاً)"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#F4D7DB"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F5E8C8"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#D2E4D6"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#D4E0E6"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#35393B"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 34500,
      "256 جيجا": 38000,
      "512 جيجا": 42500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-PLUS-128-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 38000,
        "originalPrice": 41040,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 38000,
        "originalPrice": 41040,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 38000,
        "originalPrice": 41040,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 38000,
        "originalPrice": 41040,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 38000,
        "originalPrice": 41040,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 42500,
        "originalPrice": 45900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 42500,
        "originalPrice": 45900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 42500,
        "originalPrice": 45900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 42500,
        "originalPrice": 45900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-PLUS-512-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 42500,
        "originalPrice": 45900,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 93,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-new",
    "name": "آبل آيفون 15 (جديد بالكرتونة)",
    "nameEnglish": "iPhone 15 (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3090",
    "price": 38500,
    "originalPrice": 40425,
    "discountPercentage": 5,
    "description": "قفزة نوعية في هواتف آيفون الأساسية. كاميرا 48MP، جزيرة تفاعلية Dynamic Island، ومنفذ Type-C الأحدث.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A16 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR مع Dynamic Island بسطوع يصل إلى 2000 شمعة",
      "الكاميرا": "48MP رئيسية فائقة الوضوح + 12MP Ultra Wide",
      "الشحن": "منفذ USB-C العالمي",
      "الخامات": "ظهر زجاجي مدمج بالألوان بتصميم مات غير لامع مريح في اليد"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#F4D7DB"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F5E8C8"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#D2E4D6"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#D4E0E6"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#35393B"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 38500,
      "256 جيجا": 43000,
      "512 جيجا": 48500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-128-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 38500,
        "originalPrice": 40425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 38500,
        "originalPrice": 40425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 38500,
        "originalPrice": 40425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 38500,
        "originalPrice": 40425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 38500,
        "originalPrice": 40425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 48500,
        "originalPrice": 50925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 48500,
        "originalPrice": 50925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 48500,
        "originalPrice": 50925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 48500,
        "originalPrice": 50925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 48500,
        "originalPrice": 50925,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-15-used",
    "name": "آبل آيفون 15 (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 15 (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 15",
    "officialModelCode": "A3090",
    "price": 31000,
    "originalPrice": 33480,
    "discountPercentage": 7,
    "description": "آيفون 15 مستعمل نظيف جداً، لم يفتح ولم يسبق له أي صيانة، كامل الوظائف والملحقات.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 93%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A16 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR مع Dynamic Island بسطوع يصل إلى 2000 شمعة",
      "الكاميرا": "48MP رئيسية فائقة الوضوح + 12MP Ultra Wide",
      "الشحن": "منفذ USB-C العالمي",
      "الخامات": "ظهر زجاجي مدمج بالألوان بتصميم مات غير لامع مريح في اليد"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#F4D7DB"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F5E8C8"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#D2E4D6"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#D4E0E6"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#35393B"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 31000,
      "256 جيجا": 34500,
      "512 جيجا": 38500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-15-128-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 34500,
        "originalPrice": 37260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#F4D7DB"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F5E8C8"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#D2E4D6"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#D4E0E6"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-15-512-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#35393B"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A+ (كسر زيرو)",
      "batteryHealth": 93,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 15",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-pro-max-new",
    "name": "آبل آيفون 14 برو ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 14 Pro Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2894",
    "price": 48000,
    "originalPrice": 50400,
    "discountPercentage": 5,
    "description": "أول هاتف أطلق الجزيرة التفاعلية Dynamic Island مع كاميرا 48 ميجابكسل وشاشة ProMotion 120Hz الفائقة.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A16 Bionic",
      "الشاشة": "6.7 بوصة ProMotion 120Hz مع الجزيرة التفاعلية وشاشة Always-On",
      "الكاميرا": "48MP رئيسية بفتحة f/1.78 + 12MP واسعة + 12MP تليفوتو 3x",
      "البطارية": "4323 مللي أمبير",
      "الخامات": "ستانلس ستيل ودرع سيراميك"
    },
    "images": [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "بنفسجي غامق",
        "nameEnglish": "Deep Purple",
        "hex": "#4E4453"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F4E8CE"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#F1F2ED"
      },
      {
        "name": "أسود فلكي",
        "nameEnglish": "Space Black",
        "hex": "#1D1D1F"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 48000,
      "256 جيجا": 52500,
      "512 جيجا": 58000,
      "1 تيرا": 63500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 48000,
        "originalPrice": 50400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 48000,
        "originalPrice": 50400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 48000,
        "originalPrice": 50400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 48000,
        "originalPrice": 50400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 58000,
        "originalPrice": 60900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 58000,
        "originalPrice": 60900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 58000,
        "originalPrice": 60900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 58000,
        "originalPrice": 60900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 63500,
        "originalPrice": 66675,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-pro-max-used",
    "name": "آبل آيفون 14 برو ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 14 Pro Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2894",
    "price": 38500,
    "originalPrice": 41580,
    "discountPercentage": 7,
    "description": "آيفون 14 برو ماكس مستعمل كسر زيرو، اللون البنفسجي والأسود الفلكي الأكثر طلباً، بطارية 87-92% أصلية.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 89%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A16 Bionic",
      "الشاشة": "6.7 بوصة ProMotion 120Hz مع الجزيرة التفاعلية وشاشة Always-On",
      "الكاميرا": "48MP رئيسية بفتحة f/1.78 + 12MP واسعة + 12MP تليفوتو 3x",
      "البطارية": "4323 مللي أمبير",
      "الخامات": "ستانلس ستيل ودرع سيراميك"
    },
    "images": [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "بنفسجي غامق",
        "nameEnglish": "Deep Purple",
        "hex": "#4E4453"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F4E8CE"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#F1F2ED"
      },
      {
        "name": "أسود فلكي",
        "nameEnglish": "Space Black",
        "hex": "#1D1D1F"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 38500,
      "256 جيجا": 42000,
      "512 جيجا": 46500,
      "1 تيرا": 51000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-128-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 38500,
        "originalPrice": 41580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-256-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 42000,
        "originalPrice": 45360,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 46500,
        "originalPrice": 50220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 46500,
        "originalPrice": 50220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 46500,
        "originalPrice": 50220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-512-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 46500,
        "originalPrice": 50220,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-MAX-1-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 51000,
        "originalPrice": 55080,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 89,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-pro-new",
    "name": "آبل آيفون 14 برو (جديد بالكرتونة)",
    "nameEnglish": "iPhone 14 Pro (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2890",
    "price": 43500,
    "originalPrice": 45675,
    "discountPercentage": 5,
    "description": "حجم مثالي يجمع بين Dynamic Island وكاميرا 48 ميجابكسل ومعالج A16 Bionic القوي.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A16 Bionic",
      "الشاشة": "6.1 بوصة ProMotion 120Hz مع Dynamic Island",
      "الكاميرا": "48MP رئيسية + 12MP واسعة + 12MP تليفوتو 3x",
      "البطارية": "3200 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "بنفسجي غامق",
        "nameEnglish": "Deep Purple",
        "hex": "#4E4453"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F4E8CE"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#F1F2ED"
      },
      {
        "name": "أسود فلكي",
        "nameEnglish": "Space Black",
        "hex": "#1D1D1F"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 43500,
      "256 جيجا": 47500,
      "512 جيجا": 52500,
      "1 تيرا": 57500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-PRO-128-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 43500,
        "originalPrice": 45675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-128-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 43500,
        "originalPrice": 45675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-128-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 43500,
        "originalPrice": 45675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-128-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 43500,
        "originalPrice": 45675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 52500,
        "originalPrice": 55125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-DE-NEW",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-SP-NEW",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 57500,
        "originalPrice": 60375,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-pro-used",
    "name": "آبل آيفون 14 برو (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 14 Pro (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2890",
    "price": 33500,
    "originalPrice": 36180,
    "discountPercentage": 7,
    "description": "آيفون 14 برو مستعمل حالة ممتازة، شاشة أصلية مع TrueTone، لم يفتح وجميع القطع وكالة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 89%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A16 Bionic",
      "الشاشة": "6.1 بوصة ProMotion 120Hz مع Dynamic Island",
      "الكاميرا": "48MP رئيسية + 12MP واسعة + 12MP تليفوتو 3x",
      "البطارية": "3200 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "بنفسجي غامق",
        "nameEnglish": "Deep Purple",
        "hex": "#4E4453"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F4E8CE"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#F1F2ED"
      },
      {
        "name": "أسود فلكي",
        "nameEnglish": "Space Black",
        "hex": "#1D1D1F"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 33500,
      "256 جيجا": 37000,
      "512 جيجا": 41000,
      "1 تيرا": 45000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-PRO-128-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-128-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-128-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-128-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 37000,
        "originalPrice": 39960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 37000,
        "originalPrice": 39960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 37000,
        "originalPrice": 39960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-256-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 37000,
        "originalPrice": 39960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 41000,
        "originalPrice": 44280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 41000,
        "originalPrice": 44280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 41000,
        "originalPrice": 44280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-512-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 41000,
        "originalPrice": 44280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-DE-USED",
        "color": {
          "name": "بنفسجي غامق",
          "nameEnglish": "Deep Purple",
          "hex": "#4E4453"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F4E8CE"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#F1F2ED"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PRO-1-SP-USED",
        "color": {
          "name": "أسود فلكي",
          "nameEnglish": "Space Black",
          "hex": "#1D1D1F"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 45000,
        "originalPrice": 48600,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 89,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-plus-new",
    "name": "آبل آيفون 14 بلس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 14 Plus (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2886",
    "price": 35500,
    "originalPrice": 37275,
    "discountPercentage": 5,
    "description": "شاشة 6.7 بوصة رائعة وبطارية أسطورية بسعر مناسب لمحبي الشاشات الكبيرة ومشاهدة المحتوى.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A15 Bionic (خماسي الأنوية للرسوميات)",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED",
      "الكاميرا": "نظام مزدوج 12MP مع تقنية Photonic Engine",
      "البطارية": "4323 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق فاتح",
        "nameEnglish": "Blue",
        "hex": "#A0B4C8"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F9E583"
      },
      {
        "name": "أرجواني",
        "nameEnglish": "Purple",
        "hex": "#E5DDEA"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 35500,
      "256 جيجا": 39500,
      "512 جيجا": 44000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-PLUS-128-BL-NEW",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-PU-NEW",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-BL-NEW",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-PU-NEW",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-BL-NEW",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 44000,
        "originalPrice": 46200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 44000,
        "originalPrice": 46200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-PU-NEW",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 44000,
        "originalPrice": 46200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 44000,
        "originalPrice": 46200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 44000,
        "originalPrice": 46200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 44000,
        "originalPrice": 46200,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-plus-used",
    "name": "آبل آيفون 14 بلس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 14 Plus (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2886",
    "price": 27000,
    "originalPrice": 29160,
    "discountPercentage": 7,
    "description": "آيفون 14 بلس مستعمل حالة ممتازة كسر زيرو، بطارية قوية تفوق 88%، تجربة شاشة كبيرة ممتعة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 89%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic (خماسي الأنوية للرسوميات)",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED",
      "الكاميرا": "نظام مزدوج 12MP مع تقنية Photonic Engine",
      "البطارية": "4323 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق فاتح",
        "nameEnglish": "Blue",
        "hex": "#A0B4C8"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F9E583"
      },
      {
        "name": "أرجواني",
        "nameEnglish": "Purple",
        "hex": "#E5DDEA"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 27000,
      "256 جيجا": 30500,
      "512 جيجا": 34000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-PLUS-128-BL-USED",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 27000,
        "originalPrice": 29160,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 27000,
        "originalPrice": 29160,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-PU-USED",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 27000,
        "originalPrice": 29160,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 27000,
        "originalPrice": 29160,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 27000,
        "originalPrice": 29160,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 27000,
        "originalPrice": 29160,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-BL-USED",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-PU-USED",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-BL-USED",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 34000,
        "originalPrice": 36720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 34000,
        "originalPrice": 36720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-PU-USED",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 34000,
        "originalPrice": 36720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 34000,
        "originalPrice": 36720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 34000,
        "originalPrice": 36720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-PLUS-512-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 34000,
        "originalPrice": 36720,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 89,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-new",
    "name": "آبل آيفون 14 (جديد بالكرتونة)",
    "nameEnglish": "iPhone 14 (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2882",
    "price": 32500,
    "originalPrice": 34125,
    "discountPercentage": 5,
    "description": "هاتف آيفون العملي والأكثر انتشاراً مع تقنية كشف الاصطدام وتصوير فيديو فائق الثبات نمط Action Mode.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A15 Bionic (5-core GPU)",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "12MP رئيسية بحساس أكبر + 12MP واسعة، نمط الحركة Action mode",
      "البطارية": "3279 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق فاتح",
        "nameEnglish": "Blue",
        "hex": "#A0B4C8"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F9E583"
      },
      {
        "name": "أرجواني",
        "nameEnglish": "Purple",
        "hex": "#E5DDEA"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 32500,
      "256 جيجا": 36500,
      "512 جيجا": 41000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-128-BL-NEW",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 32500,
        "originalPrice": 34125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 32500,
        "originalPrice": 34125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-PU-NEW",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 32500,
        "originalPrice": 34125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 32500,
        "originalPrice": 34125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 32500,
        "originalPrice": 34125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 32500,
        "originalPrice": 34125,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-BL-NEW",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 36500,
        "originalPrice": 38325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 36500,
        "originalPrice": 38325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-PU-NEW",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 36500,
        "originalPrice": 38325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 36500,
        "originalPrice": 38325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 36500,
        "originalPrice": 38325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 36500,
        "originalPrice": 38325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-BL-NEW",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 41000,
        "originalPrice": 43050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 41000,
        "originalPrice": 43050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-PU-NEW",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 41000,
        "originalPrice": 43050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 41000,
        "originalPrice": 43050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 41000,
        "originalPrice": 43050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 41000,
        "originalPrice": 43050,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-14-used",
    "name": "آبل آيفون 14 (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 14 (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 14",
    "officialModelCode": "A2882",
    "price": 24500,
    "originalPrice": 26460,
    "discountPercentage": 7,
    "description": "آيفون 14 مستعمل بحالة الوكالة 100%، جهاز أصلي تماماً لم يخضع لأي صيانة، بطارية ممتازة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 89%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic (5-core GPU)",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "12MP رئيسية بحساس أكبر + 12MP واسعة، نمط الحركة Action mode",
      "البطارية": "3279 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق فاتح",
        "nameEnglish": "Blue",
        "hex": "#A0B4C8"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F9E583"
      },
      {
        "name": "أرجواني",
        "nameEnglish": "Purple",
        "hex": "#E5DDEA"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 24500,
      "256 جيجا": 27500,
      "512 جيجا": 31000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-14-128-BL-USED",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 24500,
        "originalPrice": 26460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 24500,
        "originalPrice": 26460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-PU-USED",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 24500,
        "originalPrice": 26460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 24500,
        "originalPrice": 26460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 24500,
        "originalPrice": 26460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 24500,
        "originalPrice": 26460,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-BL-USED",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 27500,
        "originalPrice": 29700,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 27500,
        "originalPrice": 29700,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-PU-USED",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 27500,
        "originalPrice": 29700,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 27500,
        "originalPrice": 29700,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 27500,
        "originalPrice": 29700,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 27500,
        "originalPrice": 29700,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-BL-USED",
        "color": {
          "name": "أزرق فاتح",
          "nameEnglish": "Blue",
          "hex": "#A0B4C8"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F9E583"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-PU-USED",
        "color": {
          "name": "أرجواني",
          "nameEnglish": "Purple",
          "hex": "#E5DDEA"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-14-512-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 31000,
        "originalPrice": 33480,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 89,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 14",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-pro-max-new",
    "name": "آبل آيفون 13 برو ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 13 Pro Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2643",
    "price": 39500,
    "originalPrice": 41475,
    "discountPercentage": 5,
    "description": "أحد أكثر هواتف آيفون مبيعاً وطلباً حتى الآن بفضل شاشة 120Hz وبطاريته الأسطورية الخارقة.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "6.7 بوصة ProMotion 120Hz Super Retina XDR",
      "الكاميرا": "ثلاثية 12MP مع تصوير ماكرو وتقريب بصري 3x ونمط سينمائي Cinematic Mode",
      "البطارية": "4352 مللي أمبير (أشهر بطارية أسطورية في آيفون)"
    },
    "images": [
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق سييرا",
        "nameEnglish": "Sierra Blue",
        "hex": "#9FB8D2"
      },
      {
        "name": "أخضر صنوبري",
        "nameEnglish": "Alpine Green",
        "hex": "#505D4E"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 39500,
      "256 جيجا": 43000,
      "512 جيجا": 47500,
      "1 تيرا": 51500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 39500,
        "originalPrice": 41475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 47500,
        "originalPrice": 49875,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 51500,
        "originalPrice": 54075,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-pro-max-used",
    "name": "آبل آيفون 13 برو ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 13 Pro Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2643",
    "price": 30500,
    "originalPrice": 32940,
    "discountPercentage": 7,
    "description": "آيفون 13 برو ماكس مستعمل حالة نظيفة جداً، بطارية أصلية 85-89%، شاشة أصلية 120Hz ناعمة وسريعة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 87%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "6.7 بوصة ProMotion 120Hz Super Retina XDR",
      "الكاميرا": "ثلاثية 12MP مع تصوير ماكرو وتقريب بصري 3x ونمط سينمائي Cinematic Mode",
      "البطارية": "4352 مللي أمبير (أشهر بطارية أسطورية في آيفون)"
    },
    "images": [
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق سييرا",
        "nameEnglish": "Sierra Blue",
        "hex": "#9FB8D2"
      },
      {
        "name": "أخضر صنوبري",
        "nameEnglish": "Alpine Green",
        "hex": "#505D4E"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 30500,
      "256 جيجا": 33500,
      "512 جيجا": 36500,
      "1 تيرا": 39500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-128-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 30500,
        "originalPrice": 32940,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-256-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 33500,
        "originalPrice": 36180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 36500,
        "originalPrice": 39420,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 36500,
        "originalPrice": 39420,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 36500,
        "originalPrice": 39420,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 36500,
        "originalPrice": 39420,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-512-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 36500,
        "originalPrice": 39420,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-MAX-1-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 39500,
        "originalPrice": 42660,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 87,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-pro-new",
    "name": "آبل آيفون 13 برو (جديد بالكرتونة)",
    "nameEnglish": "iPhone 13 Pro (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2638",
    "price": 35500,
    "originalPrice": 37275,
    "discountPercentage": 5,
    "description": "تجربة شاشة 120Hz مع ثلاث كاميرات احترافية وتصميم مريح جداً من الستانلس ستيل.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا, 1 تيرا.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "6.1 بوصة ProMotion 120Hz",
      "الكاميرا": "ثلاثية 12MP مع ماكرو و 3x Telephoto",
      "البطارية": "3095 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق سييرا",
        "nameEnglish": "Sierra Blue",
        "hex": "#9FB8D2"
      },
      {
        "name": "أخضر صنوبري",
        "nameEnglish": "Alpine Green",
        "hex": "#505D4E"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 35500,
      "256 جيجا": 39000,
      "512 جيجا": 43000,
      "1 تيرا": 47000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-PRO-128-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39000,
        "originalPrice": 40950,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39000,
        "originalPrice": 40950,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39000,
        "originalPrice": 40950,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39000,
        "originalPrice": 40950,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 39000,
        "originalPrice": 40950,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 43000,
        "originalPrice": 45150,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-SI-NEW",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-AL-NEW",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "1 تيرا",
        "condition": "new",
        "price": 47000,
        "originalPrice": 49350,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-pro-used",
    "name": "آبل آيفون 13 برو (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 13 Pro (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2638",
    "price": 26500,
    "originalPrice": 28620,
    "discountPercentage": 7,
    "description": "آيفون 13 برو مستعمل نظيف وخالي من أي عيوب، بطارية أصلية وفيس آي دي وتصوير ماكرو يعمل بامتياز.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 87%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "6.1 بوصة ProMotion 120Hz",
      "الكاميرا": "ثلاثية 12MP مع ماكرو و 3x Telephoto",
      "البطارية": "3095 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق سييرا",
        "nameEnglish": "Sierra Blue",
        "hex": "#9FB8D2"
      },
      {
        "name": "أخضر صنوبري",
        "nameEnglish": "Alpine Green",
        "hex": "#505D4E"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "128 جيجا": 26500,
      "256 جيجا": 29500,
      "512 جيجا": 32500,
      "1 تيرا": 35500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-PRO-128-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-128-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 29500,
        "originalPrice": 31860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 29500,
        "originalPrice": 31860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 29500,
        "originalPrice": 31860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 29500,
        "originalPrice": 31860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-256-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 29500,
        "originalPrice": 31860,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 32500,
        "originalPrice": 35100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 32500,
        "originalPrice": 35100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 32500,
        "originalPrice": 35100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 32500,
        "originalPrice": 35100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-512-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 32500,
        "originalPrice": 35100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-SI-USED",
        "color": {
          "name": "أزرق سييرا",
          "nameEnglish": "Sierra Blue",
          "hex": "#9FB8D2"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 35500,
        "originalPrice": 38340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-AL-USED",
        "color": {
          "name": "أخضر صنوبري",
          "nameEnglish": "Alpine Green",
          "hex": "#505D4E"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 35500,
        "originalPrice": 38340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 35500,
        "originalPrice": 38340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 35500,
        "originalPrice": 38340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-PRO-1-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "1 تيرا",
        "condition": "used",
        "price": 35500,
        "originalPrice": 38340,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 87,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-new",
    "name": "آبل آيفون 13 (جديد بالكرتونة)",
    "nameEnglish": "iPhone 13 (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2633",
    "price": 28000,
    "originalPrice": 29400,
    "discountPercentage": 5,
    "description": "أفضل قيمة مقابل سعر بين هواتف آيفون الحديثة، مع كاميرات قطرية متطورة ونمط سينمائي مذهل.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "كاميرات قطرية 12MP مع تثبيت بمستشعر التحريك Sensor-Shift OIS والنمط السينمائي",
      "البطارية": "3240 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#FADDD7"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#394C38"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 28000,
      "256 جيجا": 31500,
      "512 جيجا": 35500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-128-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28000,
        "originalPrice": 29400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28000,
        "originalPrice": 29400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28000,
        "originalPrice": 29400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28000,
        "originalPrice": 29400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28000,
        "originalPrice": 29400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28000,
        "originalPrice": 29400,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35500,
        "originalPrice": 37275,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-used",
    "name": "آبل آيفون 13 (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 13 (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2633",
    "price": 21000,
    "originalPrice": 22680,
    "discountPercentage": 7,
    "description": "آيفون 13 مستعمل بحالة الوكالة Grade A+، كسر زيرو خالي من الخدوش، فحص 100% معتمد.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 87%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "كاميرات قطرية 12MP مع تثبيت بمستشعر التحريك Sensor-Shift OIS والنمط السينمائي",
      "البطارية": "3240 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#FADDD7"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#394C38"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 21000,
      "256 جيجا": 23500,
      "512 جيجا": 26500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-128-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-512-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 26500,
        "originalPrice": 28620,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 87,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-mini-new",
    "name": "آبل آيفون 13 ميني (جديد بالكرتونة)",
    "nameEnglish": "iPhone 13 mini (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2628",
    "price": 26500,
    "originalPrice": 27825,
    "discountPercentage": 5,
    "description": "آخر وأقوى هاتف بحجم ميني مدمج من آبل، أداء A15 الرائد في قبضة يد واحدة خفيفة وأنيقة.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "5.4 بوصة Super Retina XDR OLED",
      "الكاميرا": "مزدوجة 12MP مع نمط سينمائي",
      "البطارية": "2438 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#FADDD7"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#394C38"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 26500,
      "256 جيجا": 29500,
      "512 جيجا": 33000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-MINI-128-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 33000,
        "originalPrice": 34650,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 33000,
        "originalPrice": 34650,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 33000,
        "originalPrice": 34650,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-PI-NEW",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 33000,
        "originalPrice": 34650,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-GR-NEW",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 33000,
        "originalPrice": 34650,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 33000,
        "originalPrice": 34650,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-13-mini-used",
    "name": "آبل آيفون 13 ميني (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 13 mini (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 13",
    "officialModelCode": "A2628",
    "price": 18500,
    "originalPrice": 19980,
    "discountPercentage": 7,
    "description": "آيفون 13 ميني مستعمل بحالة ممتازة لهواة الحجم الصغير، بطارية أصلية وكامل الملحقات.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 87%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic",
      "الشاشة": "5.4 بوصة Super Retina XDR OLED",
      "الكاميرا": "مزدوجة 12MP مع نمط سينمائي",
      "البطارية": "2438 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "وردي",
        "nameEnglish": "Pink",
        "hex": "#FADDD7"
      },
      {
        "name": "أخضر",
        "nameEnglish": "Green",
        "hex": "#394C38"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 18500,
      "256 جيجا": 21000,
      "512 جيجا": 23500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-13-MINI-128-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-PI-USED",
        "color": {
          "name": "وردي",
          "nameEnglish": "Pink",
          "hex": "#FADDD7"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-GR-USED",
        "color": {
          "name": "أخضر",
          "nameEnglish": "Green",
          "hex": "#394C38"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-13-MINI-512-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 23500,
        "originalPrice": 25380,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 87,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 13",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-pro-max-new",
    "name": "آبل آيفون 12 برو ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 12 Pro Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2411",
    "price": 31500,
    "originalPrice": 33075,
    "discountPercentage": 5,
    "description": "أول هاتف ماكس يدعم شبكات 5G مع تصميم الحواف المسطحة المربعة الفخمة وكاميرا بحساس تكبير ضخم.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP + ماسح LiDAR للواقع المعزز وتصوير البورتريه الليلي",
      "الاتصال": "دعم شبكات 5G ومغناطيس MagSafe",
      "البطارية": "3687 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق محيطي",
        "nameEnglish": "Pacific Blue",
        "hex": "#2D4B5A"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 31500,
      "256 جيجا": 34500,
      "512 جيجا": 38000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-PA-NEW",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-PA-NEW",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 34500,
        "originalPrice": 36225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 34500,
        "originalPrice": 36225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 34500,
        "originalPrice": 36225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 34500,
        "originalPrice": 36225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-PA-NEW",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 38000,
        "originalPrice": 39900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 38000,
        "originalPrice": 39900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 38000,
        "originalPrice": 39900,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 38000,
        "originalPrice": 39900,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-pro-max-used",
    "name": "آبل آيفون 12 برو ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 12 Pro Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2411",
    "price": 23000,
    "originalPrice": 24840,
    "discountPercentage": 7,
    "description": "آيفون 12 برو ماكس مستعمل بحالة نظيفة جداً، شاشة أصلية سوبر ريتينا، كاميرات وليفوتو سليم 100%.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 85%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "6.7 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP + ماسح LiDAR للواقع المعزز وتصوير البورتريه الليلي",
      "الاتصال": "دعم شبكات 5G ومغناطيس MagSafe",
      "البطارية": "3687 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق محيطي",
        "nameEnglish": "Pacific Blue",
        "hex": "#2D4B5A"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 23000,
      "256 جيجا": 25500,
      "512 جيجا": 28500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-PA-USED",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-128-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-PA-USED",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-PA-USED",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 28500,
        "originalPrice": 30780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 28500,
        "originalPrice": 30780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 28500,
        "originalPrice": 30780,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-MAX-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 28500,
        "originalPrice": 30780,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 85,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-pro-new",
    "name": "آبل آيفون 12 برو (جديد بالكرتونة)",
    "nameEnglish": "iPhone 12 Pro (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2407",
    "price": 28500,
    "originalPrice": 29925,
    "discountPercentage": 5,
    "description": "خامة ستانلس ستيل مع زجاج غير لامع ومستشعر LiDAR لتصوير ليلي احترافي ودعم شبكات 5G.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 128 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP مع مستشعر LiDAR",
      "البطارية": "2815 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق محيطي",
        "nameEnglish": "Pacific Blue",
        "hex": "#2D4B5A"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 28500,
      "256 جيجا": 31500,
      "512 جيجا": 35000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-PRO-128-PA-NEW",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28500,
        "originalPrice": 29925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-128-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28500,
        "originalPrice": 29925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-128-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28500,
        "originalPrice": 29925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-128-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 28500,
        "originalPrice": 29925,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-PA-NEW",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 31500,
        "originalPrice": 33075,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-PA-NEW",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35000,
        "originalPrice": 36750,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-GR-NEW",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35000,
        "originalPrice": 36750,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35000,
        "originalPrice": 36750,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 35000,
        "originalPrice": 36750,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-pro-used",
    "name": "آبل آيفون 12 برو (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 12 Pro (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2407",
    "price": 20500,
    "originalPrice": 22140,
    "discountPercentage": 7,
    "description": "آيفون 12 برو مستعمل حالة ممتازة، جهاز أصلي 100% لم يتم تغيير أي قطعة به مع ضمان المعاينة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 85%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP مع مستشعر LiDAR",
      "البطارية": "2815 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق محيطي",
        "nameEnglish": "Pacific Blue",
        "hex": "#2D4B5A"
      },
      {
        "name": "جرافيت",
        "nameEnglish": "Graphite",
        "hex": "#4C4A48"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E3E4E5"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#F9E5C9"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 20500,
      "256 جيجا": 23000,
      "512 جيجا": 25500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-PRO-128-PA-USED",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 20500,
        "originalPrice": 22140,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-128-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 20500,
        "originalPrice": 22140,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-128-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 20500,
        "originalPrice": 22140,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-128-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 20500,
        "originalPrice": 22140,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-PA-USED",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 23000,
        "originalPrice": 24840,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-PA-USED",
        "color": {
          "name": "أزرق محيطي",
          "nameEnglish": "Pacific Blue",
          "hex": "#2D4B5A"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-GR-USED",
        "color": {
          "name": "جرافيت",
          "nameEnglish": "Graphite",
          "hex": "#4C4A48"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E3E4E5"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-PRO-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#F9E5C9"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 25500,
        "originalPrice": 27540,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 85,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-new",
    "name": "آبل آيفون 12 (جديد بالكرتونة)",
    "nameEnglish": "iPhone 12 (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2403",
    "price": 24000,
    "originalPrice": 25200,
    "discountPercentage": 5,
    "description": "أول جيل من آيفون يدعم شبكات 5G والشواحن المغناطيسية MagSafe وشاشة OLED كاملة الحواف.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 128 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "مزدوجة 12MP مع الوضع الليلي على جميع الكاميرات",
      "الاتصال": "5G و MagSafe",
      "البطارية": "2815 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق داكن",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "أخضر فاتح",
        "nameEnglish": "Green",
        "hex": "#DBF1E5"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "بنفسجي",
        "nameEnglish": "Purple",
        "hex": "#BDB7D9"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 24000,
      "128 جيجا": 26500,
      "256 جيجا": 29500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-64-BL-NEW",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 24000,
        "originalPrice": 25200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-GR-NEW",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 24000,
        "originalPrice": 25200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 24000,
        "originalPrice": 25200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 24000,
        "originalPrice": 25200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-PU-NEW",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 24000,
        "originalPrice": 25200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 24000,
        "originalPrice": 25200,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-BL-NEW",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-GR-NEW",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-PU-NEW",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-BL-NEW",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-GR-NEW",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-PU-NEW",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-used",
    "name": "آبل آيفون 12 (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 12 (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2403",
    "price": 16000,
    "originalPrice": 17280,
    "discountPercentage": 7,
    "description": "آيفون 12 مستعمل حالة كسر زيرو خالي من الخدوش، متوفر بجميع الألوان والسعات بضمان دبي ستور.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 85%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "6.1 بوصة Super Retina XDR OLED",
      "الكاميرا": "مزدوجة 12MP مع الوضع الليلي على جميع الكاميرات",
      "الاتصال": "5G و MagSafe",
      "البطارية": "2815 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق داكن",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "أخضر فاتح",
        "nameEnglish": "Green",
        "hex": "#DBF1E5"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "بنفسجي",
        "nameEnglish": "Purple",
        "hex": "#BDB7D9"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 16000,
      "128 جيجا": 18500,
      "256 جيجا": 21000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-64-BL-USED",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-GR-USED",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-PU-USED",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-64-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-BL-USED",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-GR-USED",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-PU-USED",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-BL-USED",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-GR-USED",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-PU-USED",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 85,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-mini-new",
    "name": "آبل آيفون 12 ميني (جديد بالكرتونة)",
    "nameEnglish": "iPhone 12 mini (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2399",
    "price": 21000,
    "originalPrice": 22050,
    "discountPercentage": 5,
    "description": "هاتف 5G الأصغر والأخف وزناً في العالم، شاشة OLED رائعة في حجم صغير جداً يسهل حمله واستخدامه.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 128 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "5.4 بوصة Super Retina XDR OLED",
      "الكاميرا": "مزدوجة 12MP",
      "البطارية": "2227 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق داكن",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "أخضر فاتح",
        "nameEnglish": "Green",
        "hex": "#DBF1E5"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "بنفسجي",
        "nameEnglish": "Purple",
        "hex": "#BDB7D9"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 21000,
      "128 جيجا": 23500,
      "256 جيجا": 26000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-MINI-64-BL-NEW",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-GR-NEW",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-PU-NEW",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-BL-NEW",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-GR-NEW",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-PU-NEW",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-BL-NEW",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26000,
        "originalPrice": 27300,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-GR-NEW",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26000,
        "originalPrice": 27300,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26000,
        "originalPrice": 27300,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26000,
        "originalPrice": 27300,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-PU-NEW",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26000,
        "originalPrice": 27300,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26000,
        "originalPrice": 27300,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-12-mini-used",
    "name": "آبل آيفون 12 ميني (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 12 mini (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 12",
    "officialModelCode": "A2399",
    "price": 13500,
    "originalPrice": 14580,
    "discountPercentage": 7,
    "description": "آيفون 12 ميني مستعمل بحالة ممتازة وبسعر اقتصادي مغري جداً لمحبي أجهزة آبل المدمجة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 85%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A14 Bionic",
      "الشاشة": "5.4 بوصة Super Retina XDR OLED",
      "الكاميرا": "مزدوجة 12MP",
      "البطارية": "2227 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق داكن",
        "nameEnglish": "Blue",
        "hex": "#274257"
      },
      {
        "name": "أخضر فاتح",
        "nameEnglish": "Green",
        "hex": "#DBF1E5"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "بنفسجي",
        "nameEnglish": "Purple",
        "hex": "#BDB7D9"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 13500,
      "128 جيجا": 15500,
      "256 جيجا": 17500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-12-MINI-64-BL-USED",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 13500,
        "originalPrice": 14580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-GR-USED",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 13500,
        "originalPrice": 14580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 13500,
        "originalPrice": 14580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 13500,
        "originalPrice": 14580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-PU-USED",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 13500,
        "originalPrice": 14580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-64-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 13500,
        "originalPrice": 14580,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-BL-USED",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 15500,
        "originalPrice": 16740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-GR-USED",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 15500,
        "originalPrice": 16740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 15500,
        "originalPrice": 16740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 15500,
        "originalPrice": 16740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-PU-USED",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 15500,
        "originalPrice": 16740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 15500,
        "originalPrice": 16740,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-BL-USED",
        "color": {
          "name": "أزرق داكن",
          "nameEnglish": "Blue",
          "hex": "#274257"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 17500,
        "originalPrice": 18900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-GR-USED",
        "color": {
          "name": "أخضر فاتح",
          "nameEnglish": "Green",
          "hex": "#DBF1E5"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 17500,
        "originalPrice": 18900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 17500,
        "originalPrice": 18900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 17500,
        "originalPrice": 18900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-PU-USED",
        "color": {
          "name": "بنفسجي",
          "nameEnglish": "Purple",
          "hex": "#BDB7D9"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 17500,
        "originalPrice": 18900,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-12-MINI-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 17500,
        "originalPrice": 18900,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade A (حالة ممتازة)",
      "batteryHealth": 85,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 12",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-11-pro-max-new",
    "name": "آبل آيفون 11 برو ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone 11 Pro Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 11",
    "officialModelCode": "A2218",
    "price": 23500,
    "originalPrice": 24675,
    "discountPercentage": 5,
    "description": "أول جهاز أطلق لقب 'Pro' في تاريخ هواتف آيفون، بثلاث كاميرات خلفية مع شاشة Super Retina XDR.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "6.5 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP (رئيسية + واسعة جداً + تليفوتو 2x) مع الوضع الليلي",
      "البطارية": "3969 مللي أمبير",
      "الخامات": "ستانلس ستيل وزجاج مصنفر مطفي"
    },
    "images": [
      "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أخضر ليلي",
        "nameEnglish": "Midnight Green",
        "hex": "#4E5851"
      },
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 23500,
      "256 جيجا": 26500,
      "512 جيجا": 29500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-MI-NEW",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-MI-NEW",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 26500,
        "originalPrice": 27825,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-MI-NEW",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 29500,
        "originalPrice": 30975,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 11",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-11-pro-max-used",
    "name": "آبل آيفون 11 برو ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 11 Pro Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 11",
    "officialModelCode": "A2218",
    "price": 16000,
    "originalPrice": 17280,
    "discountPercentage": 7,
    "description": "آيفون 11 برو ماكس مستعمل بحالة نظيفة جداً Grade A، لون أخضر ليلي مميز، بطارية ممتازة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "6.5 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP (رئيسية + واسعة جداً + تليفوتو 2x) مع الوضع الليلي",
      "البطارية": "3969 مللي أمبير",
      "الخامات": "ستانلس ستيل وزجاج مصنفر مطفي"
    },
    "images": [
      "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أخضر ليلي",
        "nameEnglish": "Midnight Green",
        "hex": "#4E5851"
      },
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 16000,
      "256 جيجا": 18500,
      "512 جيجا": 21000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-MI-USED",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-64-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-MI-USED",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-MI-USED",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-MAX-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 21000,
        "originalPrice": 22680,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 11",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-11-pro-new",
    "name": "آبل آيفون 11 برو (جديد بالكرتونة)",
    "nameEnglish": "iPhone 11 Pro (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 11",
    "officialModelCode": "A2215",
    "price": 21500,
    "originalPrice": 22575,
    "discountPercentage": 5,
    "description": "الحجم المفضل 5.8 بوصة بشاشة OLED فائقة التباين وثلاث كاميرات احترافية.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "5.8 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP",
      "البطارية": "3046 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أخضر ليلي",
        "nameEnglish": "Midnight Green",
        "hex": "#4E5851"
      },
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 21500,
      "256 جيجا": 24500,
      "512 جيجا": 27000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-11-PRO-64-MI-NEW",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21500,
        "originalPrice": 22575,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-64-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21500,
        "originalPrice": 22575,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-64-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21500,
        "originalPrice": 22575,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-64-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 21500,
        "originalPrice": 22575,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-MI-NEW",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-MI-NEW",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 27000,
        "originalPrice": 28350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 27000,
        "originalPrice": 28350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 27000,
        "originalPrice": 28350,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-GO-NEW",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 27000,
        "originalPrice": 28350,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 11",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-11-pro-used",
    "name": "آبل آيفون 11 برو (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 11 Pro (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 11",
    "officialModelCode": "A2215",
    "price": 14000,
    "originalPrice": 15120,
    "discountPercentage": 7,
    "description": "آيفون 11 برو مستعمل كسر زيرو خالي من الخدوش، فحص فني شامل وضمان استبدال.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "5.8 بوصة Super Retina XDR OLED",
      "الكاميرا": "ثلاثية 12MP",
      "البطارية": "3046 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أخضر ليلي",
        "nameEnglish": "Midnight Green",
        "hex": "#4E5851"
      },
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 14000,
      "256 جيجا": 16500,
      "512 جيجا": 18500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-11-PRO-64-MI-USED",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-64-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-64-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-64-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-MI-USED",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-256-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-MI-USED",
        "color": {
          "name": "أخضر ليلي",
          "nameEnglish": "Midnight Green",
          "hex": "#4E5851"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-PRO-512-GO-USED",
        "color": {
          "name": "ذهبي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 18500,
        "originalPrice": 19980,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 11",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-11-new",
    "name": "آبل آيفون 11 (جديد بالكرتونة)",
    "nameEnglish": "iPhone 11 (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone 11",
    "officialModelCode": "A2221",
    "price": 19500,
    "originalPrice": 20475,
    "discountPercentage": 5,
    "description": "الهاتف الأسطوري الأكثر شهرة واعتمادية، كاميرات ممتازة وبطارية يوم كامل مع معالج A13 Bionic.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 128 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "6.1 بوصة Liquid Retina HD LCD",
      "الكاميرا": "مزدوجة 12MP (واسعة + واسعة جداً) مع الوضع الليلي وميزة الصوت المكاني",
      "البطارية": "3110 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أخضر نعناعي",
        "nameEnglish": "Green",
        "hex": "#AEE1CD"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#FFE681"
      },
      {
        "name": "بنفسجي فاتح",
        "nameEnglish": "Purple",
        "hex": "#D1CDDA"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 19500,
      "128 جيجا": 22000,
      "256 جيجا": 24500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-11-64-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-GR-NEW",
        "color": {
          "name": "أخضر نعناعي",
          "nameEnglish": "Green",
          "hex": "#AEE1CD"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#FFE681"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-PU-NEW",
        "color": {
          "name": "بنفسجي فاتح",
          "nameEnglish": "Purple",
          "hex": "#D1CDDA"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 22000,
        "originalPrice": 23100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 22000,
        "originalPrice": 23100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-GR-NEW",
        "color": {
          "name": "أخضر نعناعي",
          "nameEnglish": "Green",
          "hex": "#AEE1CD"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 22000,
        "originalPrice": 23100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#FFE681"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 22000,
        "originalPrice": 23100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-PU-NEW",
        "color": {
          "name": "بنفسجي فاتح",
          "nameEnglish": "Purple",
          "hex": "#D1CDDA"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 22000,
        "originalPrice": 23100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 22000,
        "originalPrice": 23100,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-GR-NEW",
        "color": {
          "name": "أخضر نعناعي",
          "nameEnglish": "Green",
          "hex": "#AEE1CD"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#FFE681"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-PU-NEW",
        "color": {
          "name": "بنفسجي فاتح",
          "nameEnglish": "Purple",
          "hex": "#D1CDDA"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 24500,
        "originalPrice": 25725,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone 11",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-11-used",
    "name": "آبل آيفون 11 (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone 11 (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone 11",
    "officialModelCode": "A2221",
    "price": 12000,
    "originalPrice": 12960,
    "discountPercentage": 7,
    "description": "آيفون 11 مستعمل حالة ممتازة، شاشة أصلية 100%، بطارية ممتازة، بضمان فحص المحل.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "6.1 بوصة Liquid Retina HD LCD",
      "الكاميرا": "مزدوجة 12MP (واسعة + واسعة جداً) مع الوضع الليلي وميزة الصوت المكاني",
      "البطارية": "3110 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أخضر نعناعي",
        "nameEnglish": "Green",
        "hex": "#AEE1CD"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#FFE681"
      },
      {
        "name": "بنفسجي فاتح",
        "nameEnglish": "Purple",
        "hex": "#D1CDDA"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 12000,
      "128 جيجا": 14000,
      "256 جيجا": 16000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-11-64-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-GR-USED",
        "color": {
          "name": "أخضر نعناعي",
          "nameEnglish": "Green",
          "hex": "#AEE1CD"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#FFE681"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-PU-USED",
        "color": {
          "name": "بنفسجي فاتح",
          "nameEnglish": "Purple",
          "hex": "#D1CDDA"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-64-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-GR-USED",
        "color": {
          "name": "أخضر نعناعي",
          "nameEnglish": "Green",
          "hex": "#AEE1CD"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#FFE681"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-PU-USED",
        "color": {
          "name": "بنفسجي فاتح",
          "nameEnglish": "Purple",
          "hex": "#D1CDDA"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-GR-USED",
        "color": {
          "name": "أخضر نعناعي",
          "nameEnglish": "Green",
          "hex": "#AEE1CD"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#FFE681"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-PU-USED",
        "color": {
          "name": "بنفسجي فاتح",
          "nameEnglish": "Purple",
          "hex": "#D1CDDA"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-11-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone 11",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-se-3rd-gen-new",
    "name": "آبل آيفون إس إي (الجيل الثالث) (جديد بالكرتونة)",
    "nameEnglish": "iPhone SE (3rd Gen) (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone SE",
    "officialModelCode": "A2783",
    "price": 18500,
    "originalPrice": 19425,
    "discountPercentage": 5,
    "description": "أداء معالج A15 الرائد وسرعات 5G في التصميم الكلاسيكي المفضل مع زر البصمة الفعلي Touch ID.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 128 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A15 Bionic الخارق",
      "الشاشة": "4.7 بوصة Retina HD مع زر Touch ID الكلاسيكي للبصمة",
      "الكاميرا": "12MP Wide مع معالجة ذكية للصور Smart HDR 4",
      "الاتصال": "دعم شبكات الجيل الخامس 5G",
      "البطارية": "2018 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 18500,
      "128 جيجا": 21000,
      "256 جيجا": 23500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-64-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-64-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-64-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-128-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-128-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-256-MI-NEW",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-256-ST-NEW",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone SE",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-se-3rd-gen-used",
    "name": "آبل آيفون إس إي (الجيل الثالث) (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone SE (3rd Gen) (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone SE",
    "officialModelCode": "A2783",
    "price": 12000,
    "originalPrice": 12960,
    "discountPercentage": 7,
    "description": "آيفون SE 2022 مستعمل كسر زيرو خفيف جداً، عملي وسريع للغاية بأحدث معالجات آبل.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A15 Bionic الخارق",
      "الشاشة": "4.7 بوصة Retina HD مع زر Touch ID الكلاسيكي للبصمة",
      "الكاميرا": "12MP Wide مع معالجة ذكية للصور Smart HDR 4",
      "الاتصال": "دعم شبكات الجيل الخامس 5G",
      "البطارية": "2018 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 12000,
      "128 جيجا": 14000,
      "256 جيجا": 16000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-64-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-64-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-64-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12000,
        "originalPrice": 12960,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-128-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-128-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-256-MI-USED",
        "color": {
          "name": "سماء الليل",
          "nameEnglish": "Midnight",
          "hex": "#1F2022"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-256-ST-USED",
        "color": {
          "name": "ضوء النجوم",
          "nameEnglish": "Starlight",
          "hex": "#FAF7F2"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-3RD-GEN-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 16000,
        "originalPrice": 17280,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone SE",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-se-2nd-gen-new",
    "name": "آبل آيفون إس إي (الجيل الثاني) (جديد بالكرتونة)",
    "nameEnglish": "iPhone SE (2nd Gen) (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone SE",
    "officialModelCode": "A2275",
    "price": 13500,
    "originalPrice": 14175,
    "discountPercentage": 5,
    "description": "أرخص مدخل حقيقي لنظام iOS بأداء قوي من معالج A13 Bionic وخامات زجاجية فاخرة.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 128 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "4.7 بوصة Retina HD",
      "الكاميرا": "12MP واسعة",
      "البصمة": "Touch ID سريعة",
      "البطارية": "1821 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 13500,
      "128 جيجا": 15500,
      "256 جيجا": 17500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-64-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 13500,
        "originalPrice": 14175,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-64-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 13500,
        "originalPrice": 14175,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-64-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 13500,
        "originalPrice": 14175,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone SE",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-se-2nd-gen-used",
    "name": "آبل آيفون إس إي (الجيل الثاني) (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone SE (2nd Gen) (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone SE",
    "officialModelCode": "A2275",
    "price": 7500,
    "originalPrice": 8100,
    "discountPercentage": 7,
    "description": "آيفون SE 2020 مستعمل اقتصادي بحالة جيدة جداً، ممتاز كهاتف ثانوي أو للأعمال.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A13 Bionic",
      "الشاشة": "4.7 بوصة Retina HD",
      "الكاميرا": "12MP واسعة",
      "البصمة": "Touch ID سريعة",
      "البطارية": "1821 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 7500,
      "128 جيجا": 9000,
      "256 جيجا": 10500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-64-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 7500,
        "originalPrice": 8100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-64-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 7500,
        "originalPrice": 8100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-64-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 7500,
        "originalPrice": 8100,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 9000,
        "originalPrice": 9720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 9000,
        "originalPrice": 9720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 9000,
        "originalPrice": 9720,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 10500,
        "originalPrice": 11340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 10500,
        "originalPrice": 11340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-SE-2ND-GEN-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 10500,
        "originalPrice": 11340,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone SE",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-xs-max-new",
    "name": "آبل آيفون إكس إس ماكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone XS Max (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone XS",
    "officialModelCode": "A2101",
    "price": 18500,
    "originalPrice": 19425,
    "discountPercentage": 5,
    "description": "الشاشة العملاقة الأولى في تاريخ شاشات OLED من آبل بهيكل ستانلس ستيل فخم.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A12 Bionic",
      "الشاشة": "6.5 بوصة Super Retina OLED بدقة فائقة",
      "الكاميرا": "مزدوجة 12MP مع تقريب بصري 2x",
      "الخامات": "ستانلس ستيل جراحي مطلي بتقنية PVD مع ظهر زجاجي",
      "البطارية": "3174 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي ملكي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 18500,
      "256 جيجا": 21000,
      "512 جيجا": 23500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-XS-MAX-64-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-64-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-64-GO-NEW",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-256-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-256-GO-NEW",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 21000,
        "originalPrice": 22050,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-512-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-512-GO-NEW",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 23500,
        "originalPrice": 24675,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone XS",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-xs-max-used",
    "name": "آبل آيفون إكس إس ماكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone XS Max (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone XS",
    "officialModelCode": "A2101",
    "price": 12500,
    "originalPrice": 13500,
    "discountPercentage": 7,
    "description": "آيفون XS ماكس مستعمل حالة نادرة Grade A، شاشة OLED أصلية ساحرة مع خاصية Face ID سريعة.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A12 Bionic",
      "الشاشة": "6.5 بوصة Super Retina OLED بدقة فائقة",
      "الكاميرا": "مزدوجة 12MP مع تقريب بصري 2x",
      "الخامات": "ستانلس ستيل جراحي مطلي بتقنية PVD مع ظهر زجاجي",
      "البطارية": "3174 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي ملكي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 12500,
      "256 جيجا": 14500,
      "512 جيجا": 16500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-XS-MAX-64-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-64-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-64-GO-USED",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-256-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 14500,
        "originalPrice": 15660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 14500,
        "originalPrice": 15660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-256-GO-USED",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 14500,
        "originalPrice": 15660,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-512-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-MAX-512-GO-USED",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 16500,
        "originalPrice": 17820,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone XS",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-xs-new",
    "name": "آبل آيفون إكس إس (جديد بالكرتونة)",
    "nameEnglish": "iPhone XS (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone XS",
    "officialModelCode": "A2097",
    "price": 16500,
    "originalPrice": 17325,
    "discountPercentage": 5,
    "description": "تصميم الأناقة الصرفة بشاشة OLED مقاس 5.8 بوصة وهيكل ستانلس ستيل فائق الفخامة.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 256 جيجا, 512 جيجا.",
    "specs": {
      "المعالج": "Apple A12 Bionic",
      "الشاشة": "5.8 بوصة Super Retina OLED",
      "الكاميرا": "مزدوجة 12MP مع Smart HDR",
      "البطارية": "2658 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي ملكي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 16500,
      "256 جيجا": 18500,
      "512 جيجا": 20500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-XS-64-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 16500,
        "originalPrice": 17325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-64-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 16500,
        "originalPrice": 17325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-64-GO-NEW",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 16500,
        "originalPrice": 17325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-256-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-256-GO-NEW",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 18500,
        "originalPrice": 19425,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-512-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 20500,
        "originalPrice": 21525,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-512-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 20500,
        "originalPrice": 21525,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-512-GO-NEW",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "new",
        "price": 20500,
        "originalPrice": 21525,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone XS",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-xs-used",
    "name": "آبل آيفون إكس إس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone XS (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone XS",
    "officialModelCode": "A2097",
    "price": 10500,
    "originalPrice": 11340,
    "discountPercentage": 7,
    "description": "آيفون XS مستعمل حالة ممتازة، مدمج وسلس في اليد، شاشة أصلية ونقية بدون أي خطوط أو بقع.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A12 Bionic",
      "الشاشة": "5.8 بوصة Super Retina OLED",
      "الكاميرا": "مزدوجة 12MP مع Smart HDR",
      "البطارية": "2658 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      },
      {
        "name": "ذهبي ملكي",
        "nameEnglish": "Gold",
        "hex": "#FCEBD3"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 10500,
      "256 جيجا": 12500,
      "512 جيجا": 14000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-XS-64-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 10500,
        "originalPrice": 11340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-64-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 10500,
        "originalPrice": 11340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-64-GO-USED",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 10500,
        "originalPrice": 11340,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-256-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-256-GO-USED",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-512-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-512-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XS-512-GO-USED",
        "color": {
          "name": "ذهبي ملكي",
          "nameEnglish": "Gold",
          "hex": "#FCEBD3"
        },
        "storage": "512 جيجا",
        "condition": "used",
        "price": 14000,
        "originalPrice": 15120,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone XS",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-xr-new",
    "name": "آبل آيفون إكس آر (جديد بالكرتونة)",
    "nameEnglish": "iPhone XR (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone XR",
    "officialModelCode": "A2105",
    "price": 15500,
    "originalPrice": 16275,
    "discountPercentage": 5,
    "description": "ألوان زاهية مبهجة، بطارية تدوم طوال اليوم، ومعالج A12 Bionic القوي مع مستشعر Face ID.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 128 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A12 Bionic",
      "الشاشة": "6.1 بوصة Liquid Retina HD",
      "الكاميرا": "12MP واسعة مع بورتريه ذكي",
      "البطارية": "2942 مللي أمبير تدوم طويلاً"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#447792"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F3D060"
      },
      {
        "name": "مرجاني",
        "nameEnglish": "Coral",
        "hex": "#EE6C50"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 15500,
      "128 جيجا": 17500,
      "256 جيجا": 19500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-XR-64-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#447792"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F3D060"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-CO-NEW",
        "color": {
          "name": "مرجاني",
          "nameEnglish": "Coral",
          "hex": "#EE6C50"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 15500,
        "originalPrice": 16275,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#447792"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F3D060"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-CO-NEW",
        "color": {
          "name": "مرجاني",
          "nameEnglish": "Coral",
          "hex": "#EE6C50"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "new",
        "price": 17500,
        "originalPrice": 18375,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-BL-NEW",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-WH-NEW",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-BL-NEW",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#447792"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-YE-NEW",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F3D060"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-CO-NEW",
        "color": {
          "name": "مرجاني",
          "nameEnglish": "Coral",
          "hex": "#EE6C50"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-(P-NEW",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 19500,
        "originalPrice": 20475,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone XR",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-xr-used",
    "name": "آبل آيفون إكس آر (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone XR (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone XR",
    "officialModelCode": "A2105",
    "price": 9500,
    "originalPrice": 10260,
    "discountPercentage": 7,
    "description": "آيفون XR مستعمل حالة ممتازة، شاشة أصلية 100%، بطارية ممتازة، من أكثر الهواتف شعبية واعتمادية.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A12 Bionic",
      "الشاشة": "6.1 بوصة Liquid Retina HD",
      "الكاميرا": "12MP واسعة مع بورتريه ذكي",
      "البطارية": "2942 مللي أمبير تدوم طويلاً"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2020"
      },
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#F9F6EF"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#447792"
      },
      {
        "name": "أصفر",
        "nameEnglish": "Yellow",
        "hex": "#F3D060"
      },
      {
        "name": "مرجاني",
        "nameEnglish": "Coral",
        "hex": "#EE6C50"
      },
      {
        "name": "أحمر",
        "nameEnglish": "(PRODUCT)RED",
        "hex": "#BA0C2E"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 9500,
      "128 جيجا": 11000,
      "256 جيجا": 12500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-XR-64-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 9500,
        "originalPrice": 10260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 9500,
        "originalPrice": 10260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#447792"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 9500,
        "originalPrice": 10260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F3D060"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 9500,
        "originalPrice": 10260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-CO-USED",
        "color": {
          "name": "مرجاني",
          "nameEnglish": "Coral",
          "hex": "#EE6C50"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 9500,
        "originalPrice": 10260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-64-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 9500,
        "originalPrice": 10260,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 11000,
        "originalPrice": 11880,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 11000,
        "originalPrice": 11880,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#447792"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 11000,
        "originalPrice": 11880,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F3D060"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 11000,
        "originalPrice": 11880,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-CO-USED",
        "color": {
          "name": "مرجاني",
          "nameEnglish": "Coral",
          "hex": "#EE6C50"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 11000,
        "originalPrice": 11880,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-128-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "128 جيجا",
        "condition": "used",
        "price": 11000,
        "originalPrice": 11880,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-BL-USED",
        "color": {
          "name": "أسود",
          "nameEnglish": "Black",
          "hex": "#1F2020"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-WH-USED",
        "color": {
          "name": "أبيض",
          "nameEnglish": "White",
          "hex": "#F9F6EF"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-BL-USED",
        "color": {
          "name": "أزرق",
          "nameEnglish": "Blue",
          "hex": "#447792"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-YE-USED",
        "color": {
          "name": "أصفر",
          "nameEnglish": "Yellow",
          "hex": "#F3D060"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-CO-USED",
        "color": {
          "name": "مرجاني",
          "nameEnglish": "Coral",
          "hex": "#EE6C50"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-XR-256-(P-USED",
        "color": {
          "name": "أحمر",
          "nameEnglish": "(PRODUCT)RED",
          "hex": "#BA0C2E"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 12500,
        "originalPrice": 13500,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone XR",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-x-new",
    "name": "آبل آيفون إكس (جديد بالكرتونة)",
    "nameEnglish": "iPhone X (Brand New Sealed)",
    "brand": "Apple",
    "category": "iphone",
    "condition": "new",
    "modelFamily": "iPhone X",
    "officialModelCode": "A1901",
    "price": 14500,
    "originalPrice": 15225,
    "discountPercentage": 5,
    "description": "الهاتف التاريخي الذي غير شكل الهواتف الذكية باحتفالية آبل بالذكرى العاشرة للآيفون، شاشة OLED وبصمة وجه.",
    "shortDescription": "جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات 64 جيجا, 256 جيجا.",
    "specs": {
      "المعالج": "Apple A11 Bionic سداسي النواة مع المحرك العصبي Neural Engine",
      "الشاشة": "5.8 بوصة Super Retina OLED بتقنية HDR10 و TrueTone",
      "الكاميرا": "مزدوجة 12MP مع تثبيت بصري مزدوج OIS وتقريب بصري 2x",
      "الأمان": "أول هاتف أطلق ميزة بصمة الوجه Face ID الثورية",
      "الخامات": "شاسيه ستانلس ستيل وظهر زجاجي يدعم الشحن اللاسلكي",
      "البطارية": "2716 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 14500,
      "256 جيجا": 16500
    },
    "variants": [
      {
        "sku": "DS-IPHONE-X-64-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 14500,
        "originalPrice": 15225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-X-64-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "new",
        "price": 14500,
        "originalPrice": 15225,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-X-256-SP-NEW",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 16500,
        "originalPrice": 17325,
        "stock": 5,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-X-256-SI-NEW",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "new",
        "price": 16500,
        "originalPrice": 17325,
        "stock": 5,
        "isAvailable": true
      }
    ],
    "stock": 15,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger",
      "airpods-pro-2-usbc"
    ],
    "tags": [
      "iPhone X",
      "Apple",
      "آيفون",
      "جديد",
      "بالضمان"
    ],
    "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "iphone-x-used",
    "name": "آبل آيفون إكس (كسر زيرو ومستعمل)",
    "nameEnglish": "iPhone X (Pre-Owned / Certified Used)",
    "brand": "Apple",
    "category": "used-iphones",
    "condition": "used",
    "modelFamily": "iPhone X",
    "officialModelCode": "A1901",
    "price": 8500,
    "originalPrice": 9180,
    "discountPercentage": 7,
    "description": "آيفون X مستعمل نظيف جداً، شاشة أصلية سوبر ريتينا، بصمة Face ID تعمل بكفاءة 100%، فحص شامل.",
    "shortDescription": "مستعمل كسر زيرو بحالة الوكالة، صحة بطارية 84%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
    "specs": {
      "المعالج": "Apple A11 Bionic سداسي النواة مع المحرك العصبي Neural Engine",
      "الشاشة": "5.8 بوصة Super Retina OLED بتقنية HDR10 و TrueTone",
      "الكاميرا": "مزدوجة 12MP مع تثبيت بصري مزدوج OIS وتقريب بصري 2x",
      "الأمان": "أول هاتف أطلق ميزة بصمة الوجه Face ID الثورية",
      "الخامات": "شاسيه ستانلس ستيل وظهر زجاجي يدعم الشحن اللاسلكي",
      "البطارية": "2716 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "رمادي فلكي",
        "nameEnglish": "Space Gray",
        "hex": "#4C4B4D"
      },
      {
        "name": "فضي",
        "nameEnglish": "Silver",
        "hex": "#E2E3E4"
      }
    ],
    "storageOptions": [
      "64 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "64 جيجا": 8500,
      "256 جيجا": 10000
    },
    "variants": [
      {
        "sku": "DS-IPHONE-X-64-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 8500,
        "originalPrice": 9180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-X-64-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "64 جيجا",
        "condition": "used",
        "price": 8500,
        "originalPrice": 9180,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-X-256-SP-USED",
        "color": {
          "name": "رمادي فلكي",
          "nameEnglish": "Space Gray",
          "hex": "#4C4B4D"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 10000,
        "originalPrice": 10800,
        "stock": 3,
        "isAvailable": true
      },
      {
        "sku": "DS-IPHONE-X-256-SI-USED",
        "color": {
          "name": "فضي",
          "nameEnglish": "Silver",
          "hex": "#E2E3E4"
        },
        "storage": "256 جيجا",
        "condition": "used",
        "price": 10000,
        "originalPrice": 10800,
        "stock": 3,
        "isAvailable": true
      }
    ],
    "usedDetails": {
      "grade": "Grade B (حالة جيدة جداً)",
      "batteryHealth": 84,
      "isOpened": false,
      "hasReplacedParts": false,
      "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
      "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
      "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
      "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
      "faceIdWorking": true,
      "trueToneWorking": true,
      "accessoriesIncluded": [
        "الكرتونة الأصلية المتطابقة بالسيريال",
        "كابل الشحن الأصلي",
        "شهادة الفحص الفني وضمان دبي ستور"
      ],
      "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 35,
    "compatibleAccessories": [
      "apple-20w-adapter",
      "apple-usbc-woven-cable",
      "apple-magsafe-charger"
    ],
    "tags": [
      "iPhone X",
      "Apple",
      "آيفون",
      "مستعمل",
      "كسر زيرو",
      "بالضمان"
    ],
    "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-20w-adapter",
    "name": "شاحن آبل الأصلي 20 واط USB-C (20W USB-C Power Adapter)",
    "nameEnglish": "Apple 20W USB-C Power Adapter",
    "brand": "Apple",
    "category": "chargers",
    "condition": "new",
    "price": 950,
    "originalPrice": 1150,
    "discountPercentage": 17,
    "description": "رأس شاحن آبل الأصلي بقدرة 20 واط بمنفذ USB-C. شحن سريع ومثالي لجميع أجهزة iPhone و iPad، يدعم شحن 50% من بطارية الآيفون في 30 دقيقة فقط مع الحفاظ على عمر وصحة البطارية.",
    "shortDescription": "شاحن آبل أصلي 20W، شحن سريع معتمد من الوكيل الرسمي، يدعم Power Delivery.",
    "specs": {
      "القدرة": "20 واط (20W Fast Charging)",
      "المنفذ": "USB-C بمواصفة Power Delivery (PD 3.0)",
      "كود الموديل الرسمي": "A2305 (القابس البريطاني/المصري ثلاثي الرؤوس)",
      "الأمان": "نظام حماية ذكي ضد ارتفاع التيار وارتفاع درجة الحرارة والشحن الزائد",
      "التوافق": "متوافق مع جميع موديلات iPhone 8 حتى iPhone 16 Pro Max وجميع أجهزة iPad",
      "الضمان": "ضمان محلي معتمد لمدة عام كامل"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض كلاسيكي",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 45,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 5.0,
    "reviewCount": 210,
    "compatibility": [
      "جميع أجهزة آيفون من iPhone 8 حتى iPhone 16 Pro Max",
      "iPad",
      "Apple Watch"
    ],
    "tags": [
      "Apple",
      "شاحن",
      "20W",
      "أصلي",
      "USB-C",
      "شحن سريع"
    ],
    "priceSource": "موزعو آبل المعتمدون في مصر (Tradeline / B.TECH)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان سنة معتمد من الوكيل الرسمي",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-30w-adapter",
    "name": "شاحن آبل الأصلي 30 واط USB-C (30W USB-C Power Adapter)",
    "nameEnglish": "Apple 30W USB-C Power Adapter",
    "brand": "Apple",
    "category": "chargers",
    "condition": "new",
    "price": 1650,
    "originalPrice": 1850,
    "discountPercentage": 11,
    "description": "محول طاقة USB-C أصلي من آبل بقدرة 30 واط، يتيح شحناً فائق السرعة لهواتف iPhone 16 Pro Max و iPad Pro و MacBook Air في المنزل والمكتب وأثناء التنقل.",
    "shortDescription": "شاحن آبل أصلي 30W، شحن سريع للغاية لموديلات البرو ماكس والآيباد والماك بوك.",
    "specs": {
      "القدرة": "30 واط (30W)",
      "المنفذ": "USB-C",
      "كود الموديل": "A2164",
      "الشحن السريع": "يدعم أقصى سرعة شحن ممكنة لهواتف iPhone 16 Pro و Pro Max (حتى 27-30 واط)"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 25,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewCount": 85,
    "compatibility": [
      "iPhone 16 Pro Max",
      "iPhone 15 Pro Max",
      "iPhone 14 Pro Max",
      "iPad Air",
      "iPad Pro",
      "MacBook Air"
    ],
    "tags": [
      "Apple",
      "شاحن",
      "30W",
      "أصلي"
    ],
    "priceSource": "الموزع المعتمد Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان سنة معتمد",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-35w-dual-adapter",
    "name": "شاحن آبل الأصلي المزدوج 35 واط (35W Dual USB-C Compact Adapter)",
    "nameEnglish": "Apple 35W Dual USB-C Port Compact Power Adapter",
    "brand": "Apple",
    "category": "chargers",
    "condition": "new",
    "price": 2450,
    "originalPrice": 2750,
    "discountPercentage": 11,
    "description": "شاحن آبل المزدوج الفاخر بقدرة 35 واط مع منفذي USB-C يمكنك من شحن جهازين في نفس الوقت (مثلاً iPhone و Apple Watch أو AirPods) بحجم صغير وقوابس قابلة للطي.",
    "shortDescription": "شاحن آبل أصلي بمنفذين USB-C لشحن جهازين معاً بقدرة 35W.",
    "specs": {
      "القدرة": "35 واط موزعة بذكاء (35W Dynamic Power Sharing)",
      "المنافذ": "منفذين Dual USB-C",
      "الموديل": "A2579"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 18,
    "isAvailable": true,
    "isFeatured": false,
    "rating": 4.9,
    "reviewCount": 42,
    "tags": [
      "Apple",
      "شاحن مزدوج",
      "Dual USB-C"
    ],
    "priceSource": "الموزع المعتمد B.TECH / Tradeline",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-70w-adapter",
    "name": "شاحن آبل الأصلي 70 واط USB-C (70W USB-C Power Adapter)",
    "nameEnglish": "Apple 70W USB-C Power Adapter",
    "brand": "Apple",
    "category": "chargers",
    "condition": "new",
    "price": 3200,
    "originalPrice": 3600,
    "discountPercentage": 11,
    "description": "محول طاقة قوي بقدرة 70 واط يشحن الأجهزة المتعطشة للطاقة بأقصى سرعة ممكنة ويدعم الشحن فائق السرعة لـ MacBook Pro وجميع هواتف آيفون الحديثة.",
    "shortDescription": "شاحن آبل بقدرة 70 واط لأعلى سرعة شحن.",
    "specs": {
      "القدرة": "70W",
      "المنفذ": "USB-C",
      "الموديل": "A2743"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 12,
    "isAvailable": true,
    "rating": 4.8,
    "reviewCount": 24,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-usbc-woven-cable-1m",
    "name": "كابل آبل الأصلي المجدول USB-C إلى USB-C (1 متر - 60W)",
    "nameEnglish": "Apple 60W USB-C Woven Charge Cable (1m)",
    "brand": "Apple",
    "category": "cables",
    "condition": "new",
    "price": 850,
    "originalPrice": 990,
    "discountPercentage": 14,
    "description": "كابل آبل المجدول الأصلي المقاوم للقطع والاهتراء بطول 1 متر. متوافق تماماً مع جميع هواتف iPhone 16 و iPhone 15 و iPad و Mac، ينقل الطاقة والبيانات بكفاءة فائقة.",
    "shortDescription": "كابل أصلي قماش مجدول من آبل Type-C إلى Type-C طول 1 متر.",
    "specs": {
      "الطول": "1 متر (1m)",
      "الخامة": "نسيج مجدول فائق المتانة ضد القطع والتشابك",
      "القدرة المدعومة": "حتى 60 واط (60W Charge)",
      "المنافذ": "USB-C لكلا الطرفين",
      "التوافق": "سلسلة iPhone 16 كاملة، سلسلة iPhone 15 كاملة، iPad، MacBook"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض مجدول",
        "nameEnglish": "White Woven",
        "hex": "#F4F5F7"
      }
    ],
    "stock": 60,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewCount": 178,
    "priceSource": "Tradeline / Raya Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-usbc-woven-cable-2m",
    "name": "كابل آبل الأصلي المجدول USB-C إلى USB-C (2 متر - 240W)",
    "nameEnglish": "Apple 240W USB-C Woven Charge Cable (2m)",
    "brand": "Apple",
    "category": "cables",
    "condition": "new",
    "price": 1250,
    "originalPrice": 1450,
    "discountPercentage": 14,
    "description": "كابل آبل المجدول الطويل 2 متر بقدرة هائلة تصل حتى 240 واط، يدعم أحدث معايير الشحن السريع PD 3.1 لجميع هواتف الآيفون وأجهزة الماك بوك.",
    "shortDescription": "كابل آبل مجدول 2 متر بقدرة 240W، متانة فائقة.",
    "specs": {
      "الطول": "2 متر",
      "القدرة": "240 واط (240W)",
      "الخامة": "مجدول"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض مجدول",
        "nameEnglish": "White",
        "hex": "#F4F5F7"
      }
    ],
    "stock": 35,
    "isAvailable": true,
    "rating": 5.0,
    "reviewCount": 92,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-usbc-lightning-cable-1m",
    "name": "كابل آبل الأصلي USB-C إلى لايتنينج (1 متر)",
    "nameEnglish": "Apple USB-C to Lightning Cable (1m)",
    "brand": "Apple",
    "category": "cables",
    "condition": "new",
    "price": 850,
    "originalPrice": 990,
    "discountPercentage": 14,
    "description": "كابل آبل الأصلي المعتمد للشحن السريع لهواتف iPhone 14 وما قبله حتى iPhone 8، يدعم الشحن السريع مع شواحن 20 واط ونقل البيانات والمزامنة مع أجهزة الكمبيوتر.",
    "shortDescription": "كابل آبل أصلي Type-C إلى لايتنينج 1 متر للشحن السريع.",
    "specs": {
      "الطول": "1 متر",
      "المنافذ": "USB-C إلى Lightning",
      "الشحن السريع": "يدعم شحن 50% في 30 دقيقة لموديلات آيفون 14 و 13 و 12 و 11 و X",
      "الشهادة": "Apple MFi Original Certified"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 70,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewCount": 310,
    "priceSource": "B.TECH / Tradeline",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-usbc-lightning-cable-2m",
    "name": "كابل آبل الأصلي USB-C إلى لايتنينج (2 متر)",
    "nameEnglish": "Apple USB-C to Lightning Cable (2m)",
    "brand": "Apple",
    "category": "cables",
    "condition": "new",
    "price": 1150,
    "originalPrice": 1350,
    "discountPercentage": 15,
    "description": "نسخة الكابل الأصلي الطويلة 2 متر لسهولة الحركة والجلوس أثناء الشحن السريع بدون تقييد.",
    "shortDescription": "كابل آبل أصلي Type-C إلى لايتنينج بطول 2 متر.",
    "specs": {
      "الطول": "2 متر",
      "المنافذ": "USB-C إلى Lightning"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 30,
    "isAvailable": true,
    "rating": 4.8,
    "reviewCount": 65,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-lightning-to-usb-cable-1m",
    "name": "كابل آبل الأصلي Lightning إلى USB-A العادي (1 متر)",
    "nameEnglish": "Apple Lightning to USB Cable (1m)",
    "brand": "Apple",
    "category": "cables",
    "condition": "new",
    "price": 650,
    "originalPrice": 750,
    "discountPercentage": 13,
    "description": "كابل آبل التقليدي بمنفذ USB العادي لتوصيل أجهزة الآيفون القديمة بشواحن السيارات والمنافذ المكتبية والكمبيوتر.",
    "shortDescription": "كابل آبل كلاسيكي USB-A إلى Lightning بطول 1 متر.",
    "specs": {
      "الطول": "1 متر",
      "المنافذ": "USB-A إلى Lightning"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 25,
    "isAvailable": true,
    "rating": 4.7,
    "reviewCount": 115,
    "priceSource": "سوق الموزعين المعتمدين في مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-magsafe-charger",
    "name": "شاحن آبل ماج سيف اللاسلكي الأصلي (MagSafe Charger)",
    "nameEnglish": "Apple MagSafe Charger (1m)",
    "brand": "Apple",
    "category": "chargers",
    "condition": "new",
    "price": 1950,
    "originalPrice": 2250,
    "discountPercentage": 13,
    "description": "شاحن آبل ماج سيف اللاسلكي المغناطيسي الأصلي. يلتصق بدقة فائقة بظهر هواتف iPhone 16 و 15 و 14 و 13 و 12 عبر المغناطيس الداخلي ليوفر شحناً لاسلكياً سريعاً بقوة تصل حتى 25 واط مع حماية كاملة للبطارية.",
    "shortDescription": "شاحن مغناطيسي أصلي ماج سيف من آبل، شحن لاسلكي حتى 25W.",
    "specs": {
      "القدرة": "حتى 25 واط مع هواتف iPhone 16 و حتى 15 واط لموديلات iPhone 12 إلى 15",
      "التوصيل": "مغناطيس نيووديميوم مدمج يضمن المحاذاة المثالية للشحن",
      "السلك": "سلك قماشي مجدول فائق المتانة متصل بمنفذ Type-C",
      "التوافق": "سلسلة iPhone 12 و 13 و 14 و 15 و 16، وعلب سماعات AirPods اللاسلكية"
    },
    "images": [
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "فضي وأبيض",
        "nameEnglish": "Silver/White",
        "hex": "#E3E4E5"
      }
    ],
    "stock": 35,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewCount": 145,
    "priceSource": "Tradeline / B.TECH Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-magsafe-battery-pack",
    "name": "باور بانك آبل ماج سيف الأصلي (Apple MagSafe Battery Pack)",
    "nameEnglish": "Apple MagSafe Battery Pack",
    "brand": "Apple",
    "category": "accessories",
    "condition": "new",
    "price": 3850,
    "originalPrice": 4300,
    "discountPercentage": 10,
    "description": "بطارية ماج سيف اللاسلكية الأصلية من آبل. تلتصق مغناطيسياً بظهر الآيفون مباشرة دون كابلات لتوفر شحناً آمناً وذكياً متكاملاً مع مؤشر بطارية iOS على الشاشة وقفل الشاشة.",
    "shortDescription": "باور بانك مغناطيسي أصلي ماج سيف من آبل مدمج وخفيف الوزن.",
    "specs": {
      "التوصيل": "ماج سيف مغناطيسي مدمج",
      "التكامل": "يظهر نسبة الشحن في ويدجت البطارية بنظام iOS",
      "الشحن العكسي": "يمكن شحن الباور بانك والآيفون معاً عند توصيل كابل الشاحن"
    },
    "images": [
      "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض مات",
        "nameEnglish": "White",
        "hex": "#F4F5F7"
      }
    ],
    "stock": 14,
    "isAvailable": true,
    "rating": 4.8,
    "reviewCount": 58,
    "priceSource": "موزعو آبل في مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-magsafe-wallet",
    "name": "محفظة آبل ماج سيف الأصلية بخاصية Find My (MagSafe Wallet)",
    "nameEnglish": "Apple FineWoven MagSafe Wallet with Find My",
    "brand": "Apple",
    "category": "accessories",
    "condition": "new",
    "price": 2850,
    "originalPrice": 3200,
    "discountPercentage": 11,
    "description": "محفظة كروت أصلية من آبل بخامة فاين ووفن المتطورة ومغناطيس قوي جداً. تتسع لـ 3 كروت ائتمانية وتدعم ميزة العثور على المحفظة Find My لتنبيهك بآخر موقع انفصلت فيه عن الهاتف.",
    "shortDescription": "محفظة كروت مغناطيسية ماج سيف مع دعم Find My للتتبع.",
    "specs": {
      "الخامة": "FineWoven متينة ناعمة وصديقة للبيئة",
      "الميزة": "تدعم تطبيق تحديد الموقع Find My عند الانفصال",
      "السعة": "تتسع لثلاث بطاقات بنكية مع حماية من مسح الشرائط الممغنطة"
    },
    "images": [
      "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود كلاسيكي",
        "nameEnglish": "Black",
        "hex": "#1F2022"
      },
      {
        "name": "أزرق محيطي",
        "nameEnglish": "Pacific Blue",
        "hex": "#274257"
      },
      {
        "name": "رمادي داكن",
        "nameEnglish": "Taupe",
        "hex": "#8C827A"
      }
    ],
    "stock": 20,
    "isAvailable": true,
    "rating": 4.8,
    "reviewCount": 46,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-earpods-usbc",
    "name": "سماعة آبل إيربودز السلكية الأصلية بمنفذ USB-C (Apple EarPods USB-C)",
    "nameEnglish": "Apple EarPods with USB-C Connector",
    "brand": "Apple",
    "category": "earbuds",
    "condition": "new",
    "price": 950,
    "originalPrice": 1100,
    "discountPercentage": 14,
    "description": "سماعة آبل السلكية الأصلية الشهيرة بمنفذ Type-C المباشر. صوت نقي وعالي الجودة يدعم الصوت عالي الدقة Lossless Audio، مع ميكروفون نقي جداً للمكالمات وأزرار تحكم في الصوت والرد.",
    "shortDescription": "سماعة آبل سلكية أصلية Type-C مع مايك مكالمات استثنائي وصوت Lossless.",
    "specs": {
      "المنفذ": "USB-C مخصص لسلسلة iPhone 16 و 15 وأجهزة الآيباد والماك",
      "الصوت": "صوت عالي الدقة Lossless Audio نقي",
      "الميكروفون": "ميكروفون مدمج نقي جداً لعزل الضوضاء أثناء المكالمات الصوتية وتسجيل الفويس نوتس"
    },
    "images": [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 80,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 4.9,
    "reviewCount": 380,
    "priceSource": "B.TECH / Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-earpods-lightning",
    "name": "سماعة آبل إيربودز السلكية الأصلية بمنفذ Lightning (Apple EarPods Lightning)",
    "nameEnglish": "Apple EarPods with Lightning Connector",
    "brand": "Apple",
    "category": "earbuds",
    "condition": "new",
    "price": 850,
    "originalPrice": 990,
    "discountPercentage": 14,
    "description": "سماعة آبل السلكية الأصلية بمنفذ لايتنينج لهواتف iPhone 14 و 13 و 12 و 11 وسلسلة X. أفضل جودة مايك مكالمات بصوت طبيعي بدون تأخير.",
    "shortDescription": "سماعة آبل سلكية أصلية لايتنينج مع مايك مكالمات نقي.",
    "specs": {
      "المنفذ": "Lightning",
      "الميكروفون": "مدمج مع أزرار تحكم"
    },
    "images": [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 65,
    "isAvailable": true,
    "rating": 4.8,
    "reviewCount": 240,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "airpods-pro-2-usbc",
    "name": "سماعة آبل إيربودز برو 2 الأصلية بمنفذ USB-C (AirPods Pro 2 USB-C)",
    "nameEnglish": "Apple AirPods Pro (2nd generation) with MagSafe Case (USB-C)",
    "brand": "Apple",
    "category": "earbuds",
    "condition": "new",
    "price": 10500,
    "originalPrice": 12000,
    "discountPercentage": 12,
    "description": "قمة الصوتيات من آبل مع معالج H2 المتطور. عزل ضوضاء نشط أقوى بمرتين، نمط شفافية الصوت المتكيف، صوت مكاني مخصص يحيط بك مع تتبع الرأس، وعلبة شحن MagSafe بمنفذ USB-C وسماعة مدمجة للعثور عليها.",
    "shortDescription": "سماعة آبل برو 2 أصلية Type-C مع أقوى عزل ضوضاء ANC وبطارية تصل حتى 30 ساعة.",
    "specs": {
      "المعالج": "شريحة Apple H2 للصوت وشريحة U1 في العلبة للتتبع الدقيق",
      "العزل": "عزل ضوضاء نشط مضاعف (Active Noise Cancellation) ونمط الشفافية التكيفية",
      "الصوت": "صوت مكاني مخصص Spatial Audio مع تتبع ديناميكي للرأس",
      "مقاومة الماء": "معيار IP54 لمقاومة العرق والماء للسماعات والعلبة",
      "الشحن": "علبة MagSafe تدعم منفذ USB-C والشحن اللاسلكي وشاحن Apple Watch",
      "البطارية": "حتى 6 ساعات استماع متواصل و30 ساعة مع علبة الشحن"
    },
    "images": [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 25,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 5.0,
    "reviewCount": 412,
    "tags": [
      "Apple",
      "AirPods Pro",
      "USB-C",
      "عزل ضوضاء",
      "أصلي"
    ],
    "priceSource": "الموزعون المعتمدون في مصر (Tradeline / B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان سنة معتمد من الوكيل الرسمي",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "airpods-4-anc",
    "name": "سماعة آبل إيربودز 4 بخاصية عزل الضوضاء النشط (AirPods 4 with ANC)",
    "nameEnglish": "Apple AirPods 4 with Active Noise Cancellation",
    "brand": "Apple",
    "category": "earbuds",
    "condition": "new",
    "price": 8500,
    "originalPrice": 9500,
    "discountPercentage": 11,
    "description": "الجيل الجديد كلياً من سماعات آبل بتصميم مفتوح ومريح للغاية، ولأول مرة مع ميزة عزل الضوضاء النشط والشفافية والصوت المتكيف، مع علبة شحن لاسلكية فائقة الصغر بمنفذ USB-C وسماعة Find My.",
    "shortDescription": "سماعة إيربودز 4 الجديدة كلياً بعزل الضوضاء النشط وتصميم مريح بدون جلد.",
    "specs": {
      "المعالج": "شريحة Apple H2",
      "الميزة": "أول سماعة بتصميم مفتوح تدعم Active Noise Cancellation والصوت التكيفي",
      "العلبة": "أصغر علبة شحن في تاريخ AirPods مع شحن لاسلكي ومنفذ USB-C",
      "البطارية": "حتى 30 ساعة مع علبة الشحن"
    },
    "images": [
      "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أبيض",
        "nameEnglish": "White",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 30,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 98,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "airpods-max-usbc",
    "name": "سماعة الرأس الفاخرة آبل إيربودز ماكس USB-C (AirPods Max USB-C)",
    "nameEnglish": "Apple AirPods Max with USB-C",
    "brand": "Apple",
    "category": "earbuds",
    "condition": "new",
    "price": 28500,
    "originalPrice": 32000,
    "discountPercentage": 11,
    "description": "أعلى قمة في نقاء الصوت اللاسلكي الفاخر. وسائد أذن مصممة صوتياً بإتقان، هيكل ألومنيوم أنيق مع تاج رقمي Digital Crown للتحكم، عزل ضوضاء استثنائي ومنفذ شحن USB-C الجديد.",
    "shortDescription": "سماعة الرأس الأيقونية الفاخرة من آبل بمنفذ Type-C وخامات ألومنيوم.",
    "specs": {
      "المعالج": "شريحتي Apple H1 مزدوجة لمعالجة الصوت الحسابي",
      "الخامات": "ألومنيوم مؤكسد، قوس رأس شبكي جيد التهوية، ستانلس ستيل",
      "الشحن": "منفذ USB-C",
      "البطارية": "20 ساعة استماع متواصل مع تفعيل عزل الضوضاء النشط والصوت المكاني"
    },
    "images": [
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "سماء الليل",
        "nameEnglish": "Midnight",
        "hex": "#1F2022"
      },
      {
        "name": "ضوء النجوم",
        "nameEnglish": "Starlight",
        "hex": "#FAF7F2"
      },
      {
        "name": "أزرق",
        "nameEnglish": "Blue",
        "hex": "#4C6B8B"
      },
      {
        "name": "برتقالي",
        "nameEnglish": "Orange",
        "hex": "#D96C43"
      },
      {
        "name": "أرجواني",
        "nameEnglish": "Purple",
        "hex": "#8C7B9E"
      }
    ],
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "rating": 5.0,
    "reviewCount": 64,
    "priceSource": "Tradeline / B.TECH Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-iphone-16-silicone-case",
    "name": "جراب آبل الأصلي سيليكون ماج سيف لآيفون 16 / 16 برو (Apple Silicone Case)",
    "nameEnglish": "iPhone 16 / 16 Pro Silicone Case with MagSafe",
    "brand": "Apple",
    "category": "cases",
    "condition": "new",
    "price": 2450,
    "originalPrice": 2800,
    "discountPercentage": 12,
    "description": "جراب آبل السيليكون الأصلي مع ماج سيف. ملمس ناعم كالحرير من الخارج مع بطانة داخلية ناعمة من الألياف الدقيقة تحمي ظهر الهاتف بالكامل، مع فتحة مخصصة لزر التحكم في الكاميرا Camera Control الجديد.",
    "shortDescription": "جراب سيليكون أصلي من آبل يدعم ماج سيف وزر الكاميرا الجديد.",
    "specs": {
      "الخامة": "سيليكون فائق النعومة وبطانة مايكروفايبر داخلية",
      "الميزة": "يدعم مغناطيس MagSafe ويوفر حماية متكاملة للشاشة وعدسات الكاميرا"
    },
    "images": [
      "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أزرق رمادي",
        "nameEnglish": "Denim",
        "hex": "#47596B"
      },
      {
        "name": "أخضر بحري",
        "nameEnglish": "Lake Green",
        "hex": "#486B63"
      },
      {
        "name": "رمادي فاتح",
        "nameEnglish": "Stone Gray",
        "hex": "#A29E9A"
      },
      {
        "name": "أسود فخم",
        "nameEnglish": "Black",
        "hex": "#1F2022"
      }
    ],
    "stock": 40,
    "isAvailable": true,
    "rating": 4.9,
    "reviewCount": 110,
    "priceSource": "Tradeline Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "apple-iphone-15-silicone-case",
    "name": "جراب آبل الأصلي سيليكون ماج سيف لآيفون 15 / 15 برو (Apple Silicone Case)",
    "nameEnglish": "iPhone 15 / 15 Pro Silicone Case with MagSafe",
    "brand": "Apple",
    "category": "cases",
    "condition": "new",
    "price": 2150,
    "originalPrice": 2500,
    "discountPercentage": 14,
    "description": "جراب سيليكون أصلي ماج سيف لهواتف iPhone 15 و 15 Pro مع بطانة ألياف دقيقة وحماية قوية من السقطات.",
    "shortDescription": "جراب سيليكون أصلي ماج سيف لسلسلة آيفون 15.",
    "specs": {
      "الخامة": "سيليكون أصلي وبطانة مايكروفايبر",
      "الميزة": "MagSafe مدمج"
    },
    "images": [
      "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "nameEnglish": "Black",
        "hex": "#1F2022"
      },
      {
        "name": "أزرق عاصف",
        "nameEnglish": "Storm Blue",
        "hex": "#3A4D5C"
      },
      {
        "name": "طين فخاري",
        "nameEnglish": "Clay",
        "hex": "#9B8A80"
      }
    ],
    "stock": 35,
    "isAvailable": true,
    "rating": 4.8,
    "reviewCount": 85,
    "priceSource": "B.TECH Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2026-11-20T10:00:00.000Z"
  },
  {
    "id": "samsung-s25-ultra",
    "name": "سامسونج جالاكسي S25 ألترا (Galaxy S25 Ultra 5G)",
    "nameEnglish": "Samsung Galaxy S25 Ultra 5G",
    "brand": "Samsung",
    "category": "samsung",
    "condition": "new",
    "price": 74900,
    "originalPrice": 79900,
    "discountPercentage": 6,
    "description": "وحش سامسونج الجديد كلياً. شاشة جبارة مسطحة مانعة للانعكاس، كاميرا 200 ميجابكسل فائقة الدقة، قلم S Pen مدمج، ومعالج Snapdragon 8 Elite المخصص للجالاكسي.",
    "shortDescription": "معالج سنابدراجون 8 Elite، كاميرا 200MP، قلم S Pen، ذكاء اصطناعي.",
    "specs": {
      "الشاشة": "6.9 بوصة Dynamic AMOLED 2X بتردد 1-120Hz وسطوع 3000 شمعة",
      "المعالج": "Snapdragon 8 Elite for Galaxy",
      "الكاميرا": "200MP أساسية + 50MP بيريسكوب 5x + 50MP زاوية واسعة",
      "القلم": "S Pen مدمج بالبلوتوث وإيماءات هوائية",
      "البطارية": "5000 مللي أمبير مع شحن فائق السرعة 45W"
    },
    "images": [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم فضي أزرق",
        "hex": "#95A3B3"
      },
      {
        "name": "تيتانيوم رمادي",
        "hex": "#7E7F83"
      },
      {
        "name": "تيتانيوم أسود",
        "hex": "#2B2B2B"
      }
    ],
    "storageOptions": [
      "256 جيجا",
      "512 جيجا",
      "1 تيرا"
    ],
    "storagePricing": {
      "256 جيجا": 74900,
      "512 جيجا": 82000,
      "1 تيرا": 91000
    },
    "stock": 8,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 31,
    "compatibleAccessories": [
      "samsung-45w-charger",
      "galaxy-buds-3-pro",
      "galaxy-watch-7-ultra"
    ],
    "tags": [
      "samsung",
      "flagship",
      "spen"
    ],
    "priceSource": "الوكيل الرسمي سامسونج مصر (B.TECH / Raya)",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان سنة معتمد من سامسونج مصر",
    "createdAt": "2026-02-10T00:00:00Z"
  },
  {
    "id": "samsung-s24-ultra",
    "name": "سامسونج جالاكسي S24 ألترا (Galaxy S24 Ultra)",
    "nameEnglish": "Samsung Galaxy S24 Ultra",
    "brand": "Samsung",
    "category": "samsung",
    "condition": "new",
    "price": 58500,
    "originalPrice": 65000,
    "discountPercentage": 10,
    "description": "هيكل متين من التيتانيوم مع شاشة مسطحة مريحة للعين، كاميرا 200 ميجابكسل، وكل ميزات Galaxy AI للترجمة والبحث الفوري وتعديل الصور.",
    "shortDescription": "شاشة مسطحة، تيتانيوم، كاميرا 200MP، قلم S Pen.",
    "specs": {
      "الشاشة": "6.8 بوصة Dynamic AMOLED 2X بتردد 120Hz",
      "المعالج": "Snapdragon 8 Gen 3 for Galaxy",
      "الكاميرا": "200MP + 50MP 5x + 12MP + 10MP",
      "البطارية": "5000 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم رمادي",
        "hex": "#787676"
      },
      {
        "name": "تيتانيوم أسود",
        "hex": "#222222"
      }
    ],
    "storageOptions": [
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "256 جيجا": 58500,
      "512 جيجا": 65000
    },
    "stock": 10,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 54,
    "compatibleAccessories": [
      "samsung-45w-charger",
      "galaxy-buds-3-pro"
    ],
    "tags": [
      "samsung",
      "deal"
    ],
    "priceSource": "سوق الموزعين المعتمدين في مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان سنة معتمد من سامسونج مصر",
    "createdAt": "2025-08-01T00:00:00Z"
  },
  {
    "id": "samsung-a55-5g",
    "name": "سامسونج جالاكسي A55 5G (Galaxy A55)",
    "nameEnglish": "Samsung Galaxy A55 5G",
    "brand": "Samsung",
    "category": "samsung",
    "condition": "new",
    "price": 18700,
    "originalPrice": 20500,
    "discountPercentage": 9,
    "description": "أفضل موبايل فئة متوسطة بتصميم معدني فخم، كاميرا 50 ميجابكسل بتثبيت بصري OIS، وشاشة أموليد ألوانها روعة مع بطارية تقعد يومين.",
    "shortDescription": "إطار معدني، شاشة 120Hz Super AMOLED، كاميرا 50MP مع مانع اهتزاز.",
    "specs": {
      "الشاشة": "6.6 بوصة FHD+ Super AMOLED بتردد 120Hz",
      "المعالج": "Exynos 1480 مع معالج رسومي AMD",
      "الكاميرا": "50MP أساسية OIS + 12MP واسعة + 5MP ماكرو",
      "البطارية": "5000 مللي أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "أزرق ثلجي",
        "hex": "#D2E4EE"
      },
      {
        "name": "كحلي غامق",
        "hex": "#1C2738"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 18700,
      "256 جيجا": 20900
    },
    "stock": 25,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.6,
    "reviewCount": 78,
    "compatibleAccessories": [
      "samsung-45w-charger"
    ],
    "tags": [
      "samsung",
      "bestseller"
    ],
    "priceSource": "رسمي B.TECH مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي سنة",
    "createdAt": "2025-11-01T00:00:00Z"
  },
  {
    "id": "google-pixel-9-pro",
    "name": "جوجل بيكسل 9 برو (Google Pixel 9 Pro)",
    "nameEnglish": "Google Pixel 9 Pro",
    "brand": "Google",
    "category": "smartphones",
    "condition": "new",
    "price": 52000,
    "originalPrice": 56000,
    "discountPercentage": 7,
    "description": "أفضل تجربة أندرويد خام في العالم مع ذكاء اصطناعي Gemini AI المدمج، وكاميرات مذهلة بتطلع صور واقعية جداً مع دعم تحديثات لمدة 7 سنين.",
    "shortDescription": "معالج Tensor G4، ذكاء اصطناعي Gemini، كاميرات احترافية.",
    "specs": {
      "الشاشة": "6.3 بوصة Super Actua LTPO OLED بتردد 1-120Hz",
      "المعالج": "Google Tensor G4 مع شريحة أمان Titan M2",
      "الكاميرا": "50MP عريضة + 48MP زاوية واسعة + 48MP زووم 5x",
      "الرام": "16 جيجا رام للذكاء الاصطناعي"
    },
    "images": [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "أبيض بورسلين",
        "hex": "#F3F1EC"
      },
      {
        "name": "أسود أوبسيديان",
        "hex": "#2D2E30"
      }
    ],
    "storageOptions": [
      "128 جيجا",
      "256 جيجا",
      "512 جيجا"
    ],
    "storagePricing": {
      "128 جيجا": 52000,
      "256 جيجا": 56500,
      "512 جيجا": 62000
    },
    "stock": 7,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 19,
    "tags": [
      "google",
      "pixel"
    ],
    "priceSource": "وارد دبي - متجر دبي ستور",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان متجر دبي ستور 30 يوم استبدال وسنة صيانة",
    "createdAt": "2026-08-15T00:00:00Z"
  },
  {
    "id": "apple-watch-ultra-2",
    "name": "ساعة آبل واتش ألترا 2 (Apple Watch Ultra 2)",
    "nameEnglish": "Apple Watch Ultra 2",
    "brand": "Apple",
    "category": "smartwatches",
    "condition": "new",
    "price": 43500,
    "originalPrice": 46000,
    "discountPercentage": 5,
    "description": "أقوى ساعة ذكية للرياضة والمغامرات والاستخدام اليومي الفخم. هيكل تيتانيوم أسود مطفي 49 مم، سطوع 3000 شمعة، وبطارية تدوم أيام.",
    "shortDescription": "تيتانيوم أسود 49 مم، سطوع 3000 شمعة، مقاومة للماء حتى 100 متر.",
    "specs": {
      "المقاس": "49 مم تيتانيوم",
      "الشاشة": "Retina Always-On بسطوع 3000 شمعة",
      "البطارية": "حتى 36 ساعة استخدام طبيعي و72 ساعة توفير طاقة"
    },
    "images": [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم أسود",
        "hex": "#232323"
      },
      {
        "name": "تيتانيوم طبيعي",
        "hex": "#A8A39D"
      }
    ],
    "stock": 9,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": true,
    "rating": 4.9,
    "reviewCount": 32,
    "tags": [
      "apple-watch",
      "ultra"
    ],
    "priceSource": "تريد لاين Tradeline مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان محلي سنة",
    "createdAt": "2026-09-20T00:00:00Z"
  },
  {
    "id": "apple-watch-series-10",
    "name": "ساعة آبل واتش سيريس 10 (Apple Watch Series 10)",
    "nameEnglish": "Apple Watch Series 10",
    "brand": "Apple",
    "category": "smartwatches",
    "condition": "new",
    "price": 24500,
    "originalPrice": 26500,
    "discountPercentage": 8,
    "description": "أنحف ساعة من آبل مع أكبر شاشة مريحة للقراءة وزوايا رؤية أوسع وشحن سريع 80% في 30 دقيقة بس.",
    "shortDescription": "أنحف ساعة آبل، شاشة واسعة OLED، شحن سريع فائق.",
    "specs": {
      "المقاس": "46 مم ألومنيوم فخم",
      "الشحن": "شحن فائق السرعة حتى 80% في نصف ساعة"
    },
    "images": [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "أسود جيت بلاك",
        "hex": "#0E0E0E"
      },
      {
        "name": "فضي",
        "hex": "#E5E6E8"
      }
    ],
    "stock": 14,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": true,
    "rating": 4.7,
    "reviewCount": 22,
    "tags": [
      "apple-watch"
    ],
    "priceSource": "رسمي بي تك Tradeline",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان دولي ومحلي سنة",
    "createdAt": "2026-09-20T00:00:00Z"
  },
  {
    "id": "galaxy-watch-7-ultra",
    "name": "ساعة سامسونج جالاكسي ووتش ألترا (Galaxy Watch Ultra)",
    "nameEnglish": "Samsung Galaxy Watch Ultra",
    "brand": "Samsung",
    "category": "smartwatches",
    "condition": "new",
    "price": 33500,
    "originalPrice": 36000,
    "discountPercentage": 7,
    "description": "تصميم وسائدي من التيتانيوم ومقاومة للمياه 10ATM، مع نظام تحديد مواقع GPS مزدوج وبطارية تقعد لغاية 100 ساعة في وضع التوفير.",
    "shortDescription": "تيتانيوم متين 47 مم، بطارية ضخمة، مقاومة مياه 10ATM.",
    "specs": {
      "المقاس": "47 مم تيتانيوم درجة 4",
      "الشاشة": "Super AMOLED مع زجاج ياقوتي مقاوم للخدش"
    },
    "images": [
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم رمادي",
        "hex": "#525252"
      },
      {
        "name": "تيتانيوم أبيض",
        "hex": "#EAEAEA"
      }
    ],
    "stock": 6,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": true,
    "rating": 4.8,
    "reviewCount": 17,
    "tags": [
      "samsung-watch"
    ],
    "priceSource": "سامسونج مصر المعتمد",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان سنة معتمد",
    "createdAt": "2026-07-20T00:00:00Z"
  },
  {
    "id": "samsung-45w-charger",
    "name": "شاحن سامسونج أصلي 45 واط مع كابل (Samsung 45W Fast Charger)",
    "nameEnglish": "Samsung 45W Fast Charger with 5A Cable",
    "brand": "Samsung",
    "category": "chargers",
    "condition": "new",
    "price": 1650,
    "originalPrice": 1950,
    "discountPercentage": 15,
    "description": "رأس شاحن سامسونج فائق السرعة Super Fast Charging 2.0 مع كابل تايب سي 5A أصلي بطول 1.8 متر في العلبة.",
    "shortDescription": "شاحن سامسونج 45 واط الأصلي مع كابل 5A قوي في العلبة.",
    "specs": {
      "القدرة": "45 واط بتقنية PPS",
      "الكابل المرفق": "كابل Type-C إلى Type-C تيار 5 أمبير"
    },
    "images": [
      "https://images.unsplash.com/photo-1622445262464-84b1456045b6?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "أسود",
        "hex": "#1A1A1A"
      },
      {
        "name": "أبيض",
        "hex": "#FFFFFF"
      }
    ],
    "stock": 45,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 92,
    "tags": [
      "samsung",
      "charger"
    ],
    "priceSource": "سامسونج مصر المعتمد",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان 6 شهور استبدال فوري",
    "createdAt": "2025-01-01T00:00:00Z"
  },
  {
    "id": "anker-65w-charger",
    "name": "شاحن أنكر برايم 67 واط GaN ثلاثي المنافذ (Anker Prime 67W)",
    "nameEnglish": "Anker Prime 67W GaN Wall Charger",
    "brand": "Anker",
    "category": "chargers",
    "condition": "new",
    "price": 2450,
    "originalPrice": 2850,
    "discountPercentage": 14,
    "description": "شاحن صغير الحجم جبار بتقنية الجاليوم نيتريد GaN، فيه 3 منافذ يشحنوا الآيفون والسامسونج واللاب توب في نفس اللحظة بأمان تام.",
    "shortDescription": "3 منافذ (2x Type-C + 1x USB-A) بقوة 67 واط.",
    "specs": {
      "القدرة": "67 واط تقنية GaNPrime",
      "المنافذ": "2 Type-C + 1 USB-A"
    },
    "images": [
      "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "أسود مطفي",
        "hex": "#222222"
      }
    ],
    "stock": 22,
    "isAvailable": true,
    "isFeatured": true,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 64,
    "tags": [
      "anker",
      "gan"
    ],
    "priceSource": "وكيل أنكر مصر المعتمد",
    "priceUpdatedAt": "نوفمبر 2026",
    "officialWarranty": "ضمان 18 شهر استبدال",
    "createdAt": "2025-06-01T00:00:00Z"
  },
  {
    "id": "spigen-ultra-hybrid-case",
    "name": "جراب سبيجن ألترا هايبرد شفاف (Spigen Ultra Hybrid)",
    "nameEnglish": "Spigen Ultra Hybrid Crystal Clear Case",
    "brand": "Spigen",
    "category": "cases",
    "condition": "new",
    "price": 1250,
    "originalPrice": 1450,
    "discountPercentage": 14,
    "description": "جراب شفاف تماماً يظهر لون موبايلك الأصلي مع وسائد هوائية Air Cushion في الأركان لحماية التليفون من الصدمات والوقعات الشديدة.",
    "shortDescription": "شفاف مقاوم للاصفرار مع حماية أركان معتمدة ضد الصدمات.",
    "specs": {
      "الخامة": "ظهر بولي كربونات صلب مع جوانب TPU مرنة",
      "الحماية": "معتمدة ضد السقوط العسكري"
    },
    "images": [
      "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "شفاف كريستال",
        "hex": "#F0F4F8"
      }
    ],
    "stock": 40,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.8,
    "reviewCount": 52,
    "tags": [
      "spigen",
      "case"
    ],
    "priceSource": "المستورد المعتمد Spigen Egypt",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2025-05-10T00:00:00Z"
  },
  {
    "id": "glass-screen-protector-16",
    "name": "اسكرينة سبيجن EZ FIT زجاجية 9H حبتين (Spigen EZ Fit 2-Pack)",
    "nameEnglish": "Spigen EZ Fit 9H Tempered Glass (2-Pack)",
    "brand": "Spigen",
    "category": "protection",
    "condition": "new",
    "price": 850,
    "originalPrice": 1050,
    "discountPercentage": 19,
    "description": "اسكرينة زجاج مقوى 9H بتيجي مع إطار محاذاة أوتوماتيكي بتركبها بنفسك في 10 ثواني من غير أي فقاعات هواء وبتحمي الشاشة من الكسر والخدوش.",
    "shortDescription": "علبة فيها اسكرينتين مع قالب تركيب سهل وسريع بدون فقاعات.",
    "specs": {
      "الصلابة": "زجاج مقوى 9H عالي الشفافية",
      "المحتوى": "2 اسكرينة + قالب تركيب سهل + عدة تنظيف"
    },
    "images": [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "شفافية عالية HD",
        "hex": "#E8F4F8"
      }
    ],
    "stock": 50,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.9,
    "reviewCount": 88,
    "tags": [
      "screen-protector"
    ],
    "priceSource": "مستورد سبيجن مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2025-01-01T00:00:00Z"
  },
  {
    "id": "camera-lens-protector",
    "name": "حماية عدسات الكاميرا زجاج ياقوتي (Sapphire Lens Protector)",
    "nameEnglish": "Individual Sapphire Camera Lens Protector",
    "brand": "Other",
    "category": "protection",
    "condition": "new",
    "price": 450,
    "originalPrice": 550,
    "discountPercentage": 18,
    "description": "حلقات معدنية مع زجاج ياقوتي لحماية كل عدسة كاميرا لوحدها من غير ما تأثر نهائياً على جودة التصوير أو الفلاش بالليل.",
    "shortDescription": "حماية فردية للعدسات مقاومة للخدش والتصوير الليلي.",
    "specs": {
      "المادة": "زجاج ياقوتي مع إطار تيتانيوم",
      "الوضوح": "نفاذية ضوء 99.9%"
    },
    "images": [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80"
    ],
    "colors": [
      {
        "name": "تيتانيوم أسود",
        "hex": "#222222"
      },
      {
        "name": "تيتانيوم طبيعي",
        "hex": "#9E9993"
      }
    ],
    "stock": 65,
    "isAvailable": true,
    "isFeatured": false,
    "isNewArrival": false,
    "rating": 4.7,
    "reviewCount": 41,
    "tags": [
      "protection"
    ],
    "priceSource": "سوق إكسسوارات المحمول مصر",
    "priceUpdatedAt": "نوفمبر 2026",
    "createdAt": "2025-03-01T00:00:00Z"
  }
];
