"use client";

import { Battery, Image, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import React, { useState } from "react";
import {
  Category,
  CategoryId,
  Product,
  ProductColor,
  ProductCondition,
  ProductVariant,
  UsedDeviceDetails,
} from "../../lib/types";

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  initialProduct?: Product | null;
  onSave: (product: Omit<Product, "id" | "createdAt"> | Product) => void;
}

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  categories,
  initialProduct,
  onSave,
}) => {
  if (!isOpen) return null;

  const isEditing = Boolean(initialProduct);

  const [name, setName] = useState(initialProduct?.name || "");
  const [nameEnglish, setNameEnglish] = useState(initialProduct?.nameEnglish || "");
  const [brand, setBrand] = useState<Product["brand"]>(initialProduct?.brand || "Apple");
  const [category, setCategory] = useState<CategoryId>(initialProduct?.category || "iphone");
  const [condition, setCondition] = useState<ProductCondition>(
    initialProduct?.condition || "new"
  );
  const [modelFamily, setModelFamily] = useState(initialProduct?.modelFamily || "");
  const [officialModelCode, setOfficialModelCode] = useState(
    initialProduct?.officialModelCode || ""
  );
  const [price, setPrice] = useState(initialProduct?.price ? String(initialProduct.price) : "");
  const [originalPrice, setOriginalPrice] = useState(
    initialProduct?.originalPrice ? String(initialProduct.originalPrice) : ""
  );
  const [stock, setStock] = useState(
    initialProduct?.stock !== undefined ? String(initialProduct.stock) : "10"
  );
  const [description, setDescription] = useState(initialProduct?.description || "");
  const [shortDescription, setShortDescription] = useState(
    initialProduct?.shortDescription || ""
  );

  // Multiple Images Management
  const [images, setImages] = useState<string[]>(
    initialProduct?.images && initialProduct.images.length > 0
      ? initialProduct.images
      : ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"]
  );
  const [newImageUrl, setNewImageUrl] = useState("");

  // Source & Warranty
  const [priceSource, setPriceSource] = useState(
    initialProduct?.priceSource || "الأسعار الرسمية للموزعين المعتمدين في مصر (Tradeline / B.TECH)"
  );
  const [priceUpdatedAt, setPriceUpdatedAt] = useState(
    initialProduct?.priceUpdatedAt || "نوفمبر 2026"
  );
  const [officialWarranty, setOfficialWarranty] = useState(
    initialProduct?.officialWarranty || "ضمان محلي معتمد"
  );

  // Used Device Details
  const [usedGrade, setUsedGrade] = useState<UsedDeviceDetails["grade"]>(
    initialProduct?.usedDetails?.grade || "Grade A+ (كسر زيرو)"
  );
  const [batteryHealth, setBatteryHealth] = useState(
    initialProduct?.usedDetails?.batteryHealth !== undefined
      ? String(initialProduct.usedDetails.batteryHealth)
      : "94"
  );
  const [isOpened, setIsOpened] = useState(initialProduct?.usedDetails?.isOpened ?? false);
  const [hasReplacedParts, setHasReplacedParts] = useState(
    initialProduct?.usedDetails?.hasReplacedParts ?? false
  );
  const [replacedPartsSummary, setReplacedPartsSummary] = useState(
    initialProduct?.usedDetails?.replacedPartsSummary ||
      "جميع القطع أصلية 100% بدون أي صيانة أو فتح سابق"
  );
  const [screenCondition, setScreenCondition] = useState(
    initialProduct?.usedDetails?.screenCondition ||
      "شاشة أصلية نقية تماماً بدون خدوش - تدعم TrueTone"
  );
  const [usedWarranty, setUsedWarranty] = useState(
    initialProduct?.usedDetails?.warrantyDuration ||
      "ضمان تجربة واستبدال 30 يوم من متجر دبي ستور"
  );

  const [isFeatured, setIsFeatured] = useState(initialProduct?.isFeatured || false);
  const [isNewArrival, setIsNewArrival] = useState(initialProduct?.isNewArrival || false);
  const [isAvailable, setIsAvailable] = useState(initialProduct?.isAvailable ?? true);

  // Storage tags & Pricing
  const [storageTags, setStorageTags] = useState<string[]>(
    initialProduct?.storageOptions || ["128 جيجا", "256 جيجا"]
  );
  const [storagePricing, setStoragePricing] = useState<Record<string, number>>(
    initialProduct?.storagePricing || {}
  );
  const [newStorage, setNewStorage] = useState("");

  // Color options
  const [colors, setColors] = useState<ProductColor[]>(
    initialProduct?.colors || [
      { name: "أسود", hex: "#1C1C1E" },
      { name: "فضي", hex: "#E5E5EA" },
    ]
  );
  const [newColorName, setNewColorName] = useState("");
  const [newColorHex, setNewColorHex] = useState("#00C2CB");

  // Variants management (if product already has variants or user updates them)
  const [variants, setVariants] = useState<ProductVariant[]>(
    initialProduct?.variants || []
  );

  // Specs key-value pairs
  const [specs, setSpecs] = useState<Array<{ key: string; value: string }>>(
    initialProduct?.specs
      ? Object.entries(initialProduct.specs).map(([k, v]) => ({ key: k, value: v }))
      : [
          { key: "الشاشة", value: "6.7 بوصة OLED" },
          { key: "المعالج", value: "معالج رائد عالي الأداء" },
        ]
  );

  const handleAddImage = () => {
    const trimmed = newImageUrl.trim();
    if (trimmed && !images.includes(trimmed)) {
      setImages([...images, trimmed]);
      setNewImageUrl("");
    }
  };

  const handleRemoveImage = (idx: number) => {
    if (images.length <= 1) return;
    setImages(images.filter((_, i) => i !== idx));
  };

  const handleAddStorage = () => {
    const clean = newStorage.trim();
    if (clean && !storageTags.includes(clean)) {
      setStorageTags([...storageTags, clean]);
      setNewStorage("");
    }
  };

  const handleRemoveStorage = (tag: string) => {
    setStorageTags(storageTags.filter((t) => t !== tag));
  };

  const handleAddColor = () => {
    if (newColorName.trim()) {
      setColors([...colors, { name: newColorName.trim(), hex: newColorHex }]);
      setNewColorName("");
    }
  };

  const handleRemoveColor = (index: number) => {
    setColors(colors.filter((_, i) => i !== index));
  };

  const handleVariantChange = (
    idx: number,
    field: "price" | "stock" | "isAvailable",
    val: number | boolean
  ) => {
    setVariants((prev) =>
      prev.map((v, i) => (i === idx ? { ...v, [field]: val } : v))
    );
  };

  const handleAddSpecRow = () => {
    setSpecs([...specs, { key: "", value: "" }]);
  };

  const handleSpecChange = (index: number, field: "key" | "value", val: string) => {
    const updated = [...specs];
    updated[index][field] = val;
    setSpecs(updated);
  };

  const handleRemoveSpec = (index: number) => {
    setSpecs(specs.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const priceNum = Number(price) || 0;
    const origPriceNum = originalPrice ? Number(originalPrice) : undefined;
    const discountPct =
      origPriceNum && origPriceNum > priceNum
        ? Math.round(((origPriceNum - priceNum) / origPriceNum) * 100)
        : undefined;

    const specsMap: Record<string, string> = {};
    specs.forEach((s) => {
      if (s.key.trim() && s.value.trim()) {
        specsMap[s.key.trim()] = s.value.trim();
      }
    });

    const computedStock =
      variants.length > 0
        ? variants.reduce((sum, v) => sum + (v.isAvailable ? v.stock : 0), 0)
        : Number(stock) || 0;

    const usedDetailsPayload: UsedDeviceDetails | undefined =
      condition === "used"
        ? {
            grade: usedGrade,
            batteryHealth: Math.min(100, Math.max(50, Number(batteryHealth) || 90)),
            isOpened,
            hasReplacedParts,
            replacedPartsSummary,
            screenCondition,
            cameraCondition:
              initialProduct?.usedDetails?.cameraCondition ||
              "كاميرات نقية 100% خالية من الخدوش",
            bodyCondition:
              initialProduct?.usedDetails?.bodyCondition ||
              "حالة ممتازة جداً بدون صدمات",
            faceIdWorking: initialProduct?.usedDetails?.faceIdWorking ?? true,
            trueToneWorking: initialProduct?.usedDetails?.trueToneWorking ?? true,
            accessoriesIncluded: initialProduct?.usedDetails?.accessoriesIncluded || [
              "الكرتونة الأصلية",
              "كابل الشحن الأصلي",
              "شهادة فحص دبي ستور",
            ],
            warrantyDuration: usedWarranty,
          }
        : undefined;

    const payload = {
      ...(initialProduct ? initialProduct : {}),
      name: name.trim(),
      nameEnglish: nameEnglish.trim() || undefined,
      brand,
      category,
      condition,
      modelFamily: modelFamily.trim() || undefined,
      officialModelCode: officialModelCode.trim() || undefined,
      price: priceNum,
      originalPrice: origPriceNum,
      discountPercentage: discountPct,
      stock: computedStock,
      description: description.trim(),
      shortDescription: shortDescription.trim() || undefined,
      images: images.length > 0 ? images : [newImageUrl || "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"],
      colors,
      storageOptions: storageTags,
      storagePricing: Object.keys(storagePricing).length > 0 ? storagePricing : undefined,
      variants: variants.length > 0 ? variants : undefined,
      usedDetails: usedDetailsPayload,
      specs: specsMap,
      priceSource: priceSource.trim(),
      priceUpdatedAt: priceUpdatedAt.trim(),
      officialWarranty: officialWarranty.trim() || undefined,
      isAvailable: isAvailable && computedStock > 0,
      isFeatured,
      isNewArrival,
      rating: initialProduct?.rating || 4.8,
      reviewCount: initialProduct?.reviewCount || 1,
    };

    if (initialProduct?.id) {
      onSave({ ...payload, id: initialProduct.id } as Product);
    } else {
      onSave(payload as Omit<Product, "id" | "createdAt">);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6" dir="rtl">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200 my-auto flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div>
            <h3 className="text-base sm:text-lg font-black text-white">
              {isEditing ? `تعديل منتج: ${initialProduct?.name}` : "إضافة منتج جديد للكتالوج"}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              يتم حفظ التعديلات مباشرة في قاعدة البيانات وتنعكس فوراً في المتجر.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Row 1: Name, English Name, Brand */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                اسم المنتج (عربي) *
              </label>
              <input
                type="text"
                required
                placeholder="مثال: آبل آيفون 16 برو ماكس"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                الاسم الإنجليزي (للبحث)
              </label>
              <input
                type="text"
                placeholder="e.g. iPhone 16 Pro Max"
                value={nameEnglish}
                onChange={(e) => setNameEnglish(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
                dir="ltr"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">الماركة *</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value as Product["brand"])}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB] bg-white font-bold"
              >
                <option value="Apple">Apple</option>
                <option value="Samsung">Samsung</option>
                <option value="Google">Google</option>
                <option value="Xiaomi">Xiaomi</option>
                <option value="Anker">Anker</option>
                <option value="Spigen">Spigen</option>
                <option value="Other">أخرى</option>
              </select>
            </div>
          </div>

          {/* Row 2: Category, Condition, Model Family, Model Code */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">القسم *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as CategoryId)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB] bg-white font-bold"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">الحالة *</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ProductCondition)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB] bg-white font-bold"
              >
                <option value="new">جديد بالكرتونة (New)</option>
                <option value="used">مستعمل كسر زيرو (Used)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">عائلة الموديل</label>
              <input
                type="text"
                placeholder="مثال: iPhone 16"
                value={modelFamily}
                onChange={(e) => setModelFamily(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
                dir="ltr"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">كود الموديل الرسمي</label>
              <input
                type="text"
                placeholder="مثال: A3296"
                value={officialModelCode}
                onChange={(e) => setOfficialModelCode(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
                dir="ltr"
              />
            </div>
          </div>

          {/* Row 3: Price, Original Price, Stock */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                السعر الأساسي (ج.م) *
              </label>
              <input
                type="number"
                required
                placeholder="مثال: 74500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB] font-black"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                السعر قبل الخصم (اختياري)
              </label>
              <input
                type="number"
                placeholder="مثال: 78500"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                إجمالي الكمية بالمخزن *
              </label>
              <input
                type="number"
                required
                min="0"
                placeholder="مثال: 15"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB] font-black"
              />
            </div>
          </div>

          {/* Used Device Specific Fields */}
          {condition === "used" && (
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-4">
              <div className="flex items-center gap-2 text-amber-900 font-black text-xs">
                <Battery className="w-4 h-4 text-amber-600" />
                <span>بيانات الفحص الفني للجهاز المستعمل</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-amber-950 block mb-1">درجة النظافة</label>
                  <select
                    value={usedGrade}
                    onChange={(e) => setUsedGrade(e.target.value as UsedDeviceDetails["grade"])}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-white font-bold"
                  >
                    <option value="Grade A+ (كسر زيرو)">Grade A+ (كسر زيرو)</option>
                    <option value="Grade A (حالة ممتازة)">Grade A (حالة ممتازة)</option>
                    <option value="Grade B (حالة جيدة جداً)">Grade B (حالة جيدة جداً)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-amber-950 block mb-1">صحة البطارية (%)</label>
                  <input
                    type="number"
                    min="50"
                    max="100"
                    value={batteryHealth}
                    onChange={(e) => setBatteryHealth(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-white font-black"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-amber-950 block mb-1">ضمان المستعمل</label>
                  <input
                    type="text"
                    value={usedWarranty}
                    onChange={(e) => setUsedWarranty(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-amber-950 block mb-1">حالة الشاشة</label>
                  <input
                    type="text"
                    value={screenCondition}
                    onChange={(e) => setScreenCondition(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-amber-950 block mb-1">ملخص القطع والصيانة</label>
                  <input
                    type="text"
                    value={replacedPartsSummary}
                    onChange={(e) => setReplacedPartsSummary(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl border border-amber-200 bg-white"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 text-xs font-bold text-amber-950">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isOpened}
                    onChange={(e) => setIsOpened(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600"
                  />
                  <span>سبق فتح الجهاز</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasReplacedParts}
                    onChange={(e) => setHasReplacedParts(e.target.checked)}
                    className="w-4 h-4 rounded text-amber-600"
                  />
                  <span>تم تغيير قطع</span>
                </label>
              </div>
            </div>
          )}

          {/* Price Source & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">مصدر السعر</label>
              <input
                type="text"
                value={priceSource}
                onChange={(e) => setPriceSource(e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-slate-200 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">تاريخ تحديث السعر</label>
              <input
                type="text"
                value={priceUpdatedAt}
                onChange={(e) => setPriceUpdatedAt(e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-slate-200 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-700 block mb-1">الضمان الرسمي</label>
              <input
                type="text"
                value={officialWarranty}
                onChange={(e) => setOfficialWarranty(e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-slate-200 bg-white"
              />
            </div>
          </div>

          {/* Multi Image URL Manager */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">
              صور المنتج (يمكنك إضافة أكثر من صورة عالية الجودة)
            </label>
            <div className="flex items-center gap-2 mb-3">
              <input
                type="text"
                placeholder="أضف رابط صورة جديد أو مسار محلي (/images/...)"
                value={newImageUrl}
                onChange={(e) => setNewImageUrl(e.target.value)}
                className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
                dir="ltr"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#00C2CB] text-white text-xs font-bold flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة صورة</span>
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              {images.map((url, idx) => (
                <div
                  key={idx}
                  className="relative w-20 h-20 rounded-xl bg-slate-50 border border-slate-200 p-1 flex items-center justify-center group"
                >
                  <img src={url} alt={`preview-${idx}`} className="w-full h-full object-contain" />
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] shadow"
                      title="حذف الصورة"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Descriptions */}
          <div className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                ملخص قصير للمنتج
              </label>
              <input
                type="text"
                placeholder="ملخص سريع يظهر أسفل العنوان..."
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                الوصف التفصيلي الكامل *
              </label>
              <textarea
                rows={3}
                required
                placeholder="وصف كامل ومواصفات الجهاز..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-[#00C2CB]"
              />
            </div>
          </div>

          {/* Storage & Color Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
            {/* Storage Options & Pricing */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                سعات التخزين وأسعارها (ج.م)
              </label>
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  placeholder="مثال: 512 جيجا"
                  value={newStorage}
                  onChange={(e) => setNewStorage(e.target.value)}
                  className="flex-1 text-xs p-2 rounded-xl border border-slate-200"
                />
                <button
                  type="button"
                  onClick={handleAddStorage}
                  className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200"
                >
                  إضافة
                </button>
              </div>

              <div className="space-y-1.5">
                {storageTags.map((tag) => (
                  <div
                    key={tag}
                    className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    <span className="font-black">{tag}</span>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        placeholder="السعر"
                        value={storagePricing[tag] ?? ""}
                        onChange={(e) =>
                          setStoragePricing({
                            ...storagePricing,
                            [tag]: Number(e.target.value) || 0,
                          })
                        }
                        className="w-24 px-2 py-1 rounded-md border border-slate-200 bg-white text-xs font-bold"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveStorage(tag)}
                        className="text-slate-400 hover:text-rose-500"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                الألوان المتاحة
              </label>
              <div className="flex items-center gap-2 mb-2">
                <input
                  type="text"
                  placeholder="اسم اللون (مثال: تيتانيوم صحراوي)"
                  value={newColorName}
                  onChange={(e) => setNewColorName(e.target.value)}
                  className="flex-1 text-xs p-2 rounded-xl border border-slate-200"
                />
                <input
                  type="color"
                  value={newColorHex}
                  onChange={(e) => setNewColorHex(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border border-slate-200 p-0.5"
                />
                <button
                  type="button"
                  onClick={handleAddColor}
                  className="px-3 py-2 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200"
                >
                  إضافة
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {colors.map((c, i) => (
                  <span
                    key={`${c.name}-${i}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-xs font-semibold text-slate-700"
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-slate-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveColor(i)}
                      className="text-slate-400 hover:text-rose-500"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Variants Stock & Price Table (when editing variant-enabled product) */}
          {variants.length > 0 && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <label className="text-xs font-black text-slate-800 block">
                إدارة المخزون والأسعار لكل Variant ({variants.length} متغير)
              </label>
              <div className="max-h-56 overflow-y-auto border border-slate-200 rounded-2xl">
                <table className="w-full text-right text-[11px]">
                  <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 text-slate-600 font-bold">
                    <tr>
                      <th className="p-2.5">SKU</th>
                      <th className="p-2.5">اللون والمساحة</th>
                      <th className="p-2.5">السعر (ج.م)</th>
                      <th className="p-2.5">الكمية</th>
                      <th className="p-2.5 text-center">متاح</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {variants.map((v, idx) => (
                      <tr key={v.sku}>
                        <td className="p-2 font-mono text-[10px] text-slate-500">{v.sku}</td>
                        <td className="p-2 font-bold">
                          {v.color?.name} • {v.storage}
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            value={v.price}
                            onChange={(e) =>
                              handleVariantChange(idx, "price", Number(e.target.value) || 0)
                            }
                            className="w-20 px-2 py-1 rounded border border-slate-200 font-bold"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="number"
                            min={0}
                            value={v.stock}
                            onChange={(e) =>
                              handleVariantChange(idx, "stock", Number(e.target.value) || 0)
                            }
                            className="w-16 px-2 py-1 rounded border border-slate-200 font-bold"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <input
                            type="checkbox"
                            checked={v.isAvailable}
                            onChange={(e) =>
                              handleVariantChange(idx, "isAvailable", e.target.checked)
                            }
                            className="w-4 h-4 rounded text-[#00C2CB]"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Technical Specifications */}
          <div className="pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-700">
                المواصفات الفنية (الميزة - القيمة)
              </label>
              <button
                type="button"
                onClick={handleAddSpecRow}
                className="text-xs text-[#0891B2] font-bold hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة مواصفة</span>
              </button>
            </div>

            <div className="space-y-2">
              {specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="الميزة (مثال: الشاشة)"
                    value={spec.key}
                    onChange={(e) => handleSpecChange(i, "key", e.target.value)}
                    className="w-1/3 text-xs p-2 rounded-xl border border-slate-200"
                  />
                  <input
                    type="text"
                    placeholder="التفصيل (مثال: 6.9 بوصة OLED)"
                    value={spec.value}
                    onChange={(e) => handleSpecChange(i, "value", e.target.value)}
                    className="w-2/3 text-xs p-2 rounded-xl border border-slate-200"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveSpec(i)}
                    className="p-1.5 text-slate-400 hover:text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Flags: Featured, New, Available */}
          <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-slate-100 text-xs font-bold text-slate-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isAvailable}
                onChange={(e) => setIsAvailable(e.target.checked)}
                className="w-4 h-4 rounded text-[#0891B2]"
              />
              <span>متاح للبيع بالمخزن</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 rounded text-[#0891B2]"
              />
              <span>منتج مميز بالرئيسية</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
                className="w-4 h-4 rounded text-[#0891B2]"
              />
              <span>وصل حديثاً (New Arrival)</span>
            </label>
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              إلغاء
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-[#00C2CB] text-white text-xs font-black transition-all shadow-md"
            >
              {isEditing ? "حفظ تعديلات المنتج" : "إنشاء وإضافة المنتج"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
