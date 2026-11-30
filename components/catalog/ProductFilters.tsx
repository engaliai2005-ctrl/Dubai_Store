"use client";

import {
  ArrowUpDown,
  Battery,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";
import React, { useState } from "react";
import { Category } from "../../lib/types";

interface ProductFiltersProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  selectedCondition?: string;
  onSelectCondition?: (condition: string) => void;
  selectedModel?: string;
  onSelectModel?: (model: string) => void;
  selectedColor?: string;
  onSelectColor?: (color: string) => void;
  selectedStorage: string;
  onSelectStorage: (storage: string) => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  inStockOnly: boolean;
  onToggleInStockOnly: () => void;
  discountedOnly: boolean;
  onToggleDiscountedOnly: () => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onResetFilters: () => void;
  totalProductsCount: number;
}

const PRICE_PRESETS = [
  { label: "الكل", max: 120000 },
  { label: "أقل من 5,000 ج.م", max: 5000 },
  { label: "أقل من 25,000 ج.م", max: 25000 },
  { label: "أقل من 50,000 ج.م", max: 50000 },
  { label: "أقل من 80,000 ج.م", max: 80000 },
];

const MODEL_FAMILIES = [
  "الكل",
  "iPhone 16",
  "iPhone 15",
  "iPhone 14",
  "iPhone 13",
  "iPhone 12",
  "iPhone 11",
  "iPhone X",
  "iPhone XS",
  "iPhone SE",
];

const COLOR_FILTERS = [
  { name: "الكل", hex: "" },
  { name: "أسود", hex: "#1C1C1E" },
  { name: "أبيض", hex: "#F5F5F7" },
  { name: "تيتانيوم", hex: "#9F988F" },
  { name: "أزرق", hex: "#2F6690" },
  { name: "ذهبي", hex: "#DFCEAA" },
  { name: "بنفسجي", hex: "#6B5B95" },
  { name: "أخضر", hex: "#546E5A" },
  { name: "أحمر", hex: "#BA0C2F" },
];

