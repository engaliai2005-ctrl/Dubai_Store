"use client";

import React, { useState, useEffect } from "react";
import { ArrowLeft, MessageCircle, ChevronRight, ChevronLeft, ShieldCheck, Battery, Zap } from "lucide-react";
import { withBasePath } from "../../lib/site";
import { getGeneralWhatsAppUrl } from "../../lib/whatsapp";

interface PromoBannerProps {
  onSelectCategory: (categoryId: string) => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onSelectCategory }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      id: "iphone-flagship",
      type: "image",
      image: withBasePath("/dubai-store-iphone-banner.jpg"),
      alt: "أحدث موديلات آبل آيفون بضمان معتمد في متجر دبي ستور",
      categoryId: "iphone",
      whatsappText: "مساء الخير، بتواصل معاكم بخصوص أحدث عروض الآيفون الجديد في دبي ستور.",
      ctaText: "تصفح أجهزة الآيفون الجديدة",
    },
    {
      id: "used-certified",
      type: "designed",
      categoryId: "used-iphones",
      whatsappText: "مساء الخير، عايز استفسر عن أجهزة الآيفون المستعملة كسر زيرو في دبي ستور.",
      ctaText: "استكشف أجهزة كسر زيرو",
      title: "أجهزة آيفون كسر زيرو معتمدة",
      subtitle: "حالة الوكالة Grade A+ • بطاريات أصلية +90% • لم يسبق فتحه نهائياً",
      badge: "ضمان استبدال 30 يوم من دبي ستور",
      gradient: "from-slate-950 via-slate-900 to-[#06383D]",
      accent: "text-[#00C2CB]",
      icon: Battery,
    },
    {
      id: "apple-accessories",
      type: "designed",
      categoryId: "chargers",
      whatsappText: "مساء الخير، محتاج شاحن وكابلات وإكسسوارات آبل أصلية من دبي ستور.",
      ctaText: "تسوق الإكسسوارات الأصلية",
      title: "إكسسوارات وشواحن آبل الأصلية 100%",
      subtitle: "شواحن 20W و30W، كابلات Type-C مجدولة، وسماعات AirPods Pro 2 أصلية",
      badge: "أصلي معتمد بضمان الاستبدال الفوري",
      gradient: "from-[#041E22] via-slate-900 to-slate-950",
      accent: "text-emerald-400",
      icon: Zap,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeSlide];

  return (
    <section className="py-5 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/90 shadow-lg hover:shadow-xl transition-all duration-300">
        {current.type === "image" ? (
          <div
            onClick={() => onSelectCategory(current.categoryId)}
            className="group relative cursor-pointer w-full aspect-[3.5/1] min-h-[175px] sm:min-h-[240px] md:min-h-[300px]"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="w-full h-full object-cover object-center transform group-hover:scale-[1.01] transition-transform duration-700 ease-out"
            />
          </div>
        ) : (
          <div
            onClick={() => onSelectCategory(current.categoryId)}
            className={`relative cursor-pointer w-full min-h-[195px] sm:min-h-[240px] md:min-h-[300px] bg-gradient-to-l ${current.gradient} text-white flex items-center justify-between px-6 sm:px-14 py-8 overflow-hidden`}
          >
            {/* Background Glow */}
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-[#00C2CB]/20 rounded-full blur-3xl pointer-events-none" />

            {/* Right Text */}
            <div className="relative z-10 max-w-2xl space-y-2.5 sm:space-y-3 text-right">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-black text-white">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00C2CB]" />
                <span>{current.badge}</span>
              </div>

              <h2 className="text-xl sm:text-3xl md:text-4xl font-black leading-tight">
                {current.title}
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 font-bold">
                {current.subtitle}
              </p>
            </div>

            {/* Large Transparent Dubai Store Logo */}
            <div className="hidden sm:flex items-center justify-center relative z-10 flex-shrink-0 pl-4">
              <img
                src={withBasePath("/logo-transparent.png")}
                alt="Dubai Store Logo"
                className="w-36 md:w-48 h-auto object-contain filter drop-shadow-2xl opacity-95"
              />
            </div>
          </div>
        )}

        {/* Quick Action Overlay */}
        <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-20 flex items-center gap-2">
          <a
            href={getGeneralWhatsAppUrl(current.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] sm:text-xs flex items-center gap-1.5 shadow-md transition-all hover:scale-105"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">اطلب عبر واتساب</span>
            <span className="sm:hidden">واتساب</span>
          </a>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectCategory(current.categoryId);
            }}
            className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-slate-900/90 hover:bg-[#00C2CB] text-white font-bold text-[11px] sm:text-xs flex items-center gap-1.5 backdrop-blur-sm transition-all shadow-md"
          >
            <span>{current.ctaText}</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Carousel Indicator Dots (Centered at Bottom matching Apple Design) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-slate-200/70">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={(e) => {
                e.stopPropagation();
                setActiveSlide(idx);
              }}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeSlide === idx
                  ? "w-6 bg-slate-900"
                  : "w-2 bg-slate-400 hover:bg-slate-600"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
