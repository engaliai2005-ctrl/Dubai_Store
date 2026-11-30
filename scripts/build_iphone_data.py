import json
import os

# Complete 29 iPhone models from iPhone X to iPhone 16 Pro Max
IPHONE_MODELS_DEF = [
    {
        "family": "iPhone 16",
        "name_ar": "آبل آيفون 16 برو ماكس",
        "name_en": "iPhone 16 Pro Max",
        "slug": "iphone-16-pro-max",
        "code": "A3296",
        "storages": ["256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"256 جيجا": 74500, "512 جيجا": 82000, "1 تيرا": 89500},
        "prices_used": {"256 جيجا": 66000, "512 جيجا": 73000, "1 تيرا": 79500},
        "colors": [
            {"name": "تيتانيوم صحراوي", "nameEnglish": "Desert Titanium", "hex": "#C5B39B"},
            {"name": "تيتانيوم طبيعي", "nameEnglish": "Natural Titanium", "hex": "#9F988F"},
            {"name": "تيتانيوم أبيض", "nameEnglish": "White Titanium", "hex": "#F0F1F2"},
            {"name": "تيتانيوم أسود", "nameEnglish": "Black Titanium", "hex": "#36383B"}
        ],
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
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
        "desc_new": "الهاتف الأقوى والأكبر في تاريخ آبل. شاشة عملاقة 6.9 بوصة مع أنحف حواف في أي جهاز ذكي، معالج A18 Pro الخارق، ونظام كاميرات 48 ميجابكسل المتطور مع تقريب بصري 5x وزر التحكم بالكاميرا الجديد كلياً.",
        "desc_used": "جهاز آيفون 16 برو ماكس كسر زيرو استخدام أسابيع قليلة، بحالة المصنع تماماً 100% بدون أي خدش، بطارية 98-100% مع كامل ملحقات الكرتونة الأصلية وضمان تجربة معتمد من دبي ستور."
    },
    {
        "family": "iPhone 16",
        "name_ar": "آبل آيفون 16 برو",
        "name_en": "iPhone 16 Pro",
        "slug": "iphone-16-pro",
        "code": "A3293",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"128 جيجا": 63500, "256 جيجا": 68500, "512 جيجا": 75500, "1 تيرا": 82500},
        "prices_used": {"128 جيجا": 55000, "256 جيجا": 59500, "512 جيجا": 65500, "1 تيرا": 71500},
        "colors": [
            {"name": "تيتانيوم صحراوي", "nameEnglish": "Desert Titanium", "hex": "#C5B39B"},
            {"name": "تيتانيوم طبيعي", "nameEnglish": "Natural Titanium", "hex": "#9F988F"},
            {"name": "تيتانيوم أبيض", "nameEnglish": "White Titanium", "hex": "#F0F1F2"},
            {"name": "تيتانيوم أسود", "nameEnglish": "Black Titanium", "hex": "#36383B"}
        ],
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A18 Pro سداسي النواة",
            "الشاشة": "6.3 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion",
            "الكاميرا الخلفية": "48MP رئيسية + 48MP زاوية واسعة + 12MP تليفوتو 5x بصري",
            "البطارية": "3582 مللي أمبير تدوم حتى 27 ساعة فيديو",
            "الخامات": "تيتانيوم الدرجة 5 ودرع سيراميك جيل ثاني",
            "الميزات": "Camera Control، زر الإجراءات، Apple Intelligence، USB 3 بسرعة 10Gbps"
        },
        "desc_new": "الحجم المثالي مع قوة البرو الكاملة. شاشة 6.3 بوصة مع كاميرا 5x تليفوتو ومعالج A18 Pro التيتانيوم.",
        "desc_used": "آيفون 16 برو بحالة استثنائية كسر زيرو، خالي من أي أثر استخدام، فحص كامل وشامل بضمان دبي ستور."
    },
    {
        "family": "iPhone 16",
        "name_ar": "آبل آيفون 16 بلس",
        "name_en": "iPhone 16 Plus",
        "slug": "iphone-16-plus",
        "code": "A3290",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 52500, "256 جيجا": 57500, "512 جيجا": 63500},
        "prices_used": {"128 جيجا": 45000, "256 جيجا": 49500, "512 جيجا": 54500},
        "colors": [
            {"name": "أزرق بحري", "nameEnglish": "Ultramarine", "hex": "#5E73A3"},
            {"name": "أخضر تركواز", "nameEnglish": "Teal", "hex": "#98CCD3"},
            {"name": "وردي", "nameEnglish": "Pink", "hex": "#E7A2B0"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F2F3F5"},
            {"name": "أسود", "nameEnglish": "Black", "hex": "#3C3F40"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A18 سداسي النواة",
            "الشاشة": "6.7 بوصة Super Retina XDR OLED مع جزيرة تفاعلية Dynamic Island",
            "الكاميرا الخلفية": "نظام ثنائي 48MP Fusion مع 2x تقريب بصري + 12MP واسعة جداً مع تصوير ماكرو",
            "البطارية": "4674 مللي أمبير (بطارية عملاقة تدوم يومين من الاستخدام العادي)",
            "الميزات": "Camera Control، زر الإجراءات، Apple Intelligence، ألوان ملونة جديدة مشبعة"
        },
        "desc_new": "شاشة كبيرة 6.7 بوصة وبطارية عملاقة هي الأطول عمراً في فئتها مع معالج A18 وألوان زاهية مذهلة.",
        "desc_used": "آيفون 16 بلس مستعمل حالة ممتازة كالجديد، بطارية قوية جداً 97-100%، بالكرتونة والملحقات."
    },
    {
        "family": "iPhone 16",
        "name_ar": "آبل آيفون 16",
        "name_en": "iPhone 16",
        "slug": "iphone-16",
        "code": "A3287",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 46500, "256 جيجا": 51500, "512 جيجا": 57500},
        "prices_used": {"128 جيجا": 39500, "256 جيجا": 44000, "512 جيجا": 49000},
        "colors": [
            {"name": "أزرق بحري", "nameEnglish": "Ultramarine", "hex": "#5E73A3"},
            {"name": "أخضر تركواز", "nameEnglish": "Teal", "hex": "#98CCD3"},
            {"name": "وردي", "nameEnglish": "Pink", "hex": "#E7A2B0"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F2F3F5"},
            {"name": "أسود", "nameEnglish": "Black", "hex": "#3C3F40"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A18 سداسي النواة بتكنولوجيا 3nm",
            "الشاشة": "6.1 بوصة Super Retina XDR OLED بدقة 2556×1179 مع Dynamic Island",
            "الكاميرا الخلفية": "48MP Fusion تدعم تقريب 2x بدون فقدان الجودة + 12MP Ultra Wide ماكرو",
            "البطارية": "3561 مللي أمبير تدوم حتى 22 ساعة فيديو",
            "الميزات": "Camera Control اللمسي، زر الإجراءات السريع، ألوان منفوخة بالزجاج الخلفي"
        },
        "desc_new": "الجيل الجديد كلياً من آيفون. معالج A18 المتطور، زر التحكم بالكاميرا وزر الإجراءات، وتصميم ألوان خلاب.",
        "desc_used": "آيفون 16 كسر زيرو خالي من الخدوش، مفحوص فحصاً دقيقاً 100% بضمان دبي ستور المعتمد."
    },
    {
        "family": "iPhone 15",
        "name_ar": "آبل آيفون 15 برو ماكس",
        "name_en": "iPhone 15 Pro Max",
        "slug": "iphone-15-pro-max",
        "code": "A3106",
        "storages": ["256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"256 جيجا": 58500, "512 جيجا": 65000, "1 تيرا": 72000},
        "prices_used": {"256 جيجا": 48000, "512 جيجا": 53500, "1 تيرا": 59000},
        "colors": [
            {"name": "تيتانيوم طبيعي", "nameEnglish": "Natural Titanium", "hex": "#9C958C"},
            {"name": "تيتانيوم أزرق", "nameEnglish": "Blue Titanium", "hex": "#2F3843"},
            {"name": "تيتانيوم أبيض", "nameEnglish": "White Titanium", "hex": "#E3E4E5"},
            {"name": "تيتانيوم أسود", "nameEnglish": "Black Titanium", "hex": "#3B3B3D"}
        ],
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A17 Pro (3 نانومتر) الأول من نوعه لألعاب الكونسول",
            "الشاشة": "6.7 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion وشاشة دائمة",
            "الكاميرا الخلفية": "48MP رئيسية + 12MP زاوية واسعة + 12MP تليفوتو بتصميم المنشور الرباعي 5x زووم",
            "منفذ الشحن": "USB-C متوافق مع سرعة USB 3 فائقة السرعة 10Gbps",
            "الخامات": "شاسيه تيتانيوم مصقول فائق الخفة والصلابة مع حواف دائرية مريحة",
            "البطارية": "4422 مللي أمبير تدوم حتى 29 ساعة تشغيل فيديو"
        },
        "desc_new": "أول آيفون بهيكل التيتانيوم الخفيف ومنفذ USB-C ومعالج A17 Pro الجبار وكاميرا تقريب 5x بصري.",
        "desc_used": "آيفون 15 برو ماكس مستعمل حالة كسر زيرو Grade A+، بطارية ممتازة 89-94%، أصلي بالكامل بدون أي صيانة."
    },
    {
        "family": "iPhone 15",
        "name_ar": "آبل آيفون 15 برو",
        "name_en": "iPhone 15 Pro",
        "slug": "iphone-15-pro",
        "code": "A3102",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"128 جيجا": 51500, "256 جيجا": 56000, "512 جيجا": 62000, "1 تيرا": 68000},
        "prices_used": {"128 جيجا": 42000, "256 جيجا": 46000, "512 جيجا": 51000, "1 تيرا": 56000},
        "colors": [
            {"name": "تيتانيوم طبيعي", "nameEnglish": "Natural Titanium", "hex": "#9C958C"},
            {"name": "تيتانيوم أزرق", "nameEnglish": "Blue Titanium", "hex": "#2F3843"},
            {"name": "تيتانيوم أبيض", "nameEnglish": "White Titanium", "hex": "#E3E4E5"},
            {"name": "تيتانيوم أسود", "nameEnglish": "Black Titanium", "hex": "#3B3B3D"}
        ],
        "image": "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A17 Pro (3 نانومتر)",
            "الشاشة": "6.1 بوصة Super Retina XDR OLED بتردد 120Hz ProMotion",
            "الكاميرا الخلفية": "48MP رئيسية + 12MP زاوية واسعة + 12MP تليفوتو 3x زووم",
            "منفذ الشحن": "USB-C USB 3",
            "الخامات": "شاسيه تيتانيوم من الدرجة الخامسة وزر الإجراءات Action Button",
            "البطارية": "3274 مللي أمبير"
        },
        "desc_new": "أداء البرو الخارق في حجم مريح 6.1 بوصة مع التيتانيوم ومنفذ USB-C وزر الإجراءات.",
        "desc_used": "آيفون 15 برو مستعمل بحالة الوكالة، لم يدخل صيانة ولم يفتح نهائياً، أداء بطارية ممتاز."
    },
    {
        "family": "iPhone 15",
        "name_ar": "آبل آيفون 15 بلس",
        "name_en": "iPhone 15 Plus",
        "slug": "iphone-15-plus",
        "code": "A3094",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 42500, "256 جيجا": 47000, "512 جيجا": 52500},
        "prices_used": {"128 جيجا": 34500, "256 جيجا": 38000, "512 جيجا": 42500},
        "colors": [
            {"name": "وردي", "nameEnglish": "Pink", "hex": "#F4D7DB"},
            {"name": "أصفر", "nameEnglish": "Yellow", "hex": "#F5E8C8"},
            {"name": "أخضر", "nameEnglish": "Green", "hex": "#D2E4D6"},
            {"name": "أزرق", "nameEnglish": "Blue", "hex": "#D4E0E6"},
            {"name": "أسود", "nameEnglish": "Black", "hex": "#35393B"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A16 Bionic سداسي النواة",
            "الشاشة": "6.7 بوصة Super Retina XDR OLED مع Dynamic Island",
            "الكاميرا": "48MP رئيسية مع 2x Optical Telephoto + 12MP واسعة",
            "الشحن": "منفذ عالمي USB-C",
            "البطارية": "4383 مللي أمبير (بطارية أسطورية تدوم طويلاً)"
        },
        "desc_new": "شاشة كبيرة ومنفذ Type-C وكاميرا 48MP وجزيرة تفاعلية، مع أطول بطارية ممكنة في هواتف آيفون 15.",
        "desc_used": "آيفون 15 بلس مستعمل بحالة ممتازة كسر زيرو، بطارية 90%+، بضمان تجربة واستبدال من المتجر."
    },
    {
        "family": "iPhone 15",
        "name_ar": "آبل آيفون 15",
        "name_en": "iPhone 15",
        "slug": "iphone-15",
        "code": "A3090",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 38500, "256 جيجا": 43000, "512 جيجا": 48500},
        "prices_used": {"128 جيجا": 31000, "256 جيجا": 34500, "512 جيجا": 38500},
        "colors": [
            {"name": "وردي", "nameEnglish": "Pink", "hex": "#F4D7DB"},
            {"name": "أصفر", "nameEnglish": "Yellow", "hex": "#F5E8C8"},
            {"name": "أخضر", "nameEnglish": "Green", "hex": "#D2E4D6"},
            {"name": "أزرق", "nameEnglish": "Blue", "hex": "#D4E0E6"},
            {"name": "أسود", "nameEnglish": "Black", "hex": "#35393B"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A16 Bionic",
            "الشاشة": "6.1 بوصة Super Retina XDR مع Dynamic Island بسطوع يصل إلى 2000 شمعة",
            "الكاميرا": "48MP رئيسية فائقة الوضوح + 12MP Ultra Wide",
            "الشحن": "منفذ USB-C العالمي",
            "الخامات": "ظهر زجاجي مدمج بالألوان بتصميم مات غير لامع مريح في اليد"
        },
        "desc_new": "قفزة نوعية في هواتف آيفون الأساسية. كاميرا 48MP، جزيرة تفاعلية Dynamic Island، ومنفذ Type-C الأحدث.",
        "desc_used": "آيفون 15 مستعمل نظيف جداً، لم يفتح ولم يسبق له أي صيانة، كامل الوظائف والملحقات."
    },
    {
        "family": "iPhone 14",
        "name_ar": "آبل آيفون 14 برو ماكس",
        "name_en": "iPhone 14 Pro Max",
        "slug": "iphone-14-pro-max",
        "code": "A2894",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"128 جيجا": 48000, "256 جيجا": 52500, "512 جيجا": 58000, "1 تيرا": 63500},
        "prices_used": {"128 جيجا": 38500, "256 جيجا": 42000, "512 جيجا": 46500, "1 تيرا": 51000},
        "colors": [
            {"name": "بنفسجي غامق", "nameEnglish": "Deep Purple", "hex": "#4E4453"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#F4E8CE"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#F1F2ED"},
            {"name": "أسود فلكي", "nameEnglish": "Space Black", "hex": "#1D1D1F"}
        ],
        "image": "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A16 Bionic",
            "الشاشة": "6.7 بوصة ProMotion 120Hz مع الجزيرة التفاعلية وشاشة Always-On",
            "الكاميرا": "48MP رئيسية بفتحة f/1.78 + 12MP واسعة + 12MP تليفوتو 3x",
            "البطارية": "4323 مللي أمبير",
            "الخامات": "ستانلس ستيل ودرع سيراميك"
        },
        "desc_new": "أول هاتف أطلق الجزيرة التفاعلية Dynamic Island مع كاميرا 48 ميجابكسل وشاشة ProMotion 120Hz الفائقة.",
        "desc_used": "آيفون 14 برو ماكس مستعمل كسر زيرو، اللون البنفسجي والأسود الفلكي الأكثر طلباً، بطارية 87-92% أصلية."
    },
    {
        "family": "iPhone 14",
        "name_ar": "آبل آيفون 14 برو",
        "name_en": "iPhone 14 Pro",
        "slug": "iphone-14-pro",
        "code": "A2890",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"128 جيجا": 43500, "256 جيجا": 47500, "512 جيجا": 52500, "1 تيرا": 57500},
        "prices_used": {"128 جيجا": 33500, "256 جيجا": 37000, "512 جيجا": 41000, "1 تيرا": 45000},
        "colors": [
            {"name": "بنفسجي غامق", "nameEnglish": "Deep Purple", "hex": "#4E4453"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#F4E8CE"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#F1F2ED"},
            {"name": "أسود فلكي", "nameEnglish": "Space Black", "hex": "#1D1D1F"}
        ],
        "image": "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A16 Bionic",
            "الشاشة": "6.1 بوصة ProMotion 120Hz مع Dynamic Island",
            "الكاميرا": "48MP رئيسية + 12MP واسعة + 12MP تليفوتو 3x",
            "البطارية": "3200 مللي أمبير"
        },
        "desc_new": "حجم مثالي يجمع بين Dynamic Island وكاميرا 48 ميجابكسل ومعالج A16 Bionic القوي.",
        "desc_used": "آيفون 14 برو مستعمل حالة ممتازة، شاشة أصلية مع TrueTone، لم يفتح وجميع القطع وكالة."
    },
    {
        "family": "iPhone 14",
        "name_ar": "آبل آيفون 14 بلس",
        "name_en": "iPhone 14 Plus",
        "slug": "iphone-14-plus",
        "code": "A2886",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 35500, "256 جيجا": 39500, "512 جيجا": 44000},
        "prices_used": {"128 جيجا": 27000, "256 جيجا": 30500, "512 جيجا": 34000},
        "colors": [
            {"name": "أزرق فاتح", "nameEnglish": "Blue", "hex": "#A0B4C8"},
            {"name": "أصفر", "nameEnglish": "Yellow", "hex": "#F9E583"},
            {"name": "أرجواني", "nameEnglish": "Purple", "hex": "#E5DDEA"},
            {"name": "ضوء النجوم", "nameEnglish": "Starlight", "hex": "#FAF7F2"},
            {"name": "سماء الليل", "nameEnglish": "Midnight", "hex": "#1F2022"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic (خماسي الأنوية للرسوميات)",
            "الشاشة": "6.7 بوصة Super Retina XDR OLED",
            "الكاميرا": "نظام مزدوج 12MP مع تقنية Photonic Engine",
            "البطارية": "4323 مللي أمبير"
        },
        "desc_new": "شاشة 6.7 بوصة رائعة وبطارية أسطورية بسعر مناسب لمحبي الشاشات الكبيرة ومشاهدة المحتوى.",
        "desc_used": "آيفون 14 بلس مستعمل حالة ممتازة كسر زيرو، بطارية قوية تفوق 88%، تجربة شاشة كبيرة ممتعة."
    },
    {
        "family": "iPhone 14",
        "name_ar": "آبل آيفون 14",
        "name_en": "iPhone 14",
        "slug": "iphone-14",
        "code": "A2882",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 32500, "256 جيجا": 36500, "512 جيجا": 41000},
        "prices_used": {"128 جيجا": 24500, "256 جيجا": 27500, "512 جيجا": 31000},
        "colors": [
            {"name": "أزرق فاتح", "nameEnglish": "Blue", "hex": "#A0B4C8"},
            {"name": "أصفر", "nameEnglish": "Yellow", "hex": "#F9E583"},
            {"name": "أرجواني", "nameEnglish": "Purple", "hex": "#E5DDEA"},
            {"name": "ضوء النجوم", "nameEnglish": "Starlight", "hex": "#FAF7F2"},
            {"name": "سماء الليل", "nameEnglish": "Midnight", "hex": "#1F2022"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic (5-core GPU)",
            "الشاشة": "6.1 بوصة Super Retina XDR OLED",
            "الكاميرا": "12MP رئيسية بحساس أكبر + 12MP واسعة، نمط الحركة Action mode",
            "البطارية": "3279 مللي أمبير"
        },
        "desc_new": "هاتف آيفون العملي والأكثر انتشاراً مع تقنية كشف الاصطدام وتصوير فيديو فائق الثبات نمط Action Mode.",
        "desc_used": "آيفون 14 مستعمل بحالة الوكالة 100%، جهاز أصلي تماماً لم يخضع لأي صيانة، بطارية ممتازة."
    },
    {
        "family": "iPhone 13",
        "name_ar": "آبل آيفون 13 برو ماكس",
        "name_en": "iPhone 13 Pro Max",
        "slug": "iphone-13-pro-max",
        "code": "A2643",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"128 جيجا": 39500, "256 جيجا": 43000, "512 جيجا": 47500, "1 تيرا": 51500},
        "prices_used": {"128 جيجا": 30500, "256 جيجا": 33500, "512 جيجا": 36500, "1 تيرا": 39500},
        "colors": [
            {"name": "أزرق سييرا", "nameEnglish": "Sierra Blue", "hex": "#9FB8D2"},
            {"name": "أخضر صنوبري", "nameEnglish": "Alpine Green", "hex": "#505D4E"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E3E4E5"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#F9E5C9"},
            {"name": "جرافيت", "nameEnglish": "Graphite", "hex": "#4C4A48"}
        ],
        "image": "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic",
            "الشاشة": "6.7 بوصة ProMotion 120Hz Super Retina XDR",
            "الكاميرا": "ثلاثية 12MP مع تصوير ماكرو وتقريب بصري 3x ونمط سينمائي Cinematic Mode",
            "البطارية": "4352 مللي أمبير (أشهر بطارية أسطورية في آيفون)"
        },
        "desc_new": "أحد أكثر هواتف آيفون مبيعاً وطلباً حتى الآن بفضل شاشة 120Hz وبطاريته الأسطورية الخارقة.",
        "desc_used": "آيفون 13 برو ماكس مستعمل حالة نظيفة جداً، بطارية أصلية 85-89%، شاشة أصلية 120Hz ناعمة وسريعة."
    },
    {
        "family": "iPhone 13",
        "name_ar": "آبل آيفون 13 برو",
        "name_en": "iPhone 13 Pro",
        "slug": "iphone-13-pro",
        "code": "A2638",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"],
        "prices_new": {"128 جيجا": 35500, "256 جيجا": 39000, "512 جيجا": 43000, "1 تيرا": 47000},
        "prices_used": {"128 جيجا": 26500, "256 جيجا": 29500, "512 جيجا": 32500, "1 تيرا": 35500},
        "colors": [
            {"name": "أزرق سييرا", "nameEnglish": "Sierra Blue", "hex": "#9FB8D2"},
            {"name": "أخضر صنوبري", "nameEnglish": "Alpine Green", "hex": "#505D4E"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E3E4E5"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#F9E5C9"},
            {"name": "جرافيت", "nameEnglish": "Graphite", "hex": "#4C4A48"}
        ],
        "image": "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic",
            "الشاشة": "6.1 بوصة ProMotion 120Hz",
            "الكاميرا": "ثلاثية 12MP مع ماكرو و 3x Telephoto",
            "البطارية": "3095 مللي أمبير"
        },
        "desc_new": "تجربة شاشة 120Hz مع ثلاث كاميرات احترافية وتصميم مريح جداً من الستانلس ستيل.",
        "desc_used": "آيفون 13 برو مستعمل نظيف وخالي من أي عيوب، بطارية أصلية وفيس آي دي وتصوير ماكرو يعمل بامتياز."
    },
    {
        "family": "iPhone 13",
        "name_ar": "آبل آيفون 13",
        "name_en": "iPhone 13",
        "slug": "iphone-13",
        "code": "A2633",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 28000, "256 جيجا": 31500, "512 جيجا": 35500},
        "prices_used": {"128 جيجا": 21000, "256 جيجا": 23500, "512 جيجا": 26500},
        "colors": [
            {"name": "ضوء النجوم", "nameEnglish": "Starlight", "hex": "#FAF7F2"},
            {"name": "سماء الليل", "nameEnglish": "Midnight", "hex": "#1F2022"},
            {"name": "أزرق", "nameEnglish": "Blue", "hex": "#274257"},
            {"name": "وردي", "nameEnglish": "Pink", "hex": "#FADDD7"},
            {"name": "أخضر", "nameEnglish": "Green", "hex": "#394C38"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic",
            "الشاشة": "6.1 بوصة Super Retina XDR OLED",
            "الكاميرا": "كاميرات قطرية 12MP مع تثبيت بمستشعر التحريك Sensor-Shift OIS والنمط السينمائي",
            "البطارية": "3240 مللي أمبير"
        },
        "desc_new": "أفضل قيمة مقابل سعر بين هواتف آيفون الحديثة، مع كاميرات قطرية متطورة ونمط سينمائي مذهل.",
        "desc_used": "آيفون 13 مستعمل بحالة الوكالة Grade A+، كسر زيرو خالي من الخدوش، فحص 100% معتمد."
    },
    {
        "family": "iPhone 13",
        "name_ar": "آبل آيفون 13 ميني",
        "name_en": "iPhone 13 mini",
        "slug": "iphone-13-mini",
        "code": "A2628",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 26500, "256 جيجا": 29500, "512 جيجا": 33000},
        "prices_used": {"128 جيجا": 18500, "256 جيجا": 21000, "512 جيجا": 23500},
        "colors": [
            {"name": "ضوء النجوم", "nameEnglish": "Starlight", "hex": "#FAF7F2"},
            {"name": "سماء الليل", "nameEnglish": "Midnight", "hex": "#1F2022"},
            {"name": "أزرق", "nameEnglish": "Blue", "hex": "#274257"},
            {"name": "وردي", "nameEnglish": "Pink", "hex": "#FADDD7"},
            {"name": "أخضر", "nameEnglish": "Green", "hex": "#394C38"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1591337676887-a217a6970a8a?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic",
            "الشاشة": "5.4 بوصة Super Retina XDR OLED",
            "الكاميرا": "مزدوجة 12MP مع نمط سينمائي",
            "البطارية": "2438 مللي أمبير"
        },
        "desc_new": "آخر وأقوى هاتف بحجم ميني مدمج من آبل، أداء A15 الرائد في قبضة يد واحدة خفيفة وأنيقة.",
        "desc_used": "آيفون 13 ميني مستعمل بحالة ممتازة لهواة الحجم الصغير، بطارية أصلية وكامل الملحقات."
    },
    {
        "family": "iPhone 12",
        "name_ar": "آبل آيفون 12 برو ماكس",
        "name_en": "iPhone 12 Pro Max",
        "slug": "iphone-12-pro-max",
        "code": "A2411",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 31500, "256 جيجا": 34500, "512 جيجا": 38000},
        "prices_used": {"128 جيجا": 23000, "256 جيجا": 25500, "512 جيجا": 28500},
        "colors": [
            {"name": "أزرق محيطي", "nameEnglish": "Pacific Blue", "hex": "#2D4B5A"},
            {"name": "جرافيت", "nameEnglish": "Graphite", "hex": "#4C4A48"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E3E4E5"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#F9E5C9"}
        ],
        "image": "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A14 Bionic",
            "الشاشة": "6.7 بوصة Super Retina XDR OLED",
            "الكاميرا": "ثلاثية 12MP + ماسح LiDAR للواقع المعزز وتصوير البورتريه الليلي",
            "الاتصال": "دعم شبكات 5G ومغناطيس MagSafe",
            "البطارية": "3687 مللي أمبير"
        },
        "desc_new": "أول هاتف ماكس يدعم شبكات 5G مع تصميم الحواف المسطحة المربعة الفخمة وكاميرا بحساس تكبير ضخم.",
        "desc_used": "آيفون 12 برو ماكس مستعمل بحالة نظيفة جداً، شاشة أصلية سوبر ريتينا، كاميرات وليفوتو سليم 100%."
    },
    {
        "family": "iPhone 12",
        "name_ar": "آبل آيفون 12 برو",
        "name_en": "iPhone 12 Pro",
        "slug": "iphone-12-pro",
        "code": "A2407",
        "storages": ["128 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"128 جيجا": 28500, "256 جيجا": 31500, "512 جيجا": 35000},
        "prices_used": {"128 جيجا": 20500, "256 جيجا": 23000, "512 جيجا": 25500},
        "colors": [
            {"name": "أزرق محيطي", "nameEnglish": "Pacific Blue", "hex": "#2D4B5A"},
            {"name": "جرافيت", "nameEnglish": "Graphite", "hex": "#4C4A48"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E3E4E5"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#F9E5C9"}
        ],
        "image": "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A14 Bionic",
            "الشاشة": "6.1 بوصة Super Retina XDR OLED",
            "الكاميرا": "ثلاثية 12MP مع مستشعر LiDAR",
            "البطارية": "2815 مللي أمبير"
        },
        "desc_new": "خامة ستانلس ستيل مع زجاج غير لامع ومستشعر LiDAR لتصوير ليلي احترافي ودعم شبكات 5G.",
        "desc_used": "آيفون 12 برو مستعمل حالة ممتازة، جهاز أصلي 100% لم يتم تغيير أي قطعة به مع ضمان المعاينة."
    },
    {
        "family": "iPhone 12",
        "name_ar": "آبل آيفون 12",
        "name_en": "iPhone 12",
        "slug": "iphone-12",
        "code": "A2403",
        "storages": ["64 جيجا", "128 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 24000, "128 جيجا": 26500, "256 جيجا": 29500},
        "prices_used": {"64 جيجا": 16000, "128 جيجا": 18500, "256 جيجا": 21000},
        "colors": [
            {"name": "أزرق داكن", "nameEnglish": "Blue", "hex": "#274257"},
            {"name": "أخضر فاتح", "nameEnglish": "Green", "hex": "#DBF1E5"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F9F6EF"},
            {"name": "أسود", "nameEnglish": "Black", "hex": "#1F2020"},
            {"name": "بنفسجي", "nameEnglish": "Purple", "hex": "#BDB7D9"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A14 Bionic",
            "الشاشة": "6.1 بوصة Super Retina XDR OLED",
            "الكاميرا": "مزدوجة 12MP مع الوضع الليلي على جميع الكاميرات",
            "الاتصال": "5G و MagSafe",
            "البطارية": "2815 مللي أمبير"
        },
        "desc_new": "أول جيل من آيفون يدعم شبكات 5G والشواحن المغناطيسية MagSafe وشاشة OLED كاملة الحواف.",
        "desc_used": "آيفون 12 مستعمل حالة كسر زيرو خالي من الخدوش، متوفر بجميع الألوان والسعات بضمان دبي ستور."
    },
    {
        "family": "iPhone 12",
        "name_ar": "آبل آيفون 12 ميني",
        "name_en": "iPhone 12 mini",
        "slug": "iphone-12-mini",
        "code": "A2399",
        "storages": ["64 جيجا", "128 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 21000, "128 جيجا": 23500, "256 جيجا": 26000},
        "prices_used": {"64 جيجا": 13500, "128 جيجا": 15500, "256 جيجا": 17500},
        "colors": [
            {"name": "أزرق داكن", "nameEnglish": "Blue", "hex": "#274257"},
            {"name": "أخضر فاتح", "nameEnglish": "Green", "hex": "#DBF1E5"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F9F6EF"},
            {"name": "أسود", "nameEnglish": "Black", "hex": "#1F2020"},
            {"name": "بنفسجي", "nameEnglish": "Purple", "hex": "#BDB7D9"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A14 Bionic",
            "الشاشة": "5.4 بوصة Super Retina XDR OLED",
            "الكاميرا": "مزدوجة 12MP",
            "البطارية": "2227 مللي أمبير"
        },
        "desc_new": "هاتف 5G الأصغر والأخف وزناً في العالم، شاشة OLED رائعة في حجم صغير جداً يسهل حمله واستخدامه.",
        "desc_used": "آيفون 12 ميني مستعمل بحالة ممتازة وبسعر اقتصادي مغري جداً لمحبي أجهزة آبل المدمجة."
    },
    {
        "family": "iPhone 11",
        "name_ar": "آبل آيفون 11 برو ماكس",
        "name_en": "iPhone 11 Pro Max",
        "slug": "iphone-11-pro-max",
        "code": "A2218",
        "storages": ["64 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"64 جيجا": 23500, "256 جيجا": 26500, "512 جيجا": 29500},
        "prices_used": {"64 جيجا": 16000, "256 جيجا": 18500, "512 جيجا": 21000},
        "colors": [
            {"name": "أخضر ليلي", "nameEnglish": "Midnight Green", "hex": "#4E5851"},
            {"name": "رمادي فلكي", "nameEnglish": "Space Gray", "hex": "#4C4B4D"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E2E3E4"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#FCEBD3"}
        ],
        "image": "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A13 Bionic",
            "الشاشة": "6.5 بوصة Super Retina XDR OLED",
            "الكاميرا": "ثلاثية 12MP (رئيسية + واسعة جداً + تليفوتو 2x) مع الوضع الليلي",
            "البطارية": "3969 مللي أمبير",
            "الخامات": "ستانلس ستيل وزجاج مصنفر مطفي"
        },
        "desc_new": "أول جهاز أطلق لقب 'Pro' في تاريخ هواتف آيفون، بثلاث كاميرات خلفية مع شاشة Super Retina XDR.",
        "desc_used": "آيفون 11 برو ماكس مستعمل بحالة نظيفة جداً Grade A، لون أخضر ليلي مميز، بطارية ممتازة."
    },
    {
        "family": "iPhone 11",
        "name_ar": "آبل آيفون 11 برو",
        "name_en": "iPhone 11 Pro",
        "slug": "iphone-11-pro",
        "code": "A2215",
        "storages": ["64 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"64 جيجا": 21500, "256 جيجا": 24500, "512 جيجا": 27000},
        "prices_used": {"64 جيجا": 14000, "256 جيجا": 16500, "512 جيجا": 18500},
        "colors": [
            {"name": "أخضر ليلي", "nameEnglish": "Midnight Green", "hex": "#4E5851"},
            {"name": "رمادي فلكي", "nameEnglish": "Space Gray", "hex": "#4C4B4D"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E2E3E4"},
            {"name": "ذهبي", "nameEnglish": "Gold", "hex": "#FCEBD3"}
        ],
        "image": "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A13 Bionic",
            "الشاشة": "5.8 بوصة Super Retina XDR OLED",
            "الكاميرا": "ثلاثية 12MP",
            "البطارية": "3046 مللي أمبير"
        },
        "desc_new": "الحجم المفضل 5.8 بوصة بشاشة OLED فائقة التباين وثلاث كاميرات احترافية.",
        "desc_used": "آيفون 11 برو مستعمل كسر زيرو خالي من الخدوش، فحص فني شامل وضمان استبدال."
    },
    {
        "family": "iPhone 11",
        "name_ar": "آبل آيفون 11",
        "name_en": "iPhone 11",
        "slug": "iphone-11",
        "code": "A2221",
        "storages": ["64 جيجا", "128 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 19500, "128 جيجا": 22000, "256 جيجا": 24500},
        "prices_used": {"64 جيجا": 12000, "128 جيجا": 14000, "256 جيجا": 16000},
        "colors": [
            {"name": "أسود", "nameEnglish": "Black", "hex": "#1F2020"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F9F6EF"},
            {"name": "أخضر نعناعي", "nameEnglish": "Green", "hex": "#AEE1CD"},
            {"name": "أصفر", "nameEnglish": "Yellow", "hex": "#FFE681"},
            {"name": "بنفسجي فاتح", "nameEnglish": "Purple", "hex": "#D1CDDA"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1574755393849-623942496936?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A13 Bionic",
            "الشاشة": "6.1 بوصة Liquid Retina HD LCD",
            "الكاميرا": "مزدوجة 12MP (واسعة + واسعة جداً) مع الوضع الليلي وميزة الصوت المكاني",
            "البطارية": "3110 مللي أمبير"
        },
        "desc_new": "الهاتف الأسطوري الأكثر شهرة واعتمادية، كاميرات ممتازة وبطارية يوم كامل مع معالج A13 Bionic.",
        "desc_used": "آيفون 11 مستعمل حالة ممتازة، شاشة أصلية 100%، بطارية ممتازة، بضمان فحص المحل."
    },
    {
        "family": "iPhone SE",
        "name_ar": "آبل آيفون إس إي (الجيل الثالث)",
        "name_en": "iPhone SE (3rd Gen)",
        "slug": "iphone-se-3rd-gen",
        "code": "A2783",
        "storages": ["64 جيجا", "128 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 18500, "128 جيجا": 21000, "256 جيجا": 23500},
        "prices_used": {"64 جيجا": 12000, "128 جيجا": 14000, "256 جيجا": 16000},
        "colors": [
            {"name": "سماء الليل", "nameEnglish": "Midnight", "hex": "#1F2022"},
            {"name": "ضوء النجوم", "nameEnglish": "Starlight", "hex": "#FAF7F2"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A15 Bionic الخارق",
            "الشاشة": "4.7 بوصة Retina HD مع زر Touch ID الكلاسيكي للبصمة",
            "الكاميرا": "12MP Wide مع معالجة ذكية للصور Smart HDR 4",
            "الاتصال": "دعم شبكات الجيل الخامس 5G",
            "البطارية": "2018 مللي أمبير"
        },
        "desc_new": "أداء معالج A15 الرائد وسرعات 5G في التصميم الكلاسيكي المفضل مع زر البصمة الفعلي Touch ID.",
        "desc_used": "آيفون SE 2022 مستعمل كسر زيرو خفيف جداً، عملي وسريع للغاية بأحدث معالجات آبل."
    },
    {
        "family": "iPhone SE",
        "name_ar": "آبل آيفون إس إي (الجيل الثاني)",
        "name_en": "iPhone SE (2nd Gen)",
        "slug": "iphone-se-2nd-gen",
        "code": "A2275",
        "storages": ["64 جيجا", "128 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 13500, "128 جيجا": 15500, "256 جيجا": 17500},
        "prices_used": {"64 جيجا": 7500, "128 جيجا": 9000, "256 جيجا": 10500},
        "colors": [
            {"name": "أسود", "nameEnglish": "Black", "hex": "#1F2020"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F9F6EF"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A13 Bionic",
            "الشاشة": "4.7 بوصة Retina HD",
            "الكاميرا": "12MP واسعة",
            "البصمة": "Touch ID سريعة",
            "البطارية": "1821 مللي أمبير"
        },
        "desc_new": "أرخص مدخل حقيقي لنظام iOS بأداء قوي من معالج A13 Bionic وخامات زجاجية فاخرة.",
        "desc_used": "آيفون SE 2020 مستعمل اقتصادي بحالة جيدة جداً، ممتاز كهاتف ثانوي أو للأعمال."
    },
    {
        "family": "iPhone XS",
        "name_ar": "آبل آيفون إكس إس ماكس",
        "name_en": "iPhone XS Max",
        "slug": "iphone-xs-max",
        "code": "A2101",
        "storages": ["64 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"64 جيجا": 18500, "256 جيجا": 21000, "512 جيجا": 23500},
        "prices_used": {"64 جيجا": 12500, "256 جيجا": 14500, "512 جيجا": 16500},
        "colors": [
            {"name": "رمادي فلكي", "nameEnglish": "Space Gray", "hex": "#4C4B4D"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E2E3E4"},
            {"name": "ذهبي ملكي", "nameEnglish": "Gold", "hex": "#FCEBD3"}
        ],
        "image": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A12 Bionic",
            "الشاشة": "6.5 بوصة Super Retina OLED بدقة فائقة",
            "الكاميرا": "مزدوجة 12MP مع تقريب بصري 2x",
            "الخامات": "ستانلس ستيل جراحي مطلي بتقنية PVD مع ظهر زجاجي",
            "البطارية": "3174 مللي أمبير"
        },
        "desc_new": "الشاشة العملاقة الأولى في تاريخ شاشات OLED من آبل بهيكل ستانلس ستيل فخم.",
        "desc_used": "آيفون XS ماكس مستعمل حالة نادرة Grade A، شاشة OLED أصلية ساحرة مع خاصية Face ID سريعة."
    },
    {
        "family": "iPhone XS",
        "name_ar": "آبل آيفون إكس إس",
        "name_en": "iPhone XS",
        "slug": "iphone-xs",
        "code": "A2097",
        "storages": ["64 جيجا", "256 جيجا", "512 جيجا"],
        "prices_new": {"64 جيجا": 16500, "256 جيجا": 18500, "512 جيجا": 20500},
        "prices_used": {"64 جيجا": 10500, "256 جيجا": 12500, "512 جيجا": 14000},
        "colors": [
            {"name": "رمادي فلكي", "nameEnglish": "Space Gray", "hex": "#4C4B4D"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E2E3E4"},
            {"name": "ذهبي ملكي", "nameEnglish": "Gold", "hex": "#FCEBD3"}
        ],
        "image": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A12 Bionic",
            "الشاشة": "5.8 بوصة Super Retina OLED",
            "الكاميرا": "مزدوجة 12MP مع Smart HDR",
            "البطارية": "2658 مللي أمبير"
        },
        "desc_new": "تصميم الأناقة الصرفة بشاشة OLED مقاس 5.8 بوصة وهيكل ستانلس ستيل فائق الفخامة.",
        "desc_used": "آيفون XS مستعمل حالة ممتازة، مدمج وسلس في اليد، شاشة أصلية ونقية بدون أي خطوط أو بقع."
    },
    {
        "family": "iPhone XR",
        "name_ar": "آبل آيفون إكس آر",
        "name_en": "iPhone XR",
        "slug": "iphone-xr",
        "code": "A2105",
        "storages": ["64 جيجا", "128 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 15500, "128 جيجا": 17500, "256 جيجا": 19500},
        "prices_used": {"64 جيجا": 9500, "128 جيجا": 11000, "256 جيجا": 12500},
        "colors": [
            {"name": "أسود", "nameEnglish": "Black", "hex": "#1F2020"},
            {"name": "أبيض", "nameEnglish": "White", "hex": "#F9F6EF"},
            {"name": "أزرق", "nameEnglish": "Blue", "hex": "#447792"},
            {"name": "أصفر", "nameEnglish": "Yellow", "hex": "#F3D060"},
            {"name": "مرجاني", "nameEnglish": "Coral", "hex": "#EE6C50"},
            {"name": "أحمر", "nameEnglish": "(PRODUCT)RED", "hex": "#BA0C2E"}
        ],
        "image": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A12 Bionic",
            "الشاشة": "6.1 بوصة Liquid Retina HD",
            "الكاميرا": "12MP واسعة مع بورتريه ذكي",
            "البطارية": "2942 مللي أمبير تدوم طويلاً"
        },
        "desc_new": "ألوان زاهية مبهجة، بطارية تدوم طوال اليوم، ومعالج A12 Bionic القوي مع مستشعر Face ID.",
        "desc_used": "آيفون XR مستعمل حالة ممتازة، شاشة أصلية 100%، بطارية ممتازة، من أكثر الهواتف شعبية واعتمادية."
    },
    {
        "family": "iPhone X",
        "name_ar": "آبل آيفون إكس",
        "name_en": "iPhone X",
        "slug": "iphone-x",
        "code": "A1901",
        "storages": ["64 جيجا", "256 جيجا"],
        "prices_new": {"64 جيجا": 14500, "256 جيجا": 16500},
        "prices_used": {"64 جيجا": 8500, "256 جيجا": 10000},
        "colors": [
            {"name": "رمادي فلكي", "nameEnglish": "Space Gray", "hex": "#4C4B4D"},
            {"name": "فضي", "nameEnglish": "Silver", "hex": "#E2E3E4"}
        ],
        "image": "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=80",
        "specs": {
            "المعالج": "Apple A11 Bionic سداسي النواة مع المحرك العصبي Neural Engine",
            "الشاشة": "5.8 بوصة Super Retina OLED بتقنية HDR10 و TrueTone",
            "الكاميرا": "مزدوجة 12MP مع تثبيت بصري مزدوج OIS وتقريب بصري 2x",
            "الأمان": "أول هاتف أطلق ميزة بصمة الوجه Face ID الثورية",
            "الخامات": "شاسيه ستانلس ستيل وظهر زجاجي يدعم الشحن اللاسلكي",
            "البطارية": "2716 مللي أمبير"
        },
        "desc_new": "الهاتف التاريخي الذي غير شكل الهواتف الذكية باحتفالية آبل بالذكرى العاشرة للآيفون، شاشة OLED وبصمة وجه.",
        "desc_used": "آيفون X مستعمل نظيف جداً، شاشة أصلية سوبر ريتينا، بصمة Face ID تعمل بكفاءة 100%، فحص شامل."
    }
]

# Generate New and Used Product List
def build_iphone_products():
    products = []
    
    for m in IPHONE_MODELS_DEF:
        # 1. NEW VARIANT
        new_variants = []
        for s in m["storages"]:
            p = m["prices_new"][s]
            for c in m["colors"]:
                c_code = c["nameEnglish"].replace(" ", "").upper()[:2]
                s_code = s.split()[0]
                sku = f"DS-{m['slug'].upper()}-{s_code}-{c_code}-NEW"
                new_variants.append({
                    "sku": sku,
                    "color": c,
                    "storage": s,
                    "condition": "new",
                    "price": p,
                    "originalPrice": int(p * 1.05),
                    "stock": 5,
                    "isAvailable": True
                })
        
        base_price_new = min(m["prices_new"].values())
        products.append({
            "id": f"{m['slug']}-new",
            "name": f"{m['name_ar']} (جديد بالكرتونة)",
            "nameEnglish": f"{m['name_en']} (Brand New Sealed)",
            "brand": "Apple",
            "category": "iphone",
            "condition": "new",
            "modelFamily": m["family"],
            "officialModelCode": m["code"],
            "price": base_price_new,
            "originalPrice": int(base_price_new * 1.05),
            "discountPercentage": 5,
            "description": m["desc_new"],
            "shortDescription": f"جديد أصلي 100% متبرشم، بضمان الوكلاء المعتمدين في مصر. سعات {', '.join(m['storages'])}.",
            "specs": m["specs"],
            "images": [m["image"]],
            "colors": m["colors"],
            "storageOptions": m["storages"],
            "storagePricing": m["prices_new"],
            "variants": new_variants,
            "stock": 15,
            "isAvailable": True,
            "isFeatured": "16" in m["slug"] or "15" in m["slug"],
            "isNewArrival": "16" in m["slug"],
            "rating": 4.9,
            "reviewCount": 42 if "16" in m["slug"] else 88,
            "compatibleAccessories": ["apple-20w-adapter", "apple-usbc-woven-cable", "apple-magsafe-charger", "airpods-pro-2-usbc"],
            "tags": [m["family"], "Apple", "آيفون", "جديد", "بالضمان"],
            "priceSource": "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH / Raya)",
            "priceUpdatedAt": "نوفمبر 2026",
            "officialWarranty": "ضمان محلي معتمد لمدة سنتين من تاريخ التفعيل",
            "createdAt": "2026-11-20T10:00:00.000Z"
        })

        # 2. USED VARIANT
        used_variants = []
        for s in m["storages"]:
            p = m["prices_used"][s]
            for c in m["colors"]:
                c_code = c["nameEnglish"].replace(" ", "").upper()[:2]
                s_code = s.split()[0]
                sku = f"DS-{m['slug'].upper()}-{s_code}-{c_code}-USED"
                used_variants.append({
                    "sku": sku,
                    "color": c,
                    "storage": s,
                    "condition": "used",
                    "price": p,
                    "originalPrice": int(p * 1.08),
                    "stock": 3,
                    "isAvailable": True
                })

        base_price_used = min(m["prices_used"].values())
        
        # Estimate battery health depending on generation
        if "16" in m["slug"]:
            batt = 99
            grade = "Grade A+ (كسر زيرو)"
        elif "15" in m["slug"]:
            batt = 93
            grade = "Grade A+ (كسر زيرو)"
        elif "14" in m["slug"]:
            batt = 89
            grade = "Grade A (حالة ممتازة)"
        elif "13" in m["slug"]:
            batt = 87
            grade = "Grade A (حالة ممتازة)"
        elif "12" in m["slug"]:
            batt = 85
            grade = "Grade A (حالة ممتازة)"
        else:
            batt = 84
            grade = "Grade B (حالة جيدة جداً)"

        used_details = {
            "grade": grade,
            "batteryHealth": batt,
            "isOpened": False,
            "hasReplacedParts": False,
            "replacedPartsSummary": "جميع القطع أصلية 100% بتغليف المصنع ولم يتم استبدال الشاشة أو البطارية أو الكاميرات نهائياً.",
            "screenCondition": "شاشة أصلية 100% نقية خالية من أي خدوش أو خطوط أو بقع وتدعم TrueTone بالكامل.",
            "cameraCondition": "عدسات الكاميرا نقية وخالية من الغبار أو الخدوش وجميع أوضاع التصوير والـ 4K والماكرو تعمل بكفاءة تامة.",
            "bodyCondition": "الشاسيه والظهر الزجاجي بحالة الوكالة شبه جديد بدون أي صدمات أو تقشير.",
            "faceIdWorking": True,
            "trueToneWorking": True,
            "accessoriesIncluded": ["الكرتونة الأصلية المتطابقة بالسيريال", "كابل الشحن الأصلي", "شهادة الفحص الفني وضمان دبي ستور"],
            "warrantyDuration": "ضمان فحص وتجربة واستبدال 30 يوماً من متجر دبي ستور"
        }

        products.append({
            "id": f"{m['slug']}-used",
            "name": f"{m['name_ar']} (كسر زيرو ومستعمل)",
            "nameEnglish": f"{m['name_en']} (Pre-Owned / Certified Used)",
            "brand": "Apple",
            "category": "used-iphones",
            "condition": "used",
            "modelFamily": m["family"],
            "officialModelCode": m["code"],
            "price": base_price_used,
            "originalPrice": int(base_price_used * 1.08),
            "discountPercentage": 7,
            "description": m["desc_used"],
            "shortDescription": f"مستعمل كسر زيرو بحالة الوكالة، صحة بطارية {batt}%، مفحوص 100% ولم يسبق فتحه، بضمان 30 يوم من دبي ستور.",
            "specs": m["specs"],
            "images": [m["image"]],
            "colors": m["colors"],
            "storageOptions": m["storages"],
            "storagePricing": m["prices_used"],
            "variants": used_variants,
            "usedDetails": used_details,
            "stock": 8,
            "isAvailable": True,
            "isFeatured": "15" in m["slug"] or "14" in m["slug"] or "13" in m["slug"],
            "isNewArrival": False,
            "rating": 4.8,
            "reviewCount": 35,
            "compatibleAccessories": ["apple-20w-adapter", "apple-usbc-woven-cable", "apple-magsafe-charger"],
            "tags": [m["family"], "Apple", "آيفون", "مستعمل", "كسر زيرو", "بالضمان"],
            "priceSource": "رصد سوق المستعمل المصري المعتمد ومحلات الصاغة والإلكترونيات (سوق السراج ومول البستان)",
            "priceUpdatedAt": "نوفمبر 2026",
            "officialWarranty": "ضمان تجربة واستبدال 30 يوماً معتمد من متجر دبي ستور",
            "createdAt": "2026-11-20T10:00:00.000Z"
        })

    return products

if __name__ == "__main__":
    products = build_iphone_products()
    print(f"Total iPhone products generated: {len(products)} (29 New + 29 Used)")
    out_path = os.path.join(os.path.dirname(__file__), "..", "lib", "iphone-data.json")
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(products, f, ensure_ascii=False, indent=2)
    print(f"Saved to {out_path}")
