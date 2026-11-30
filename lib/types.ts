export type CategoryId =
  | "iphone"
  | "used-iphones"
  | "samsung"
  | "smartphones"
  | "smartwatches"
  | "earbuds"
  | "chargers"
  | "cables"
  | "cases"
  | "protection"
  | "accessories";

export type ProductCondition = "new" | "used";

export interface Category {
  id: CategoryId;
  name: string; // e.g. "آيفون جديد"
  nameArabic?: string;
  nameEnglish?: string;
  description: string;
  image: string;
  badge?: string;
  itemCount?: number;
}

export interface ProductColor {
  name: string; // e.g. "تيتانيوم صحراوي"
  nameEnglish?: string; // e.g. "Desert Titanium"
  hex: string; // e.g. "#C5B39B"
  image?: string; // Color-specific image if available
}

export interface UsedDeviceDetails {
  grade: "Grade A+ (كسر زيرو)" | "Grade A (حالة ممتازة)" | "Grade B (حالة جيدة جداً)";
  batteryHealth: number; // e.g. 92%
  isOpened: boolean; // false = لم يسبق فتحه نهائياً بتغليف المصنع
  hasReplacedParts: boolean; // false = جميع القطع أصلية 100%
  replacedPartsSummary: string; // e.g. "جميع القطع أصلية 100% بدون أي صيانة سابقة"
  screenCondition: string; // e.g. "شاشة أصلية سوبر ريتينا نقية تماماً بدون أي خدوش - تدعم TrueTone"
  cameraCondition: string; // e.g. "كاميرات نقية 100% مع عدسات خالية من أي خدش وتصوير 4K مثالي"
  bodyCondition: string; // e.g. "شاسيه وظهر زجاجي بحالة الوكالة بدون أي صدمات أو تقشير"
  faceIdWorking: boolean; // true
  trueToneWorking: boolean; // true
  accessoriesIncluded: string[]; // e.g. ["الكرتونة الأصلية", "كابل الشحن الأصلي Type-C", "شهادة فحص دبي ستور"]
  warrantyDuration: string; // e.g. "ضمان تجربة واستبدال 30 يوم من متجر دبي ستور"
}

export interface ProductVariant {
  sku: string; // e.g. "DS-IP16PM-256-DT-NEW"
  color: ProductColor;
  storage: string; // e.g. "256 جيجا"
  condition: ProductCondition;
  price: number;
  originalPrice?: number;
  stock: number;
  isAvailable: boolean;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  nameEnglish?: string;
  brand: "Apple" | "Samsung" | "Xiaomi" | "Google" | "Anker" | "Spigen" | "Other";
  category: CategoryId;
  condition: ProductCondition; // 'new' | 'used'
  modelFamily?: string; // e.g. "iPhone 16", "iPhone 15", "iPhone 14", "iPhone 13", "iPhone 12", "iPhone 11", "iPhone X"
  officialModelCode?: string; // e.g. "A3296"
  price: number; // Base price in EGP (for lowest storage option)
  originalPrice?: number; // original price in EGP if discounted
  discountPercentage?: number;
  description: string;
  shortDescription?: string;
  specs: Record<string, string>;
  images: string[];
  colors: ProductColor[];
  storageOptions?: string[]; // e.g. ["128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"]
  storagePricing?: Record<string, number>; // e.g. { "128 جيجا": 35000, "256 جيجا": 39500 }
  variants?: ProductVariant[];
  usedDetails?: UsedDeviceDetails; // Available if condition === 'used'
  stock: number;
  isAvailable: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  rating: number; // 1 to 5
  reviewCount: number;
  compatibleAccessories?: string[];
  compatibility?: string[]; // For accessories: which phones it works with
  tags?: string[];
  priceSource: string; // e.g. "الأسعار الرسمية المعتمدة للموزعين في مصر (Tradeline / B.TECH)"
  priceUpdatedAt: string; // e.g. "نوفمبر 2026"
  officialWarranty?: string; // e.g. "ضمان سنتين معتمد من الوكيل الرسمي في مصر"
  createdAt: string;
}

export interface CartItem {
  product: Product;
  selectedColor?: ProductColor;
  selectedStorage?: string;
  selectedCondition?: ProductCondition;
  selectedSku?: string;
  unitPrice?: number;
  quantity: number;
}

export type OrderStatus =
  | "pending" // قيد المراجعة
  | "confirmed" // تم التأكيد
  | "processing" // جاري التجهيز
  | "shipped" // جاري التوصيل
  | "delivered" // تم الاستلام
  | "cancelled"; // ملغي

export interface Order {
  id: string;
  orderNumber: string; // e.g. "DS-2026-1042"
  customerName: string;
  customerPhone: string;
  governorate: string;
  city?: string;
  address: string;
  notes?: string;
  items: CartItem[];
  totalAmount: number;
  paymentMethod: "cod" | "instapay" | "vodafone_cash" | "whatsapp";
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  phone: string;
  name: string;
  governorate: string;
  address: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
}

export interface AIQuestionnaireAnswers {
  budget: string;
  priority: string;
  brand: string;
  storage: string;
  primaryUsage: string;
}

export interface AIRecommendationResult {
  product: Product;
  matchScore: number; // 0 to 100
  reason: string;
  matchedFeatures: string[];
  suggestedAccessories: Product[];
}
