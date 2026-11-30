"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Battery,
  CheckCircle2,
  Clock,
  Cpu,
  Heart,
  HelpCircle,
  Layers,
  MessageCircle,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Wrench,
  XCircle,
  CreditCard,
  Share2,
} from "lucide-react";

import { useDubaiStore } from "../../../lib/store";
import { Product, ProductColor, ProductVariant } from "../../../lib/types";
import { Navbar } from "../../../components/layout/Navbar";
import { Footer } from "../../../components/layout/Footer";
import { FloatingWhatsApp } from "../../../components/layout/FloatingWhatsApp";
import { CartDrawer } from "../../../components/cart/CartDrawer";
import { CheckoutModal } from "../../../components/cart/CheckoutModal";
import { WishlistDrawer } from "../../../components/catalog/WishlistDrawer";
import { PhoneFinderModal } from "../../../components/ai-finder/PhoneFinderModal";
import { ProductCard } from "../../../components/catalog/ProductCard";
import { DUBAI_STORE_PHONE_DISPLAY, getProductWhatsAppUrl } from "../../../lib/whatsapp";
import { withBasePath } from "../../../lib/site";

const FALLBACK_PRODUCT_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23F1F5F9'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='64' fill='%2394A3B8'%3E📱%3C/text%3E%3C/svg%3E";

interface ProductClientProps {
  productId: string;
}