export const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  selectedCondition = "all",
  onSelectCondition,
  selectedModel = "الكل",
  onSelectModel,
  selectedColor = "الكل",
  onSelectColor,
  selectedStorage,
  onSelectStorage,
  priceRange,
  onPriceRangeChange,
  inStockOnly,
  onToggleInStockOnly,
  discountedOnly,
  onToggleDiscountedOnly,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const brands = ["الكل", "Apple", "Samsung", "Google", "Anker", "Spigen"];
  const storages = ["الكل", "64 جيجا", "128 جيجا", "256 جيجا", "512 جيجا", "1 تيرا"];

  const activeFiltersCount =
    (selectedCategory !== "all" ? 1 : 0) +
    (selectedBrand !== "الكل" ? 1 : 0) +
    (selectedCondition !== "all" ? 1 : 0) +
    (selectedModel !== "الكل" ? 1 : 0) +
    (selectedColor !== "الكل" ? 1 : 0) +
    (selectedStorage !== "الكل" ? 1 : 0) +
    (inStockOnly ? 1 : 0) +
    (discountedOnly ? 1 : 0) +
    (priceRange[1] < 120000 ? 1 : 0) +
    (searchQuery ? 1 : 0);

  return (
    <div className="w-full space-y-3 sm:space-y-4">
      {/* Search, Condition & Sort Bar */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-slate-200 shadow-2xs flex flex-col lg:flex-row items-center justify-between gap-3">
        {/* Prominent Search Bar */}
        <div className="relative w-full lg:w-80 xl:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="بتدور على موديل آيفون، كسر زيرو، شاحن أصلي؟"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pr-10 pl-8 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-[#00C2CB] focus:bg-white text-slate-900 placeholder-slate-400 transition-all font-medium"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="مسح البحث"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Condition Filter Pills in the Header */}
        {onSelectCondition && (
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold w-full lg:w-auto overflow-x-auto">
            <button
              onClick={() => onSelectCondition("all")}
              className={`px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
                selectedCondition === "all"
                  ? "bg-white text-slate-900 shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              الكل
            </button>
            <button
              onClick={() => onSelectCondition("new")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all whitespace-nowrap ${
                selectedCondition === "new"
                  ? "bg-emerald-600 text-white shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>جديد زيرو</span>
            </button>
            <button
              onClick={() => onSelectCondition("used")}
              className={`px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all whitespace-nowrap ${
                selectedCondition === "used"
                  ? "bg-amber-500 text-white shadow-xs font-black"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Battery className="w-3.5 h-3.5" />
              <span>كسر زيرو ومستعمل</span>
            </button>
          </div>
        )}

        {/* Right Controls: Sort & Mobile Filter */}
        <div className="flex items-center justify-between w-full lg:w-auto gap-2.5">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
            className="md:hidden px-3.5 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold flex items-center gap-1.5"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#00C2CB]" />
            <span>فلترة متقدمة</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#00C2CB] text-white text-[10px] flex items-center justify-center font-bold">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-slate-700">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 hidden sm:inline" />
            <span className="hidden sm:inline font-bold">الترتيب:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
            >
              <option value="popularity">الأكثر مبيعاً</option>
              <option value="newest">الأحدث</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
              <option value="discount">أعلى نسبة خصم</option>
            </select>
          </div>

          {/* Reset Filters */}
          {activeFiltersCount > 0 && (
            <button
              onClick={onResetFilters}
              className="px-2.5 py-2 text-xs text-rose-600 hover:bg-rose-50 rounded-xl font-bold transition-colors flex items-center gap-1 whitespace-nowrap"
              title="إعادة تعيين الفلاتر"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">مسح الفلاتر</span>
            </button>
          )}
        </div>
      </div>

      {/* Desktop Filter Bar */}
      <div className="hidden md:block bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
        {/* Row 1: Categories & Brands */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-black text-slate-700 pl-2">الماركة:</span>
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => onSelectBrand(brand)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  selectedBrand === brand
                    ? "bg-[#00C2CB] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-slate-700">القسم:</span>
            <select
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
            >
              <option value="all">كل الأقسام</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 2: Model Family & Color */}
        {(onSelectModel || onSelectColor) && (
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3.5 border-t border-slate-100">
            {onSelectModel && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-black text-slate-700 pl-1">الموديل:</span>
                {MODEL_FAMILIES.map((m) => (
                  <button
                    key={m}
                    onClick={() => onSelectModel(m)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                      selectedModel === m
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            )}

            {onSelectColor && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs font-black text-slate-700 pl-1">اللون:</span>
                {COLOR_FILTERS.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => onSelectColor(c.name)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1.5 border transition-all ${
                      selectedColor === c.name
                        ? "border-[#00C2CB] bg-[#F0FDFA] text-[#00C2CB] ring-1 ring-[#00C2CB]/30"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {c.hex && (
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: c.hex }}
                      />
                    )}
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Row 3: Storage & Price Range & Toggles */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3.5 border-t border-slate-100">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-xs font-black text-slate-700 pl-2">المساحة:</span>
            {storages.map((storage) => (
              <button
                key={storage}
                onClick={() => onSelectStorage(storage)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  selectedStorage === storage
                    ? "bg-[#00C2CB] text-white shadow-2xs"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {storage}
              </button>
            ))}
          </div>

          {/* Price Range Filter */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <span>السعر حتى:</span>
              <span className="text-[#00C2CB] font-black">
                {priceRange[1] >= 120000 ? "الكل" : `${priceRange[1].toLocaleString()} ج.م`}
              </span>
            </div>
            <input
              type="range"
              min={1000}
              max={120000}
              step={1000}
              value={priceRange[1]}
              onChange={(e) => onPriceRangeChange([0, Number(e.target.value)])}
              className="w-32 sm:w-44 accent-[#00C2CB] cursor-pointer"
              aria-label="تحديد الحد الأقصى للسعر"
            />
            <div className="flex items-center gap-1">
              {PRICE_PRESETS.slice(1, 4).map((preset) => (
                <button
                  key={preset.max}
                  onClick={() => onPriceRangeChange([0, preset.max])}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-colors ${
                    priceRange[1] === preset.max
                      ? "bg-[#00C2CB] text-white border-[#00C2CB]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* In Stock & Sale Toggles */}
          <div className="flex items-center gap-5 text-xs font-bold text-slate-700">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={onToggleInStockOnly}
                className="w-4 h-4 rounded text-[#00C2CB] focus:ring-[#00C2CB] border-slate-300"
              />
              <span>المتاح حاليًا فقط</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={discountedOnly}
                onChange={onToggleDiscountedOnly}
                className="w-4 h-4 rounded text-[#00C2CB] focus:ring-[#00C2CB] border-slate-300"
              />
              <span>العروض والخصومات فقط</span>
            </label>
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFilterOpen && (
        <div className="md:hidden bg-white p-4 rounded-2xl border border-slate-200 shadow-md space-y-4 animate-in fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-black text-slate-900">تصفية وبحث متقدم</span>
            <button
              onClick={() => setMobileFilterOpen(false)}
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Category Mobile */}
          <div>
            <span className="text-xs font-black text-slate-700 block mb-1.5">القسم:</span>
            <select
              value={selectedCategory}
              onChange={(e) => onSelectCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800"
            >
              <option value="all">كل الأقسام</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Brands Mobile */}
          <div>
            <span className="text-xs font-black text-slate-700 block mb-2">الماركة:</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => onSelectBrand(brand)}
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    selectedBrand === brand
                      ? "bg-[#00C2CB] text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Model Mobile */}
          {onSelectModel && (
            <div>
              <span className="text-xs font-black text-slate-700 block mb-2">الموديل:</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {MODEL_FAMILIES.map((m) => (
                  <button
                    key={m}
                    onClick={() => onSelectModel(m)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      selectedModel === m
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Mobile */}
          {onSelectColor && (
            <div>
              <span className="text-xs font-black text-slate-700 block mb-2">اللون:</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {COLOR_FILTERS.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => onSelectColor(c.name)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 border ${
                      selectedColor === c.name
                        ? "border-[#00C2CB] bg-[#F0FDFA] text-[#00C2CB]"
                        : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {c.hex && (
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-slate-300"
                        style={{ backgroundColor: c.hex }}
                      />
                    )}
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Storage Mobile */}
          <div>
            <span className="text-xs font-black text-slate-700 block mb-2">المساحة:</span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {storages.map((storage) => (
                <button
                  key={storage}
                  onClick={() => onSelectStorage(storage)}
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    selectedStorage === storage
                      ? "bg-[#00C2CB] text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {storage}
                </button>
              ))}
            </div>
          </div>

          {/* Price Mobile */}
          <div>
            <div className="flex items-center justify-between text-xs font-black text-slate-700 mb-1.5">
              <span>السعر حتى:</span>
              <span className="text-[#00C2CB]">
                {priceRange[1] >= 120000 ? "الكل" : `${priceRange[1].toLocaleString()} ج.م`}
              </span>
            </div>
            <input
              type="range"
              min={1000}
              max={120000}
              step={1000}
              value={priceRange[1]}
              onChange={(e) => onPriceRangeChange([0, Number(e.target.value)])}
              className="w-full accent-[#00C2CB]"
            />
          </div>

          {/* Toggles */}
          <div className="space-y-2 pt-2 border-t border-slate-100 text-xs font-bold text-slate-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={onToggleInStockOnly}
                className="w-4 h-4 rounded text-[#00C2CB]"
              />
              <span>المتاح في المخزن فقط</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={discountedOnly}
                onChange={onToggleDiscountedOnly}
                className="w-4 h-4 rounded text-[#00C2CB]"
              />
              <span>العروض المخفضة فقط</span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
};
