"use client";

import React, { useState } from "react";
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Truck,
  CreditCard,
  MessageCircle,
  Copy,
  ArrowRight,
  Phone,
  MapPin,
  User,
  FileText,
} from "lucide-react";
import { CartItem, Order } from "../../lib/types";
import { useDubaiStore } from "../../lib/store";
import { DUBAI_STORE_PHONE_DISPLAY, getGeneralWhatsAppUrl } from "../../lib/whatsapp";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  totalAmount: number;
}

const EGYPTIAN_GOVERNORATES = [
  { name: "القاهرة", shipping: 50 },
  { name: "الجيزة", shipping: 50 },
  { name: "الإسكندرية", shipping: 65 },
  { name: "القليوبية", shipping: 55 },
  { name: "الشرقية", shipping: 65 },
  { name: "الدقهلية", shipping: 65 },
  { name: "المنوفية", shipping: 60 },
  { name: "الغربية", shipping: 60 },
  { name: "كفر الشيخ", shipping: 65 },
  { name: "البحيرة", shipping: 65 },
  { name: "دمياط", shipping: 70 },
  { name: "بورسعيد", shipping: 70 },
  { name: "الإسماعيلية", shipping: 65 },
  { name: "السويس", shipping: 65 },
  { name: "الفيوم", shipping: 70 },
  { name: "بني سويف", shipping: 75 },
  { name: "المنيا", shipping: 80 },
  { name: "أسيوط", shipping: 85 },
  { name: "سوهاج", shipping: 90 },
  { name: "قنا", shipping: 95 },
  { name: "الأقصر", shipping: 100 },
  { name: "أسوان", shipping: 100 },
  { name: "البحر الأحمر (الغردقة / الجونة)", shipping: 110 },
  { name: "مطروح والساحل الشمالي", shipping: 90 },
  { name: "جنوب سيناء (شرم الشيخ / دهب)", shipping: 120 },
  { name: "شمال سيناء", shipping: 120 },
  { name: "الوادي الجديد", shipping: 120 },
];

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  totalAmount,
}) => {
  const { createOrder } = useDubaiStore();

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [governorate, setGovernorate] = useState("القاهرة");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "instapay" | "vodafone_cash" | "whatsapp">("cod");

  const [submittedOrder, setSubmittedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const selectedGov = EGYPTIAN_GOVERNORATES.find((g) => g.name === governorate) || EGYPTIAN_GOVERNORATES[0];
  const shippingCost = selectedGov.shipping;
  const grandTotal = totalAmount + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!customerName.trim() || customerName.trim().length < 3) {
      setErrorMsg("يرجى كتابة الاسم الثلاثي على الأقل للطلب.");
      return;
    }

    const cleanPhone = customerPhone.replace(/\s+/g, "");
    if (!/^01[0125][0-9]{8}$/.test(cleanPhone)) {
      setErrorMsg("يرجى إدخال رقم موبايل مصري صحيح مكون من 11 رقم (مثال: 01012345678).");
      return;
    }

    if (!address.trim() || address.trim().length < 5) {
      setErrorMsg("يرجى كتابة العنوان بالتفصيل (الشارع، رقم العمارة، الشقة) لضمان دقة التوصيل.");
      return;
    }

    const order = createOrder({
      customerName: customerName.trim(),
      customerPhone: cleanPhone,
      governorate,
      city: city.trim(),
      address: address.trim(),
      notes: notes.trim(),
      items,
      totalAmount: grandTotal,
      paymentMethod,
    });

    setSubmittedOrder(order);
  };

  const getWhatsAppInvoiceMessage = (order: Order) => {
    const itemsList = order.items
      .map(
        (it, idx) =>
          `${idx + 1}. *${it.product.name}*\n   - الفئة: ${it.selectedCondition === "used" ? "كسر زيرو / مستعمل" : "جديد بالكرتونة"}\n   - المساحة: ${it.selectedStorage || "افتراضي"}\n   - اللون: ${it.selectedColor?.name || "افتراضي"}\n   - الكمية: ${it.quantity}\n   - السعر: ${((it.unitPrice ?? it.product.price) * it.quantity).toLocaleString()} ج.م`
      )
      .join("\n\n");

    const paymentLabel =
      order.paymentMethod === "cod"
        ? "الدفع عند الاستلام بعد المعاينة"
        : order.paymentMethod === "instapay"
        ? "تحويل إنستاباي InstaPay"
        : order.paymentMethod === "vodafone_cash"
        ? "فودافون كاش"
        : "تأكيد فوري عبر واتساب";

    return `*طلب شراء جديد من متجر دبي ستور (Dubai Store)*
━━━━━━━━━━━━━━━━━
رقم الطلب: *#${order.orderNumber}*
التاريخ: ${new Date(order.createdAt).toLocaleDateString("ar-EG")}

👤 *بيانات العميل:*
• الاسم: ${order.customerName}
• الموبايل: ${order.customerPhone}
• المحافظة: ${order.governorate}
• العنوان: ${order.address} ${order.city ? `(${order.city})` : ""}
${order.notes ? `• ملاحظات: ${order.notes}\n` : ""}
🛍️ *تفاصيل المنتجات:*
${itemsList}

━━━━━━━━━━━━━━━━━
💰 *الإجمالي الكلي:* *${order.totalAmount.toLocaleString()} ج.م* (شامل الشحن)
💳 *طريقة الدفع:* ${paymentLabel}
━━━━━━━━━━━━━━━━━
برجاء تأكيد حجز المنتجات وموعد الشحن. شكراً لكم!`;
  };

  const handleCopyOrderNumber = () => {
    if (!submittedOrder) return;
    navigator.clipboard.writeText(submittedOrder.orderNumber);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden my-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white p-5 sm:p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00C2CB]/20 text-[#00C2CB] border border-[#00C2CB]/40 flex items-center justify-center font-black">
              DS
            </div>
            <div>
              <h2 className="text-lg font-black">
                {submittedOrder ? "تم تأكيد طلبك بنجاح! 🎉" : "إتمام الطلب وتأكيد الشراء"}
              </h2>
              <p className="text-xs text-slate-300">
                {submittedOrder
                  ? "فاتورة رسمية مسجلة في قاعدة بيانات دبي ستور"
                  : "أدخل بيانات الاستلام للشحن والمعاينة قبل الدفع"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submittedOrder ? (
          /* Success Screen */
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-3">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900">شكراً لك، تم حفظ طلبك بنجاح</h3>
              <p className="text-sm text-slate-600">
                رقم فاتورتك الرسمية في دبي ستور هو:
              </p>
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-100 border border-slate-300 font-mono font-black text-lg text-slate-900">
                <span>#{submittedOrder.orderNumber}</span>
                <button
                  onClick={handleCopyOrderNumber}
                  className="text-xs text-[#00C2CB] hover:underline flex items-center gap-1 font-sans"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isCopied ? "تم النسخ!" : "نسخ"}</span>
                </button>
              </div>
            </div>

            {/* Order Invoice Summary */}
            <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500 font-bold">اسم المستلم:</span>
                <span className="font-black text-slate-900">{submittedOrder.customerName}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500 font-bold">رقم الهاتف:</span>
                <span className="font-mono font-bold text-slate-900">{submittedOrder.customerPhone}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500 font-bold">عنوان التوصيل:</span>
                <span className="font-bold text-slate-900 text-left">
                  {submittedOrder.governorate} - {submittedOrder.address}
                </span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-200">
                <span className="text-slate-500 font-bold">عدد المنتجات:</span>
                <span className="font-bold text-slate-900">{submittedOrder.items.length} منتج</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-black text-slate-950">
                <span>المبلغ الكلي شامل الشحن:</span>
                <span className="text-[#00C2CB]">{submittedOrder.totalAmount.toLocaleString()} ج.م</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <a
                href={getGeneralWhatsAppUrl(getWhatsAppInvoiceMessage(submittedOrder))}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                <span>إرسال نسخة الفاتورة فوراً عبر واتساب ({DUBAI_STORE_PHONE_DISPLAY})</span>
              </a>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm transition-colors"
              >
                متابعة التسوق والرجوع للمتجر
              </button>
            </div>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {errorMsg}
              </div>
            )}

            {/* Items Mini Summary */}
            <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-black text-slate-700">
                <span>المنتجات المطلوبة ({items.length}):</span>
                <span className="text-slate-900">{totalAmount.toLocaleString()} ج.م</span>
              </div>
              <div className="max-h-28 overflow-y-auto space-y-1.5 pr-1">
                {items.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs text-slate-600">
                    <span className="truncate max-w-[240px] sm:max-w-[340px]">
                      {it.quantity}x {it.product.name} ({it.selectedStorage || ""}{" "}
                      {it.selectedColor?.name || ""})
                    </span>
                    <span className="font-bold whitespace-nowrap">
                      {((it.unitPrice ?? it.product.price) * it.quantity).toLocaleString()} ج.م
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Information */}
            <div className="space-y-3.5">
              <h3 className="text-xs font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
                <User className="w-4 h-4 text-[#00C2CB]" />
                بيانات المستلم والتوصيل
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    الاسم بالكامل <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: أحمد محمد علي"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#00C2CB] focus:ring-1 focus:ring-[#00C2CB] focus:outline-hidden bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    رقم الهاتف المحمول (واتساب) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="01012345678"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#00C2CB] focus:ring-1 focus:ring-[#00C2CB] focus:outline-hidden bg-white font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    المحافظة <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={governorate}
                    onChange={(e) => setGovernorate(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#00C2CB] focus:ring-1 focus:ring-[#00C2CB] focus:outline-hidden bg-white"
                  >
                    {EGYPTIAN_GOVERNORATES.map((gov) => (
                      <option key={gov.name} value={gov.name}>
                        {gov.name} (شحن: {gov.shipping} ج.م)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    المدينة / الحي
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: مدينة نصر / التجمع الخامس"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#00C2CB] focus:ring-1 focus:ring-[#00C2CB] focus:outline-hidden bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  العنوان بالتفصيل (اسم الشارع، رقم العمارة، الشقة) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="مثال: شارع مصطفى النحاس، عمارة 12 الدور الرابع شقة 8"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#00C2CB] focus:ring-1 focus:ring-[#00C2CB] focus:outline-hidden bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  ملاحظات إضافية على الطلب (اختياري)
                </label>
                <input
                  type="text"
                  placeholder="مثال: موعد محدد للاستلام، الاتصال قبل الوصول..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:border-[#00C2CB] focus:ring-1 focus:ring-[#00C2CB] focus:outline-hidden bg-white"
                />
              </div>
            </div>

            {/* Payment Method Selection */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-black text-slate-900 flex items-center gap-1.5 uppercase tracking-wider">
                <CreditCard className="w-4 h-4 text-[#00C2CB]" />
                طريقة الدفع والتأكيد
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <label
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all ${
                    paymentMethod === "cod"
                      ? "border-[#00C2CB] bg-[#F0FDFA] shadow-xs"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="accent-[#00C2CB]"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">الدفع عند الاستلام (COD)</div>
                    <div className="text-[11px] text-slate-500">افحص وعاين جهازك الأول قبل ما تدفع</div>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all ${
                    paymentMethod === "instapay"
                      ? "border-[#00C2CB] bg-[#F0FDFA] shadow-xs"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "instapay"}
                    onChange={() => setPaymentMethod("instapay")}
                    className="accent-[#00C2CB]"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">إنستاباي InstaPay فوري</div>
                    <div className="text-[11px] text-slate-500">تحويل سريع وآمن بدون أي رسوم إضافية</div>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all ${
                    paymentMethod === "vodafone_cash"
                      ? "border-[#00C2CB] bg-[#F0FDFA] shadow-xs"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "vodafone_cash"}
                    onChange={() => setPaymentMethod("vodafone_cash")}
                    className="accent-[#00C2CB]"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">فودافون كاش ومحافظ المحمول</div>
                    <div className="text-[11px] text-slate-500">إيداع مباشر على رقم المحفظة</div>
                  </div>
                </label>

                <label
                  className={`p-3 rounded-xl border cursor-pointer flex items-center gap-3 transition-all ${
                    paymentMethod === "whatsapp"
                      ? "border-[#00C2CB] bg-[#F0FDFA] shadow-xs"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "whatsapp"}
                    onChange={() => setPaymentMethod("whatsapp")}
                    className="accent-[#00C2CB]"
                  />
                  <div>
                    <div className="text-xs font-black text-slate-900">تأكيد مباشر عبر الواتساب</div>
                    <div className="text-[11px] text-slate-500">محادثة شخصية مع فريق المبيعات</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Financial Summary */}
            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600 font-bold">
                <span>إجمالي ثمن المنتجات:</span>
                <span>{totalAmount.toLocaleString()} ج.م</span>
              </div>
              <div className="flex justify-between text-slate-600 font-bold">
                <span>مصاريف الشحن لـ ({governorate}):</span>
                <span>{shippingCost} ج.م</span>
              </div>
              <div className="flex justify-between text-base font-black text-slate-950 pt-2 border-t border-slate-300">
                <span>الإجمالي الكلي النهائي:</span>
                <span className="text-[#00C2CB]">{grandTotal.toLocaleString()} ج.م</span>
              </div>
            </div>

            {/* Guarantees */}
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 font-bold pt-1">
              <div className="flex items-center gap-1.5 text-emerald-700">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span>معاينة حقيقية قبل الاستلام</span>
              </div>
              <div className="flex items-center gap-1.5 text-emerald-700">
                <Truck className="w-4 h-4 flex-shrink-0" />
                <span>توصيل سريع خلال 24 - 48 ساعة</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-slate-900 via-[#00C2CB] to-slate-900 hover:opacity-95 text-white font-black text-sm shadow-xl transition-all transform active:scale-98 flex items-center justify-center gap-2"
            >
              <span>تأكيد حجز الطلب واستخراج الفاتورة</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