export default function ProductClient({ productId }: ProductClientProps) {
  const router = useRouter();
  const {
    products,
    cart,
    wishlist,
    cartTotalAmount,
    cartItemCount,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
  } = useDubaiStore();

  const product = useMemo(
    () => products.find((p) => p.id === productId) || products[0],
    [products, productId]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(
    product?.colors?.[0] || { name: "أساسي", hex: "#000000" }
  );
  const [selectedStorage, setSelectedStorage] = useState<string>(
    product?.storageOptions?.[0] || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isAIFinderOpen, setIsAIFinderOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);
  const [imgError, setImgError] = useState(false);

  // If storage option changed or not initialized, set default
  React.useEffect(() => {
    if (product) {
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
      if (product.storageOptions && product.storageOptions.length > 0) {
        setSelectedStorage(product.storageOptions[0]);
      }
      setActiveImageIdx(0);
      setImgError(false);
      setQuantity(1);
    }
  }, [product]);

  // Match active variant (Color + Storage)
  const activeVariant = useMemo(() => {
    if (!product?.variants || product.variants.length === 0) return null;
    return (
      product.variants.find(
        (v) =>
          (!selectedStorage || v.storage === selectedStorage) &&
          (!selectedColor || v.color?.name === selectedColor.name)
      ) ||
      product.variants.find((v) => v.storage === selectedStorage) ||
      null
    );
  }, [product, selectedStorage, selectedColor]);

  // Dynamic price & stock based on variant/storage
  const currentPrice = useMemo(() => {
    if (activeVariant && activeVariant.price > 0) {
      return activeVariant.price;
    }
    if (selectedStorage && product?.storagePricing?.[selectedStorage]) {
      return product.storagePricing[selectedStorage];
    }
    return product?.price || 0;
  }, [activeVariant, product, selectedStorage]);

  const currentStock = useMemo(() => {
    if (!product) return 0;
    if (!product.isAvailable || product.stock <= 0) return 0;
    if (activeVariant) {
      return activeVariant.isAvailable ? activeVariant.stock : 0;
    }
    return product.stock;
  }, [product, activeVariant]);

  const isAvailableForPurchase = Boolean(product?.isAvailable && currentStock > 0);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col justify-between bg-slate-50">
        <Navbar
          cartCount={cartItemCount}
          wishlistCount={wishlist.length}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onOpenAIFinder={() => setIsAIFinderOpen(true)}
          onSearchChange={(q) => router.push(`/?search=${encodeURIComponent(q)}#catalog-section`)}
          searchQuery=""
          selectedCategory=""
          onSelectCategory={(catId) =>
            catId === "all" ? router.push("/#catalog-section") : router.push(`/products/${catId}`)
          }
          onSelectDealsOnly={() => router.push("/?deals=1#catalog-section")}
        />
        <div className="text-center py-24">
          <h1 className="text-2xl font-black text-slate-800">المنتج غير موجود</h1>
          <Link
            href="/"
            className="mt-4 inline-block px-6 py-3 rounded-full bg-[#00C2CB] text-white font-bold"
          >
            الرجوع للرئيسية
          </Link>
        </div>
        <Footer
          onOpenAIFinder={() => setIsAIFinderOpen(true)}
          onSelectCategory={(catId) =>
            catId === "all" ? router.push("/#catalog-section") : router.push(`/products/${catId}`)
          }
        />
      </div>
    );
  }

  // Compute Active Variant SKU
  const activeVariantSku = useMemo(() => {
    if (activeVariant) return activeVariant.sku;
    const cleanStorage = selectedStorage.replace(/\s+/g, "").replace("جيجا", "GB").replace("تيرا", "TB");
    const condSuffix = product.condition === "used" ? "USD" : "NEW";
    return `DS-${product.officialModelCode || product.id.slice(0, 8).toUpperCase()}-${cleanStorage || "STD"}-${condSuffix}`;
  }, [activeVariant, product, selectedStorage]);

  // Find counterpart (New vs Used switch)
  const counterpartId = useMemo(() => {
    if (product.condition === "new") {
      const targetUsedId = `used-${product.id}`;
      return products.some((p) => p.id === targetUsedId) ? targetUsedId : null;
    } else {
      const targetNewId = product.id.replace(/^used-/, "");
      return products.some((p) => p.id === targetNewId) ? targetNewId : null;
    }
  }, [product, products]);

  // Related products
  const relatedProducts = useMemo(() => {
    return products
      .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
      .slice(0, 4);
  }, [products, product]);

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    if (!isAvailableForPurchase) return;
    addToCart(
      product,
      selectedColor,
      selectedStorage,
      quantity,
      product.condition,
      activeVariantSku,
      currentPrice
    );
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2000);
  };

  const handleBuyNow = () => {
    if (!isAvailableForPurchase) return;
    handleAddToCart();
    setIsCheckoutOpen(true);
  };

  const handleWhatsApp = () => {
    const url = getProductWhatsAppUrl(product, selectedColor, selectedStorage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: `شوف ${product.name} في متجر دبي ستور بسعر ${currentPrice.toLocaleString()} ج.م`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 2000);
    }
  };

  const rawImage =
    activeVariant?.image ||
    selectedColor?.image ||
    product.images[activeImageIdx] ||
    product.images[0];
  const currentImage = imgError || !rawImage ? FALLBACK_PRODUCT_IMG : withBasePath(rawImage);

  return (
    <div className="min-h-screen flex flex-col justify-between bg-slate-50 text-slate-900 font-sans" dir="rtl">
      <Navbar
        cartCount={cartItemCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenAIFinder={() => setIsAIFinderOpen(true)}
        onSearchChange={(q) => router.push(`/?search=${encodeURIComponent(q)}#catalog-section`)}
        searchQuery=""
        selectedCategory={product.category}
        onSelectCategory={(catId) =>
          catId === "all" ? router.push("/#catalog-section") : router.push(`/products/${catId}`)
        }
        onSelectDealsOnly={() => router.push("/?deals=1#catalog-section")}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6 font-bold flex-wrap">
          <Link href="/" className="hover:text-[#00C2CB] transition-colors">
            الرئيسية
          </Link>
          <span>/</span>
          <Link
            href={`/products/${product.category}`}
            className="hover:text-[#00C2CB] transition-colors"
          >
            {product.category === "iphone"
              ? "آيفون جديد"
              : product.category === "used-iphones"
              ? "آيفون مستعمل كسر زيرو"
              : product.category === "chargers"
              ? "شواحن أصلية"
              : product.category === "cables"
              ? "كابلات ووصلات"
              : product.category === "accessories"
              ? "إكسسوارات"
              : product.brand}
          </Link>
          <span>/</span>
          <span className="text-slate-900 truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </span>
        </nav>

        {/* Main Product Card Grid */}
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden p-6 sm:p-8 lg:p-10 mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Gallery Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Badges Bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-black ${
                        product.condition === "used"
                          ? "bg-amber-100 text-amber-900 border border-amber-300"
                          : "bg-emerald-100 text-emerald-900 border border-emerald-300"
                      }`}
                    >
                      {product.condition === "used" ? "كسر زيرو فحص معتمد" : "جديد بالكرتونة بتغليف المصنع"}
                    </span>
                    {product.brand && (
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-black ${
                          product.brand === "Apple"
                            ? "bg-slate-900 text-white"
                            : "bg-cyan-50 text-[#0891B2] border border-[#00C2CB]/30"
                        }`}
                      >
                        {product.brand === "Apple"
                          ? "Apple أصلي 100%"
                          : `${product.brand} معتمد ومتوافق`}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleShare}
                      className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                      title="مشاركة الرابط"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="p-2.5 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-colors"
                      title="إضافة للمفضلة"
                    >
                      <Heart
                        className={`w-4 h-4 ${isWishlisted ? "fill-rose-500 text-rose-500" : ""}`}
                      />
                    </button>
                  </div>
                </div>

                {/* Main Image Frame */}
                <div className="relative aspect-square w-full rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/60 p-6 flex items-center justify-center border border-slate-200/70 overflow-hidden group">
                  <img
                    src={currentImage}
                    alt={`${product.name} - ${selectedColor.name}`}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-contain filter drop-shadow-md transform group-hover:scale-105 transition-transform duration-500"
                  />
                  {!isAvailableForPurchase && (
                    <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-2xs flex items-center justify-center">
                      <span className="px-5 py-2 rounded-full bg-rose-600 text-white font-black text-sm shadow-lg">
                        غير متوفر حالياً بالمخزن
                      </span>
                    </div>
                  )}
                  {product.condition === "used" && product.usedDetails && (
                    <div className="absolute bottom-3 right-3 bg-slate-900/90 text-white text-[11px] font-black px-2.5 py-1 rounded-xl backdrop-blur-xs flex items-center gap-1.5">
                      <Battery className="w-3.5 h-3.5 text-emerald-400" />
                      <span>بطارية {product.usedDetails.batteryHealth}%</span>
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex items-center justify-center gap-2.5 pt-1 overflow-x-auto">
                    {product.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImageIdx(i)}
                        className={`w-16 h-16 rounded-xl bg-slate-50 p-1.5 border transition-all overflow-hidden flex-shrink-0 ${
                          activeImageIdx === i
                            ? "border-[#00C2CB] ring-2 ring-[#00C2CB]/30 scale-105"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <img src={img} alt="" className="w-full h-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Guarantees Box */}
              <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5 text-xs font-bold text-slate-700">
                <div className="flex items-center gap-2 text-emerald-700">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <span>
                    {product.condition === "used"
                      ? "فحص هندسي كامل 35 نقطة + ضمان استبدال 30 يوم"
                      : product.officialWarranty || "ضمان سنتين معتمد من الوكيل الرسمي في مصر"}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Truck className="w-4 h-4 flex-shrink-0 text-[#00C2CB]" />
                  <span>معاينة حقيقية للجهاز قبل دفع مليم لمندوب الشحن</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <RotateCcw className="w-4 h-4 flex-shrink-0 text-amber-600" />
                  <span>سياسة استبدال مرنة ودعم فني مخصص عبر واتساب</span>
                </div>
              </div>
            </div>

            {/* Info & Variants Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-6">
                {/* Title & SKU */}
                <div>
                  {/* Counterpart Switch (New vs Used) */}
                  {counterpartId && (
                    <div className="mb-3 inline-flex items-center p-1 rounded-2xl bg-slate-100 border border-slate-200 text-xs font-bold">
                      <span className="px-3 py-1 text-slate-500">حالة الجهاز:</span>
                      <button
                        onClick={() => {
                          if (product.condition !== "new") router.push(`/product/${counterpartId}`);
                        }}
                        className={`px-3 py-1 rounded-xl transition-all ${
                          product.condition === "new"
                            ? "bg-white text-slate-900 shadow-xs font-black"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        جديد زيرو بالضمان
                      </button>
                      <button
                        onClick={() => {
                          if (product.condition !== "used") router.push(`/product/${counterpartId}`);
                        }}
                        className={`px-3 py-1 rounded-xl transition-all ${
                          product.condition === "used"
                            ? "bg-white text-amber-900 shadow-xs font-black"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        كسر زيرو معتمد (سعر أوفر)
                      </button>
                    </div>
                  )}

                  <h1 className="text-2xl sm:text-3xl font-black text-slate-950 leading-tight">
                    {product.name}
                  </h1>

                  <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 font-bold flex-wrap">
                    <span className="font-mono bg-slate-100 px-2 py-0.5 rounded-md text-slate-700">
                      SKU: {activeVariantSku}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span className="font-black text-slate-900">{product.rating || 4.9}</span>
                      <span className="text-slate-400">({product.reviewCount || 42} تقييم حقيقي)</span>
                    </span>
                    <span>•</span>
                    <span
                      className={`font-black ${
                        isAvailableForPurchase
                          ? "text-emerald-600"
                          : "text-rose-600"
                      }`}
                    >
                      {isAvailableForPurchase
                        ? `متوفر في المخزن (${currentStock} قطع)`
                        : "غير متوفر حالياً"}
                    </span>
                  </div>
                </div>

                {/* Price Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                  <div>
                    <span className="text-xs text-slate-300 block mb-1">
                      {product.condition === "used" ? "سعر كسر زيرو في دبي ستور:" : "السعر الرسمي المعتمد في مصر:"}
                    </span>
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl sm:text-4xl font-black text-[#00C2CB]">
                        {currentPrice.toLocaleString()} ج.م
                      </span>
                      {product.originalPrice && product.originalPrice > currentPrice && (
                        <span className="text-sm sm:text-base text-slate-400 line-through">
                          {product.originalPrice.toLocaleString()} ج.م
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-left sm:text-right border-t sm:border-t-0 sm:border-r border-slate-700/80 pt-2 sm:pt-0 sm:pr-4">
                    <div className="text-[11px] text-slate-300 flex items-center gap-1 sm:justify-end">
                      <Clock className="w-3.5 h-3.5 text-[#00C2CB]" />
                      <span>آخر تحديث للسعر: {product.priceUpdatedAt}</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1 max-w-xs truncate">
                      المصدر: {product.priceSource}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {product.description}
                </p>

                {/* Color Selector */}
                {product.colors && product.colors.length > 0 && (
                  <div>
                    <label className="text-xs font-black text-slate-800 block mb-2">
                      اختر اللون: <span className="text-[#00C2CB]">{selectedColor.name}</span>
                    </label>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      {product.colors.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => setSelectedColor(c)}
                          className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-bold transition-all ${
                            selectedColor.name === c.name
                              ? "border-[#00C2CB] bg-[#F0FDFA] text-[#00C2CB] ring-2 ring-[#00C2CB]/30 shadow-xs scale-102"
                              : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-slate-300 shadow-2xs"
                            style={{ backgroundColor: c.hex }}
                          />
                          <span>{c.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Storage Capacity Selector */}
                {product.storageOptions && product.storageOptions.length > 0 && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-black text-slate-800">
                        سعة التخزين: <span className="text-[#00C2CB]">{selectedStorage}</span>
                      </label>
                      <span className="text-[11px] text-slate-500">يتغير السعر حسب السعة</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {product.storageOptions.map((opt) => {
                        const tierPrice = product.storagePricing?.[opt] || product.price;
                        const isSelected = selectedStorage === opt;
                        return (
                          <button
                            key={opt}
                            onClick={() => setSelectedStorage(opt)}
                            className={`p-3 rounded-2xl border text-right transition-all ${
                              isSelected
                                ? "border-[#00C2CB] bg-slate-900 text-white shadow-md ring-2 ring-[#00C2CB]/40"
                                : "border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100/80"
                            }`}
                          >
                            <div className="text-xs font-black">{opt}</div>
                            <div
                              className={`text-[11px] font-bold mt-0.5 ${
                                isSelected ? "text-[#00C2CB]" : "text-slate-500"
                              }`}
                            >
                              {tierPrice.toLocaleString()} ج.م
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* USED DEVICE INSPECTION CARD (If product is Used) */}
                {product.condition === "used" && product.usedDetails && (
                  <div className="rounded-2xl border-2 border-amber-300 bg-amber-50/40 p-5 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-amber-200">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black">
                          ✓
                        </div>
                        <div>
                          <h3 className="text-sm font-black text-amber-950">
                            بطاقة الفحص الفني والاعتماد - دبي ستور
                          </h3>
                          <p className="text-[11px] text-amber-800">
                            تم فحص هذا الجهاز بواسطة مهندسينا ومطابق للمواصفات 100%
                          </p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-black shadow-xs">
                        {product.usedDetails.grade}
                      </span>
                    </div>

                    {/* Inspection Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      {/* Battery */}
                      <div className="p-3 rounded-xl bg-white border border-amber-200 space-y-1.5">
                        <div className="flex items-center justify-between font-bold text-slate-800">
                          <span className="flex items-center gap-1.5">
                            <Battery className="w-4 h-4 text-emerald-600" />
                            صحة البطارية الأصلية:
                          </span>
                          <span className="font-black text-emerald-700 text-sm">
                            {product.usedDetails.batteryHealth}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                          <div
                            className="bg-emerald-500 h-full rounded-full transition-all"
                            style={{ width: `${product.usedDetails.batteryHealth}%` }}
                          />
                        </div>
                      </div>

                      {/* Seal / Opened */}
                      <div className="p-3 rounded-xl bg-white border border-amber-200 flex items-center justify-between">
                        <span className="font-bold text-slate-800 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" />
                          حالة الفتح والصيانة:
                        </span>
                        <span className="font-black text-emerald-700 text-xs">
                          {product.usedDetails.isOpened
                            ? "مفتوح بتوكيل"
                            : "لم يسبق فتحه نهائياً"}
                        </span>
                      </div>

                      {/* Screen */}
                      <div className="p-3 rounded-xl bg-white border border-amber-200 col-span-1 sm:col-span-2 space-y-1">
                        <div className="font-bold text-slate-800 flex items-center gap-1.5">
                          <Cpu className="w-4 h-4 text-[#00C2CB]" />
                          <span>الشاشة والفيس آي دي:</span>
                        </div>
                        <p className="text-slate-600 text-[11px] pr-5">
                          {product.usedDetails.screenCondition} • Face ID شغال • TrueTone شغال
                        </p>
                      </div>

                      {/* Replaced Parts */}
                      <div className="p-3 rounded-xl bg-white border border-amber-200 col-span-1 sm:col-span-2 space-y-1">
                        <div className="font-bold text-slate-800 flex items-center gap-1.5">
                          <Wrench className="w-4 h-4 text-amber-600" />
                          <span>القطع الداخلية:</span>
                        </div>
                        <p className="text-slate-600 text-[11px] pr-5">
                          {product.usedDetails.replacedPartsSummary}
                        </p>
                      </div>

                      {/* Accessories Included */}
                      <div className="p-3 rounded-xl bg-white border border-amber-200 col-span-1 sm:col-span-2 space-y-1">
                        <span className="font-bold text-slate-800 block">
                          الملحقات المرفقة في العلبة:
                        </span>
                        <div className="flex items-center gap-2 flex-wrap pt-1">
                          {product.usedDetails.accessoriesIncluded.map((acc, idx) => (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-bold"
                            >
                              ✓ {acc}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Purchase Actions */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                {!isAvailableForPurchase ? (
                  <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center justify-between gap-3">
                    <span>هذا المنتج / الفئة غير متوفرة حالياً بالمخزن ولا يمكن إتمام شرائه إلكترونياً الآن.</span>
                  </div>
                ) : null}

                {/* Quantity + Add to Cart + Buy Now */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  {/* Quantity Counter */}
                  <div className="flex items-center justify-between border border-slate-200 rounded-2xl bg-white p-1 sm:w-32">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={!isAvailableForPurchase}
                      className="w-10 h-10 rounded-xl text-slate-700 hover:bg-slate-100 font-black text-base flex items-center justify-center transition-colors disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="font-black text-sm text-slate-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(currentStock || 1, q + 1))}
                      disabled={!isAvailableForPurchase}
                      className="w-10 h-10 rounded-xl text-slate-700 hover:bg-slate-100 font-black text-base flex items-center justify-center transition-colors disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button
                    onClick={handleAddToCart}
                    disabled={!isAvailableForPurchase}
                    className="flex-1 py-4 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ShoppingBag className="w-5 h-5 text-[#00C2CB]" />
                    <span>
                      {!isAvailableForPurchase
                        ? "غير متوفر حالياً"
                        : addedSuccess
                        ? "تمت الإضافة للسلة بنجاح! ✓"
                        : "إضافة إلى السلة"}
                    </span>
                  </button>

                  {/* Buy Now (Checkout) */}
                  <button
                    onClick={handleBuyNow}
                    disabled={!isAvailableForPurchase}
                    className="py-4 px-6 rounded-2xl bg-[#00C2CB] hover:bg-[#00a8b0] text-white font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                  >
                    <CreditCard className="w-5 h-5" />
                    <span>شراء فوري</span>
                  </button>
                </div>

                {/* Direct WhatsApp Order Button */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-98"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>
                    {isAvailableForPurchase
                      ? `اطلب الآن وتواصل مباشرة عبر واتساب (${DUBAI_STORE_PHONE_DISPLAY})`
                      : `اسأل عن موعد توفره على واتساب (${DUBAI_STORE_PHONE_DISPLAY})`}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Compatibility Section (for Accessories & Cables) */}
        {product.compatibility && product.compatibility.length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 mb-8">
            <h2 className="text-lg font-black text-slate-950 mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>التوافق مع الأجهزة (Compatibility)</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {product.compatibility.map((device, idx) => (
                <span
                  key={idx}
                  className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800"
                >
                  ✓ {device}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Technical Specifications Section */}
        {product.specs && Object.keys(product.specs).length > 0 && (
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 mb-10">
            <h2 className="text-xl font-black text-slate-950 mb-6 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#00C2CB]" />
              <span>المواصفات الفنية بالتفصيل</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specs).map(([key, val]) => (
                <div
                  key={key}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start justify-between gap-4"
                >
                  <span className="text-xs font-black text-slate-500 w-1/3">{key}:</span>
                  <span className="text-xs font-bold text-slate-900 w-2/3 text-left">
                    {val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6 mb-12">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-slate-950">منتجات مقترحة لك</h2>
                <p className="text-xs text-slate-500 font-medium">
                  أجهزة وإكسسوارات متوافقة قد تناسب احتياجك
                </p>
              </div>
              <Link
                href={`/products/${product.category}`}
                className="text-xs font-black text-[#00C2CB] hover:underline flex items-center gap-1"
              >
                <span>عرض الكل</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOpenDetails={(item) => router.push(`/product/${item.id}`)}
                  onAddToCart={(item) => addToCart(item)}
                  isWishlisted={wishlist.includes(p.id)}
                  onToggleWishlist={() => toggleWishlist(p.id)}
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer
        onOpenAIFinder={() => setIsAIFinderOpen(true)}
        onSelectCategory={(catId) =>
          catId === "all" ? router.push("/#catalog-section") : router.push(`/products/${catId}`)
        }
      />

      <FloatingWhatsApp />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        totalAmount={cartTotalAmount}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
        onOpenProduct={(id) => {
          setIsCartOpen(false);
          router.push(`/product/${id}`);
        }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        allProducts={products}
        onAddToCart={(p) => addToCart(p)}
        onRemoveFromWishlist={toggleWishlist}
        onOpenProduct={(p) => {
          setIsWishlistOpen(false);
          router.push(`/product/${p.id}`);
        }}
      />

      {/* AI Phone Finder Modal */}
      <PhoneFinderModal
        isOpen={isAIFinderOpen}
        onClose={() => setIsAIFinderOpen(false)}
        catalog={products}
        onOpenProduct={(p) => {
          setIsAIFinderOpen(false);
          router.push(`/product/${p.id}`);
        }}
        onAddToCart={(p) => addToCart(p)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        totalAmount={cartTotalAmount}
      />

      {/* Share Toast */}
      {showShareToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white font-bold text-xs shadow-xl animate-in fade-in">
          تم نسخ رابط المنتج بنجاح!
        </div>
      )}
    </div>
  );
}
