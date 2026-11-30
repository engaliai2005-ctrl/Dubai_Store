import json
import os

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)

with open(os.path.join(PROJECT_DIR, 'lib', 'iphone-data.json'), encoding='utf-8') as f:
    iphones = json.load(f)

with open(os.path.join(PROJECT_DIR, 'lib', 'accessories-data.json'), encoding='utf-8') as f:
    accessories = json.load(f)

# Non-iPhone and non-duplicate products from current catalog to preserve
non_iphone_catalog = [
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
            { "name": "تيتانيوم فضي أزرق", "hex": "#95A3B3" },
            { "name": "تيتانيوم رمادي", "hex": "#7E7F83" },
            { "name": "تيتانيوم أسود", "hex": "#2B2B2B" }
        ],
        "storageOptions": ["256 جيجا", "512 جيجا", "1 تيرا"],
        "storagePricing": { "256 جيجا": 74900, "512 جيجا": 82000, "1 تيرا": 91000 },
        "stock": 8,
        "isAvailable": True,
        "isFeatured": True,
        "isNewArrival": True,
        "rating": 4.9,
        "reviewCount": 31,
        "compatibleAccessories": ["samsung-45w-charger", "galaxy-buds-3-pro", "galaxy-watch-7-ultra"],
        "tags": ["samsung", "flagship", "spen"],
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
            { "name": "تيتانيوم رمادي", "hex": "#787676" },
            { "name": "تيتانيوم أسود", "hex": "#222222" }
        ],
        "storageOptions": ["256 جيجا", "512 جيجا"],
        "storagePricing": { "256 جيجا": 58500, "512 جيجا": 65000 },
        "stock": 10,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": False,
        "rating": 4.8,
        "reviewCount": 54,
        "compatibleAccessories": ["samsung-45w-charger", "galaxy-buds-3-pro"],
        "tags": ["samsung", "deal"],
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
            { "name": "أزرق ثلجي", "hex": "#D2E4EE" },
            { "name": "كحلي غامق", "hex": "#1C2738" }
        ],
        "storageOptions": ["128 جيجا", "256 جيجا"],
        "storagePricing": { "128 جيجا": 18700, "256 جيجا": 20900 },
        "stock": 25,
        "isAvailable": True,
        "isFeatured": True,
        "isNewArrival": False,
        "rating": 4.6,
        "reviewCount": 78,
        "compatibleAccessories": ["samsung-45w-charger"],
        "tags": ["samsung", "bestseller"],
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
            { "name": "أبيض بورسلين", "hex": "#F3F1EC" },
            { "name": "أسود أوبسيديان", "hex": "#2D2E30" }
        ],
        "storageOptions": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "storagePricing": { "128 جيجا": 52000, "256 جيجا": 56500, "512 جيجا": 62000 },
        "stock": 7,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": True,
        "rating": 4.8,
        "reviewCount": 19,
        "tags": ["google", "pixel"],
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
            { "name": "تيتانيوم أسود", "hex": "#232323" },
            { "name": "تيتانيوم طبيعي", "hex": "#A8A39D" }
        ],
        "stock": 9,
        "isAvailable": True,
        "isFeatured": True,
        "isNewArrival": True,
        "rating": 4.9,
        "reviewCount": 32,
        "tags": ["apple-watch", "ultra"],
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
            { "name": "أسود جيت بلاك", "hex": "#0E0E0E" },
            { "name": "فضي", "hex": "#E5E6E8" }
        ],
        "stock": 14,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": True,
        "rating": 4.7,
        "reviewCount": 22,
        "tags": ["apple-watch"],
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
            { "name": "تيتانيوم رمادي", "hex": "#525252" },
            { "name": "تيتانيوم أبيض", "hex": "#EAEAEA" }
        ],
        "stock": 6,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": True,
        "rating": 4.8,
        "reviewCount": 17,
        "tags": ["samsung-watch"],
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
            { "name": "أسود", "hex": "#1A1A1A" },
            { "name": "أبيض", "hex": "#FFFFFF" }
        ],
        "stock": 45,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": False,
        "rating": 4.8,
        "reviewCount": 92,
        "tags": ["samsung", "charger"],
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
            { "name": "أسود مطفي", "hex": "#222222" }
        ],
        "stock": 22,
        "isAvailable": True,
        "isFeatured": True,
        "isNewArrival": False,
        "rating": 4.9,
        "reviewCount": 64,
        "tags": ["anker", "gan"],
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
            { "name": "شفاف كريستال", "hex": "#F0F4F8" }
        ],
        "stock": 40,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": False,
        "rating": 4.8,
        "reviewCount": 52,
        "tags": ["spigen", "case"],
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
            { "name": "شفافية عالية HD", "hex": "#E8F4F8" }
        ],
        "stock": 50,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": False,
        "rating": 4.9,
        "reviewCount": 88,
        "tags": ["screen-protector"],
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
            { "name": "تيتانيوم أسود", "hex": "#222222" },
            { "name": "تيتانيوم طبيعي", "hex": "#9E9993" }
        ],
        "stock": 65,
        "isAvailable": True,
        "isFeatured": False,
        "isNewArrival": False,
        "rating": 4.7,
        "reviewCount": 41,
        "tags": ["protection"],
        "priceSource": "سوق إكسسوارات المحمول مصر",
        "priceUpdatedAt": "نوفمبر 2026",
        "createdAt": "2025-03-01T00:00:00Z"
    }
]

# Merge all
all_products = []
seen_ids = set()

# 1. First add all iPhones (58 items: 29 New, 29 Used)
for p in iphones:
    if p['id'] not in seen_ids:
        all_products.append(p)
        seen_ids.add(p['id'])

# 2. Add all official Apple Accessories (19 items)
for p in accessories:
    if p['id'] not in seen_ids:
        all_products.append(p)
        seen_ids.add(p['id'])

# 3. Add other curated products (Samsung, Watches, Protection)
for p in non_iphone_catalog:
    if p['id'] not in seen_ids:
        all_products.append(p)
        seen_ids.add(p['id'])

print(f"Total merged products: {len(all_products)}")

# Calculate category item counts
cat_counts = {}
for p in all_products:
    c = p.get('category', 'accessories')
    cat_counts[c] = cat_counts.get(c, 0) + 1

categories = [
    {
        "id": "iphone",
        "name": "آبل آيفون جديد",
        "nameEnglish": "New iPhones",
        "description": "أجهزة آبل آيفون جديدة بالكرتونة بتغليف المصنع بضمان محلي معتمد سنتين وبأفضل سعر في مصر.",
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        "badge": "جديد زيرو بالضمان",
        "itemCount": cat_counts.get("iphone", 29)
    },
    {
        "id": "used-iphones",
        "name": "آيفون كسر زيرو ومستعمل",
        "nameEnglish": "Pre-Owned iPhones",
        "description": "أجهزة آيفون مستعملة كسر زيرو بحالة الوكالة Grade A+، مفحوصة بدقة مع بطاريات أصلية وضمان استبدال 30 يوم من دبي ستور.",
        "image": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
        "badge": "فحص فني معتمد",
        "itemCount": cat_counts.get("used-iphones", 29)
    },
    {
        "id": "chargers",
        "name": "شواحن آبل ومعتمدة",
        "nameEnglish": "Original Chargers",
        "description": "رؤوس شواحن آبل الأصلية المعتمدة 20W و30W و35W و70W وشواحن معتمدة آمنة على البطارية.",
        "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
        "badge": "أصلي 100%",
        "itemCount": cat_counts.get("chargers", 7)
    },
    {
        "id": "cables",
        "name": "كابلات ووصلات أصلية",
        "nameEnglish": "Cables & Connectors",
        "description": "كابلات آبل المجدولة USB-C ووصلات لايتنينج الأصلية المعتمدة ضد القطع وسرعة شحن فائقة.",
        "image": "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80",
        "badge": "معتمد من آبل",
        "itemCount": cat_counts.get("cables", 5)
    },
    {
        "id": "accessories",
        "name": "ماج سيف وإكسسوارات",
        "nameEnglish": "MagSafe & Accessories",
        "description": "شواحن ماج سيف، باور بانك آبل، محافظ جلدية ذكية Find My، وحوامل هواتف أصلية.",
        "image": "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=800&q=80",
        "badge": "MagSafe أصلي",
        "itemCount": cat_counts.get("accessories", 2)
    },
    {
        "id": "earbuds",
        "name": "إيربودز وسماعات",
        "nameEnglish": "AirPods & Audio",
        "description": "سماعات آبل إيربودز 4، برو 2، وماكس الأصلية مع عزل ضوضاء فعال وسماعات EarPods السلكية.",
        "image": "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=800&q=80",
        "badge": "صوت استوديو",
        "itemCount": cat_counts.get("earbuds", 5)
    },
    {
        "id": "samsung",
        "name": "سامسونج جالاكسي",
        "nameEnglish": "Samsung Galaxy",
        "description": "سلسلة جالاكسي S25 وS24 ألترا مع قلم S Pen وميزات ذكاء اصطناعي Galaxy AI.",
        "image": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=800&q=80",
        "badge": "Galaxy AI",
        "itemCount": cat_counts.get("samsung", 3)
    },
    {
        "id": "smartwatches",
        "name": "ساعات سمارت",
        "nameEnglish": "Smart Watches",
        "description": "ساعات آبل واتش ألترا وسلسلة جالاكسي ووتش لمتابعة صحتك وتمارينك اليومية.",
        "image": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
        "badge": "صحتك ولياقتك",
        "itemCount": cat_counts.get("smartwatches", 3)
    },
    {
        "id": "cases",
        "name": "جرابات وكفرات",
        "nameEnglish": "Cases & Covers",
        "description": "جرابات آبل سيليكون الأصلية ماج سيف وجرابات سبيجن المضادة للصدمات لحماية هاتفك بأناقة.",
        "image": "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=800&q=80",
        "badge": "أناقة وحماية",
        "itemCount": cat_counts.get("cases", 3)
    },
    {
        "id": "protection",
        "name": "اسكرينات وحماية",
        "nameEnglish": "Screen Protection",
        "description": "اسكرينات حماية زجاجية 9H مع قوالب تركيب سريعة وحماية عدسات الكاميرا زجاج ياقوتي.",
        "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
        "badge": "حماية كاملة",
        "itemCount": cat_counts.get("protection", 2)
    },
    {
        "id": "smartphones",
        "name": "موبايلات تانية",
        "nameEnglish": "Other Smartphones",
        "description": "موبايلات فلاجشيب ومميزة من جوجل بيكسل وشاومي بأعلى أداء وأفضل كاميرات.",
        "image": "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80",
        "badge": "فلاجشيب",
        "itemCount": cat_counts.get("smartphones", 1)
    }
]

# Write to lib/seed-data.ts as valid TypeScript
ts_content = f'''import {{ Category, Product }} from "./types";

export const INITIAL_CATEGORIES: Category[] = {json.dumps(categories, ensure_ascii=False, indent=2)};

export const INITIAL_PRODUCTS: Product[] = {json.dumps(all_products, ensure_ascii=False, indent=2)};
'''

with open(os.path.join(PROJECT_DIR, 'lib', 'seed-data.ts'), 'w', encoding='utf-8') as f:
    f.write(ts_content)

print(f"Successfully generated lib/seed-data.ts with {len(all_products)} products and {len(categories)} categories!")
