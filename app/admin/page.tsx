"use client";

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  Clock,
  DollarSign,
  Download,
  Edit,
  Eye,
  Filter,
  Flame,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  Trash2,
  TrendingUp,
  Upload,
  Users,
  X,
  XCircle
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { BulkOperationsModal } from "../../components/admin/BulkOperationsModal";
import { CategoryManagerModal } from "../../components/admin/CategoryManagerModal";
import { ProductFormModal } from "../../components/admin/ProductFormModal";
import { DubaiStoreLogo } from "../../components/ui/Logo";
import { INITIAL_CATEGORIES } from "../../lib/seed-data";
import { useDubaiStore } from "../../lib/store";
import { Customer, Order, OrderStatus, Product } from "../../lib/types";

type AdminTab =
  | "overview"
  | "products"
  | "orders"
  | "customers"
  | "reports"
  | "categories"
  | "inventory"
  | "promotions"
  | "settings";

const ORDER_STAT_CARD_CLASSES: Record<
  "pending" | "confirmed" | "shipped" | "delivered",
  { label: string; box: string; count: string; text: string }
> = {
  pending: {
    label: "قيد الانتظار",
    box: "bg-amber-50 border-amber-200",
    count: "text-amber-700",
    text: "text-amber-700",
  },
  confirmed: {
    label: "مؤكد",
    box: "bg-blue-50 border-blue-200",
    count: "text-blue-700",
    text: "text-blue-700",
  },
  shipped: {
    label: "تم الشحن",
    box: "bg-orange-50 border-orange-200",
    count: "text-orange-700",
    text: "text-orange-700",
  },
  delivered: {
    label: "تم التسليم",
    box: "bg-emerald-50 border-emerald-200",
    count: "text-emerald-700",
    text: "text-emerald-700",
  },
};

export default function AdminPage() {
  const {
    products,
    categories,
    orders,
    isAdminLoggedIn,
    adminLogin,
    adminLogout,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleProductStock,
    updateProductStock,
    updateProductPrice,
    updateVariantStock,
    bulkApplyDiscount,
    resetCatalogToDemo,
    importProductsJSON,
    addCategory,
    deleteCategory,
    updateOrderStatus,
    deleteOrder,
  } = useDubaiStore();

  // Active Sidebar Tab
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");

  // Authentication State
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // Product Modals State
  const [isAddEditOpen, setIsAddEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  // Table Filters & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterCondition, setFilterCondition] = useState<"all" | "new" | "used">("all");

  // Orders Filters & Selected Order Details
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState<"all" | OrderStatus>("all");
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  // Customers Search
  const [customerSearch, setCustomerSearch] = useState("");

  // Inventory Variant Editor expansion
  const [expandedInventoryId, setExpandedInventoryId] = useState<string | null>(null);
  const [inventorySearch, setInventorySearch] = useState("");

  // Bulk Discount in Tab State
  const [promoCategory, setPromoCategory] = useState("all");
  const [promoPercent, setPromoPercent] = useState("10");

  // Quick Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = adminLogin(passwordInput);
    if (!success) {
      setLoginError("كلمة المرور غير صحيحة. تأكد من كلمة المرور الصحيحة.");
      setPasswordInput("");
    } else {
      setLoginError("");
      setPasswordInput("");
    }
  };

  // Login Screen if unauthorized
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 text-white font-sans" dir="rtl">
        <div className="w-full max-w-md bg-slate-800/90 border border-slate-700 rounded-3xl p-8 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="p-3 rounded-2xl bg-white shadow-md mb-4 inline-block">
              <DubaiStoreLogo size="md" clickable={false} />
            </div>
            <h1 className="text-xl font-black text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#00C2CB]" />
              <span>لوحة تحكم دبي ستور</span>
            </h1>
            <p className="text-xs text-slate-400 mt-1.5 font-medium">
              أدخل كلمة المرور الخاصة بالإدارة للوصول إلى المنتجات والمخزون.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1.5">
                كلمة المرور
              </label>
              <input
                type="password"
                required
                placeholder="أدخل كلمة المرور السرية"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 bg-slate-950/80 border border-slate-700 rounded-xl text-white text-sm focus:outline-hidden focus:border-[#00C2CB] transition-all text-left placeholder:text-slate-600"
                dir="ltr"
                autoFocus
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-400 font-bold bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#00C2CB] hover:bg-[#0891B2] text-slate-950 font-black text-sm shadow-lg shadow-[#00C2CB]/20 transition-all transform active:scale-98"
            >
              تسجيل الدخول
            </button>

            <div className="pt-4 border-t border-slate-700 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors font-bold"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>الرجوع إلى المتجر العام</span>
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Analytics Metrics
  const totalProducts = products.length;
  const inStockProducts = products.filter((p) => p.isAvailable && p.stock > 0);
  const outOfStockProducts = products.filter((p) => !p.isAvailable || p.stock === 0);
  const lowStockProducts = products.filter((p) => p.isAvailable && p.stock <= 5 && p.stock > 0);
  const onSaleProducts = products.filter((p) => p.discountPercentage && p.discountPercentage > 0);
  const totalStockCount = products.reduce((acc, p) => acc + (p.isAvailable ? p.stock : 0), 0);
  const totalInventoryValue = products.reduce(
    (acc, p) => acc + (p.isAvailable ? p.price * p.stock : 0),
    0
  );

  // Filtered Products for Table
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      filterCategory === "all" || product.category === filterCategory;

    const matchesStatus =
      filterStatus === "all"
        ? true
        : filterStatus === "in-stock"
        ? product.isAvailable && product.stock > 0
        : !product.isAvailable || product.stock === 0;

    const matchesCondition =
      filterCondition === "all" ||
      (filterCondition === "new" ? product.condition !== "used" : product.condition === "used");

    return matchesSearch && matchesCategory && matchesStatus && matchesCondition;
  });

  // Filtered Orders
  const filteredOrders = (orders || []).filter((order) => {
    const matchesSearch =
      orderSearch === "" ||
      order.customerName.includes(orderSearch) ||
      order.customerPhone.includes(orderSearch) ||
      order.orderNumber.includes(orderSearch);
    const matchesStatus = orderStatusFilter === "all" || order.status === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // Derive Customers from Orders
  const customersMap = new Map<string, Customer>();
  (orders || []).forEach((order) => {
    const key = order.customerPhone.trim();
    const existing = customersMap.get(key);
    const orderTotal = order.status !== "cancelled" ? order.totalAmount : 0;
    if (!existing) {
      customersMap.set(key, {
        phone: key,
        name: order.customerName,
        governorate: order.governorate,
        address: order.address,
        ordersCount: 1,
        totalSpent: orderTotal,
        lastOrderDate: order.createdAt,
      });
    } else {
      existing.ordersCount += 1;
      existing.totalSpent += orderTotal;
      if (new Date(order.createdAt) > new Date(existing.lastOrderDate)) {
        existing.lastOrderDate = order.createdAt;
        existing.name = order.customerName;
        existing.governorate = order.governorate;
        existing.address = order.address;
      }
    }
  });
  const allCustomers = Array.from(customersMap.values()).sort(
    (a, b) => b.totalSpent - a.totalSpent
  );
  const filteredCustomers = allCustomers.filter(
    (c) =>
      !customerSearch.trim() ||
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.phone.includes(customerSearch.trim()) ||
      c.governorate.includes(customerSearch.trim())
  );

  // Best Sellers & Sales Analytics
  const activeOrders = (orders || []).filter((o) => o.status !== "cancelled");
  const totalSalesRevenue = activeOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const deliveredRevenue = (orders || [])
    .filter((o) => o.status === "delivered")
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const averageOrderValue =
    activeOrders.length > 0 ? Math.round(totalSalesRevenue / activeOrders.length) : 0;

  const productSalesMap = new Map<
    string,
    { productId: string; name: string; unitsSold: number; revenue: number; stock: number; price: number }
  >();
  activeOrders.forEach((order) => {
    order.items.forEach((item) => {
      const unitP = item.unitPrice ?? item.product.price;
      const existing = productSalesMap.get(item.product.id);
      if (existing) {
        existing.unitsSold += item.quantity;
        existing.revenue += unitP * item.quantity;
      } else {
        const liveProduct = products.find((p) => p.id === item.product.id);
        productSalesMap.set(item.product.id, {
          productId: item.product.id,
          name: item.product.name,
          unitsSold: item.quantity,
          revenue: unitP * item.quantity,
          stock: liveProduct?.stock ?? item.product.stock,
          price: liveProduct?.price ?? unitP,
        });
      }
    });
  });
  const topOrderedProducts = Array.from(productSalesMap.values()).sort(
    (a, b) => b.unitsSold - a.unitsSold
  );
  const topRatedCatalogProducts = [...products]
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, 8);

  const handleExportReportCSV = () => {
    const header = "ID,Name,Category,Condition,Brand,Price_EGP,Stock,Available,Value_EGP\n";
    const rows = products
      .map(
        (p) =>
          `"${p.id}","${p.name.replace(/"/g, '""')}","${p.category}","${p.condition}","${p.brand}",${p.price},${p.stock},${p.isAvailable},${p.isAvailable ? p.price * p.stock : 0}`
      )
      .join("\n");
    const blob = new Blob(["\uFEFF" + header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dubai_store_inventory_report_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("تم تصدير تقرير المخزون والمبيعات CSV بنجاح.");
  };

  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setIsAddEditOpen(true);
  };

  const handleCreateClick = () => {
    setEditingProduct(null);
    setIsAddEditOpen(true);
  };

  const handleDeleteClick = (productId: string) => {
    if (confirm("هل أنت متأكد من حذف هذا المنتج نهائياً من قاعدة البيانات؟")) {
      deleteProduct(productId);
      showToast("تم حذف المنتج بنجاح.");
    }
  };

  const handleToggleStock = (productId: string) => {
    toggleProductStock(productId);
    showToast("تم تحديث حالة توفر المنتج بالمخزن.");
  };

  const handleSaveProduct = (data: Omit<Product, "id" | "createdAt"> | Product) => {
    if ("id" in data) {
      updateProduct(data as Product);
      showToast("تم تعديل المنتج بنجاح.");
    } else {
      addProduct(data);
      showToast("تم إضافة منتج جديد للكتالوج.");
    }
  };

  const handleApplyPromo = () => {
    const pct = Number(promoPercent) || 0;
    bulkApplyDiscount(promoCategory, pct);
    showToast(`تم تطبيق خصم ${pct}% على قسم ${promoCategory === "all" ? "جميع الأقسام" : promoCategory} بنجاح.`);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `dubai_store_catalog_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("تم تحميل ملف الكتالوج JSON بنجاح.");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2.5 text-xs font-bold animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <DubaiStoreLogo size="sm" clickable={false} />
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-[#F0FDFA] text-[#00C2CB] border border-[#00C2CB]/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>لوحة إدارة دبي ستور</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Store className="w-3.5 h-3.5 text-[#00C2CB]" />
              <span>عرض المتجر</span>
            </Link>

            <button
              onClick={adminLogout}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout: Sidebar on Right + Content on Left */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Right Sidebar */}
        <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-l border-slate-200 p-4 flex flex-col justify-between shrink-0">
          <div className="space-y-1">
            <div className="px-3 py-2 text-[11px] font-black text-slate-400 uppercase tracking-wider">
              القائمة الرئيسية
            </div>

            <button
              onClick={() => setActiveTab("overview")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "overview"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>الرئيسية والإحصائيات</span>
            </button>

            <button
              onClick={() => setActiveTab("products")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "products"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4" />
                <span>المنتجات</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                activeTab === "products" ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
              }`}>
                {totalProducts}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("orders")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "orders"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4" />
                <span>الطلبات</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                activeTab === "orders" ? "bg-white/20 text-white" : "bg-amber-100 text-amber-700"
              }`}>
                {(orders || []).filter(o => o.status === "pending").length > 0
                  ? `${(orders || []).filter(o => o.status === "pending").length} جديد`
                  : (orders || []).length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("customers")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "customers"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4" />
                <span>العملاء</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                activeTab === "customers" ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
              }`}>
                {allCustomers.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("reports")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "reports"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <TrendingUp className="w-4 h-4" />
                <span>المبيعات والتقارير</span>
              </div>
            </button>

            <button
              onClick={handleCreateClick}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-black text-emerald-700 hover:bg-emerald-50 transition-colors"
            >
              <Plus className="w-4 h-4 text-emerald-600" />
              <span>إضافة منتج جديد</span>
            </button>

            <button
              onClick={() => setActiveTab("categories")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "categories"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Layers className="w-4 h-4" />
                <span>الأقسام ({categories.length})</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab("inventory")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "inventory"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Boxes className="w-4 h-4" />
                <span>المخزون والتنبيهات</span>
              </div>
              {lowStockProducts.length > 0 && (
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              )}
            </button>

            <button
              onClick={() => setActiveTab("promotions")}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "promotions"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Tag className="w-4 h-4" />
                <span>العروض والخصومات</span>
              </div>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                activeTab === "promotions" ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
              }`}>
                {onSaleProducts.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-black transition-all ${
                activeTab === "settings"
                  ? "bg-[#00C2CB] text-white shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>الإعدادات والنسخ الاحتياطي</span>
            </button>
          </div>

          <div className="pt-4 mt-6 border-t border-slate-100 text-[11px] text-slate-400 font-bold">
            متجر دبي ستور • إصدار 2026
          </div>
        </aside>

        {/* Left Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">نظرة عامة على المتجر</h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  ملخص فوري لبيانات المنتجات، حالة المخزون، وقيمة البضاعة المسجلة.
                </p>
              </div>

              {/* KPI Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold">إجمالي الموديلات</span>
                    <Package className="w-4 h-4 text-[#00C2CB]" />
                  </div>
                  <div className="text-2xl font-black text-slate-900">{totalProducts}</div>
                  <span className="text-[11px] text-slate-500 font-medium">منتج مسجل بالكتالوج</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold">متوفر بالمخزن</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-2xl font-black text-emerald-600">{inStockProducts.length}</div>
                  <span className="text-[11px] text-slate-500 font-medium">{totalStockCount} قطعة متاحة للبيع</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold">عروض وخصومات</span>
                    <Flame className="w-4 h-4 text-rose-500" />
                  </div>
                  <div className="text-2xl font-black text-rose-600">{onSaleProducts.length}</div>
                  <span className="text-[11px] text-slate-500 font-medium">منتجات بأسعار مخفضة</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="flex items-center justify-between text-slate-400 mb-2">
                    <span className="text-xs font-bold">إجمالي قيمة المخزون</span>
                    <DollarSign className="w-4 h-4 text-[#00C2CB]" />
                  </div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900">
                    {totalInventoryValue.toLocaleString()} <span className="text-xs font-normal">ج.م</span>
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">سعر بيع البضاعة المتوفرة</span>
                </div>
              </div>

              {/* Low Stock Warning Banner if applicable */}
              {lowStockProducts.length > 0 && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <h4 className="text-xs font-black">تنبيه: {lowStockProducts.length} منتجات أوشكت على النفاد!</h4>
                      <p className="text-[11px] text-amber-700 mt-0.5">
                        يوجد منتجات متبقي منها 5 قطع أو أقل بالمخزن. يرجى تزويد الكمية.
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab("inventory")}
                    className="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold whitespace-nowrap transition-colors"
                  >
                    عرض المنتجات
                  </button>
                </div>
              )}

              {/* Quick Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div
                  onClick={handleCreateClick}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#00C2CB] cursor-pointer shadow-2xs transition-all flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F0FDFA] text-[#00C2CB] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Plus className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">إضافة منتج جديد</h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">سجل هاتف أو إكسسوار جديد بالأسعار والمواصفات</p>
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab("promotions")}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#00C2CB] cursor-pointer shadow-2xs transition-all flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Tag className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">إدارة العروض والخصومات</h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">تطبيق خصم بنسبة مئوية على قسم كامل دفعة واحدة</p>
                  </div>
                </div>

                <div
                  onClick={() => setIsCategoryModalOpen(true)}
                  className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#00C2CB] cursor-pointer shadow-2xs transition-all flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Layers className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-slate-900">إدارة الأقسام</h3>
                    <p className="text-xs text-slate-500 mt-0.5 font-medium">إضافة قسم جديد أو تعديل الأقسام التسعة الرئيسية</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB ORDERS */}
          {activeTab === "orders" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">إدارة الطلبات</h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  متابعة جميع الطلبات الواردة، عرض الفاتورة والتفاصيل، وتحديث حالة التوصيل.
                </p>
              </div>

              {/* Orders Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {(["pending", "confirmed", "shipped", "delivered"] as const).map((s) => {
                  const cfg = ORDER_STAT_CARD_CLASSES[s];
                  const cnt = (orders || []).filter((o) => o.status === s).length;
                  return (
                    <div key={s} className={`p-4 rounded-2xl border ${cfg.box}`}>
                      <div className={`text-2xl font-black ${cfg.count}`}>{cnt}</div>
                      <div className={`text-xs font-bold mt-0.5 ${cfg.text}`}>{cfg.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Filter bar */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="ابحث بالاسم أو رقم الطلب أو التليفون..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    className="w-full pr-9 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  />
                </div>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value as "all" | OrderStatus)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                >
                  <option value="all">كل الحالات</option>
                  <option value="pending">قيد الانتظار</option>
                  <option value="confirmed">مؤكد</option>
                  <option value="processing">قيد التجهيز</option>
                  <option value="shipped">تم الشحن</option>
                  <option value="delivered">تم التسليم</option>
                  <option value="cancelled">ملغي</option>
                </select>
              </div>

              {/* Orders Table */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                      <tr>
                        <th className="py-3 px-4">رقم الطلب</th>
                        <th className="py-3 px-4">العميل</th>
                        <th className="py-3 px-4">المحافظة</th>
                        <th className="py-3 px-4">المنتجات</th>
                        <th className="py-3 px-4">الإجمالي</th>
                        <th className="py-3 px-4">الدفع</th>
                        <th className="py-3 px-4">الحالة</th>
                        <th className="py-3 px-4">التاريخ</th>
                        <th className="py-3 px-4 text-center">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredOrders.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="text-center py-16 text-slate-400 font-bold">
                            لا توجد طلبات مطابقة للبحث
                          </td>
                        </tr>
                      ) : (
                        filteredOrders.map((order) => {
                          const statusColors: Record<OrderStatus, string> = {
                            pending: "bg-amber-100 text-amber-700",
                            confirmed: "bg-blue-100 text-blue-700",
                            processing: "bg-purple-100 text-purple-700",
                            shipped: "bg-orange-100 text-orange-700",
                            delivered: "bg-emerald-100 text-emerald-700",
                            cancelled: "bg-rose-100 text-rose-700",
                          };
                          const paymentLabels: Record<string, string> = {
                            cod: "كاش عند الاستلام",
                            instapay: "InstaPay",
                            vodafone_cash: "Vodafone Cash",
                            whatsapp: "واتساب",
                          };
                          return (
                            <tr key={order.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3 px-4 font-black text-slate-900">{order.orderNumber}</td>
                              <td className="py-3 px-4">
                                <div className="font-black">{order.customerName}</div>
                                <div className="text-[10px] text-slate-400" dir="ltr">
                                  {order.customerPhone}
                                </div>
                              </td>
                              <td className="py-3 px-4">{order.governorate}</td>
                              <td className="py-3 px-4">
                                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg font-black">
                                  {order.items.length} منتج
                                </span>
                              </td>
                              <td className="py-3 px-4 font-black text-[#00C2CB]">
                                {order.totalAmount.toLocaleString()} ج.م
                              </td>
                              <td className="py-3 px-4">
                                {paymentLabels[order.paymentMethod] || order.paymentMethod}
                              </td>
                              <td className="py-3 px-4">
                                <select
                                  value={order.status}
                                  onChange={(e) => {
                                    updateOrderStatus(order.id, e.target.value as OrderStatus);
                                    showToast("تم تحديث حالة الطلب بنجاح.");
                                  }}
                                  className={`px-2 py-1 rounded-lg text-[11px] font-black border-0 cursor-pointer ${statusColors[order.status]}`}
                                >
                                  <option value="pending">قيد الانتظار</option>
                                  <option value="confirmed">مؤكد</option>
                                  <option value="processing">قيد التجهيز</option>
                                  <option value="shipped">تم الشحن</option>
                                  <option value="delivered">تم التسليم</option>
                                  <option value="cancelled">ملغي</option>
                                </select>
                              </td>
                              <td className="py-3 px-4 text-slate-500">
                                {new Date(order.createdAt).toLocaleDateString("ar-EG")}
                              </td>
                              <td className="py-3 px-4 text-center">
                                <div className="flex items-center justify-center gap-1">
                                  <button
                                    onClick={() => setViewingOrder(order)}
                                    className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#00C2CB] transition-colors"
                                    title="عرض تفاصيل الطلب"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm(`حذف الطلب ${order.orderNumber}؟`)) {
                                        deleteOrder(order.id);
                                        showToast("تم حذف الطلب بنجاح.");
                                      }
                                    }}
                                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                                    title="حذف الطلب"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB CUSTOMERS */}
          {activeTab === "customers" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">إدارة العملاء</h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  قاعدة بيانات عملاء المتجر المستخلصة من الطلبات المسجلة وإجمالي مشترياتهم.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                <div className="relative max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="ابحث باسم العميل، رقم الموبايل، أو المحافظة..."
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    className="w-full pr-9 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  />
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                      <tr>
                        <th className="py-3 px-4">العميل</th>
                        <th className="py-3 px-4">رقم الموبايل</th>
                        <th className="py-3 px-4">المحافظة والعنوان</th>
                        <th className="py-3 px-4">عدد الطلبات</th>
                        <th className="py-3 px-4">إجمالي المشتريات</th>
                        <th className="py-3 px-4">آخر طلب</th>
                        <th className="py-3 px-4 text-center">تواصل</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredCustomers.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="text-center py-12 text-slate-400 font-bold">
                            لا يوجد عملاء مسجلون بعد
                          </td>
                        </tr>
                      ) : (
                        filteredCustomers.map((c) => {
                          const waPhone = c.phone.startsWith("0") ? `2${c.phone}` : c.phone;
                          return (
                            <tr key={c.phone} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3 px-4 font-black text-slate-900">{c.name}</td>
                              <td className="py-3 px-4 font-mono text-slate-700" dir="ltr">
                                {c.phone}
                              </td>
                              <td className="py-3 px-4">
                                <span className="font-bold text-slate-800">{c.governorate}</span>
                                <div className="text-[10px] text-slate-400 truncate max-w-[220px]">
                                  {c.address}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <span className="px-2 py-0.5 rounded-lg bg-slate-100 font-black">
                                  {c.ordersCount} طلبات
                                </span>
                              </td>
                              <td className="py-3 px-4 font-black text-emerald-700">
                                {c.totalSpent.toLocaleString()} ج.م
                              </td>
                              <td className="py-3 px-4 text-slate-500">
                                {new Date(c.lastOrderDate).toLocaleDateString("ar-EG")}
                              </td>
                              <td className="py-3 px-4 text-center">
                                <a
                                  href={`https://wa.me/${waPhone}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-[11px] font-bold"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  <span>واتساب</span>
                                </a>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB REPORTS & BEST SELLERS */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                    تقارير المبيعات والأكثر مبيعاً والمخزون
                  </h1>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    تحليل لحظي لأداء المبيعات، المنتجات الأكثر طلباً، وتقييم المخزون حسب القسم والحالة.
                  </p>
                </div>

                <button
                  onClick={handleExportReportCSV}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#00C2CB] text-white font-black text-xs flex items-center gap-2 transition-colors self-start"
                >
                  <Download className="w-4 h-4" />
                  <span>تصدير تقرير المخزون (CSV)</span>
                </button>
              </div>

              {/* Sales KPIs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-xs font-bold text-slate-400">إجمالي المبيعات (النشطة)</div>
                  <div className="text-xl sm:text-2xl font-black text-[#00C2CB] mt-1">
                    {totalSalesRevenue.toLocaleString()} <span className="text-xs">ج.م</span>
                  </div>
                  <span className="text-[11px] text-slate-500">{activeOrders.length} طلب غير ملغي</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-xs font-bold text-slate-400">إيرادات تم تحصيلها/تسليمها</div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-600 mt-1">
                    {deliveredRevenue.toLocaleString()} <span className="text-xs">ج.م</span>
                  </div>
                  <span className="text-[11px] text-slate-500">طلبات بحالة تم التسليم</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-xs font-bold text-slate-400">متوسط قيمة الطلب</div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    {averageOrderValue.toLocaleString()} <span className="text-xs">ج.م</span>
                  </div>
                  <span className="text-[11px] text-slate-500">متوسط الفاتورة الواحدة</span>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs">
                  <div className="text-xs font-bold text-slate-400">جديد vs كسر زيرو</div>
                  <div className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                    {products.filter((p) => p.condition !== "used").length} /{" "}
                    <span className="text-amber-600">
                      {products.filter((p) => p.condition === "used").length}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">موديل جديد مقابل مستعمل</span>
                </div>
              </div>

              {/* Best Sellers */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">
                      الأكثر مبيعاً بناءً على الطلبات المسجلة
                    </span>
                    <TrendingUp className="w-4 h-4 text-[#00C2CB]" />
                  </div>
                  <div className="divide-y divide-slate-100">
                    {topOrderedProducts.length === 0 ? (
                      <div className="p-8 text-center text-xs text-slate-400 font-bold">
                        لا توجد بيانات مبيعات مسجلة بعد
                      </div>
                    ) : (
                      topOrderedProducts.map((item, idx) => (
                        <div key={item.productId} className="p-3.5 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-[11px] shrink-0">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="font-black text-slate-900 truncate">{item.name}</div>
                              <div className="text-[11px] text-slate-500">
                                متبقي بالمخزن: {item.stock} قطعة
                              </div>
                            </div>
                          </div>
                          <div className="text-left shrink-0 mr-3">
                            <div className="font-black text-[#00C2CB]">{item.unitsSold} وحدة مباعة</div>
                            <div className="text-[11px] font-bold text-emerald-700">
                              {item.revenue.toLocaleString()} ج.م
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Top Rated / Popular Catalog Products */}
                <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                  <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">
                      المنتجات الأعلى تقييماً وشعبية في الكتالوج
                    </span>
                    <Sparkles className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="divide-y divide-slate-100">
                    {topRatedCatalogProducts.map((p, idx) => (
                      <div key={p.id} className="p-3.5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center font-black text-[11px] shrink-0">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="font-black text-slate-900 truncate">{p.name}</div>
                            <div className="text-[11px] text-slate-500">
                              تقييم {p.rating} ★ ({p.reviewCount} تقييم)
                            </div>
                          </div>
                        </div>
                        <div className="text-left shrink-0 mr-3">
                          <div className="font-black text-slate-900">{p.price.toLocaleString()} ج.م</div>
                          <div className="text-[11px] text-slate-500">المخزون: {p.stock}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inventory Breakdown by Category */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-slate-200 bg-slate-50">
                  <h3 className="text-xs font-black text-slate-900">تقرير المخزون حسب القسم</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                      <tr>
                        <th className="py-3 px-4">القسم</th>
                        <th className="py-3 px-4">عدد الموديلات</th>
                        <th className="py-3 px-4">إجمالي القطع</th>
                        <th className="py-3 px-4">قيمة المخزون</th>
                        <th className="py-3 px-4">موديلات نافدة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {(categories.length > 0 ? categories : INITIAL_CATEGORIES).map((cat) => {
                        const catProducts = products.filter((p) => p.category === cat.id);
                        const pieces = catProducts.reduce((s, p) => s + (p.isAvailable ? p.stock : 0), 0);
                        const val = catProducts.reduce(
                          (s, p) => s + (p.isAvailable ? p.price * p.stock : 0),
                          0
                        );
                        const outCnt = catProducts.filter((p) => !p.isAvailable || p.stock <= 0).length;
                        return (
                          <tr key={cat.id} className="hover:bg-slate-50">
                            <td className="py-3 px-4 font-black text-slate-900">{cat.name}</td>
                            <td className="py-3 px-4">{catProducts.length}</td>
                            <td className="py-3 px-4 font-bold">{pieces} قطعة</td>
                            <td className="py-3 px-4 font-black text-[#00C2CB]">
                              {val.toLocaleString()} ج.م
                            </td>
                            <td className="py-3 px-4">
                              <span
                                className={`px-2 py-0.5 rounded font-bold ${
                                  outCnt > 0 ? "bg-rose-50 text-rose-700" : "bg-emerald-50 text-emerald-700"
                                }`}
                              >
                                {outCnt}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRODUCTS TABLE */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight">إدارة المنتجات</h1>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    تعديل، حذف، وتغيير حالة التوفر لجميع منتجات المتجر.
                  </p>
                </div>

                <button
                  onClick={handleCreateClick}
                  className="px-4 py-2.5 rounded-xl bg-[#00C2CB] hover:bg-[#0891B2] text-white font-black text-xs flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة منتج جديد</span>
                </button>
              </div>

              {/* Filters Bar */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="ابحث بالاسم، الماركة، أو القسم..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pr-9 pl-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  >
                    <option value="all">كل الأقسام</option>
                    {(categories.length > 0 ? categories : INITIAL_CATEGORIES).map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>

                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  >
                    <option value="all">كل الحالات</option>
                    <option value="in-stock">المتوفر فقط</option>
                    <option value="out-of-stock">غير المتوفر / نفد</option>
                  </select>

                  <select
                    value={filterCondition}
                    onChange={(e) => setFilterCondition(e.target.value as "all" | "new" | "used")}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  >
                    <option value="all">جديد + مستعمل</option>
                    <option value="new">جديد فقط</option>
                    <option value="used">مستعمل فقط</option>
                  </select>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                      <tr>
                        <th className="py-3 px-4">المنتج</th>
                        <th className="py-3 px-4">القسم</th>
                        <th className="py-3 px-4">السعر</th>
                        <th className="py-3 px-4">الخصم</th>
                        <th className="py-3 px-4">المخزون</th>
                        <th className="py-3 px-4">الحالة</th>
                        <th className="py-3 px-4 text-center">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.images?.[0] || "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=100&q=80"}
                                alt={p.name}
                                className="w-10 h-10 rounded-lg object-cover bg-slate-100 border border-slate-200"
                              />
                              <div>
                                <div className="font-black text-slate-900">{p.name}</div>
                                <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-0.5">
                                  <span>{p.brand}</span>
                                  <span>•</span>
                                  <span
                                    className={`px-1.5 py-0.2 rounded font-bold ${
                                      p.condition === "used"
                                        ? "bg-amber-100 text-amber-800"
                                        : "bg-emerald-100 text-emerald-800"
                                    }`}
                                  >
                                    {p.condition === "used" ? "كسر زيرو" : "جديد"}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 font-bold text-slate-600">
                            {categories.find((c) => c.id === p.category)?.name || p.category}
                          </td>
                          <td className="py-3 px-4 font-black text-slate-900 whitespace-nowrap">
                            <input
                              type="number"
                              defaultValue={p.price}
                              onBlur={(e) => {
                                const val = Number(e.target.value);
                                if (!Number.isNaN(val) && val > 0 && val !== p.price) {
                                  updateProductPrice(p.id, val);
                                  showToast(`تم تحديث سعر ${p.name}`);
                                }
                              }}
                              className="w-24 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200 font-black text-slate-900 text-xs"
                              title="تعديل السعر سريعاً (اضغط خارج الخانة للحفظ)"
                            />
                          </td>
                          <td className="py-3 px-4">
                            {p.discountPercentage && p.discountPercentage > 0 ? (
                              <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 font-bold border border-rose-200">
                                {p.discountPercentage}%
                              </span>
                            ) : (
                              <span className="text-slate-400">-</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              min={0}
                              value={p.stock}
                              onChange={(e) =>
                                updateProductStock(p.id, Number(e.target.value) || 0)
                              }
                              className={`w-16 px-2 py-1 rounded-lg border border-slate-200 font-bold text-xs ${
                                p.stock <= 5 ? "text-amber-700 bg-amber-50" : "text-slate-900 bg-slate-50"
                              }`}
                            />
                          </td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleToggleStock(p.id)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                                p.isAvailable && p.stock > 0
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                                  : "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                              }`}
                            >
                              {p.isAvailable && p.stock > 0 ? "متوفر" : "غير متوفر"}
                            </button>
                          </td>
                          <td className="py-3 px-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              <button
                                onClick={() => handleEditClick(p)}
                                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-[#00C2CB] transition-colors"
                                title="تعديل كامل والـ Variants"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteClick(p.id)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 hover:text-rose-700 transition-colors"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === "categories" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight">إدارة أقسام المتجر</h1>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    الأقسام التسعة الرئيسية للمتجر وصورها وعدد المنتجات في كل قسم.
                  </p>
                </div>

                <button
                  onClick={() => setIsCategoryModalOpen(true)}
                  className="px-4 py-2.5 rounded-xl bg-[#00C2CB] hover:bg-[#0891B2] text-white font-black text-xs flex items-center gap-2 shadow-xs transition-colors self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>إضافة قسم جديد</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(categories.length > 0 ? categories : INITIAL_CATEGORIES).map((cat) => {
                  const count = products.filter((p) => p.category === cat.id).length;
                  return (
                    <div key={cat.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between">
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-14 h-14 rounded-xl object-cover bg-slate-100"
                        />
                        <div>
                          <h3 className="font-black text-slate-900 text-sm">{cat.name}</h3>
                          <span className="text-[11px] text-slate-400 font-bold">{cat.nameEnglish || cat.id}</span>
                          {cat.badge && (
                            <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[10px] bg-[#F0FDFA] text-[#00C2CB] font-black">
                              {cat.badge}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 line-clamp-2 font-medium mb-3">
                        {cat.description}
                      </p>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-600">متوفر {count} منتج</span>
                        <Link
                          href={`/products/${cat.id}`}
                          target="_blank"
                          className="text-[#00C2CB] hover:underline font-black flex items-center gap-1"
                        >
                          <span>عرض القسم</span>
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: INVENTORY & VARIANTS */}
          {activeTab === "inventory" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">إدارة المخزون والـ Variants</h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  تحكم مباشر في كميات المخزون لكل منتج ولكل Variant (لون + مساحة + حالة)، مع تنبيهات النقص.
                </p>
              </div>

              {/* Low stock alert table */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-slate-200 bg-amber-50/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-black text-amber-900">
                      منتجات أوشكت على النفاد أو نافدة ({lowStockProducts.length + outOfStockProducts.length})
                    </span>
                  </div>
                  <span className="text-[11px] text-amber-700 font-bold">متبقي 5 قطع أو أقل</span>
                </div>

                {lowStockProducts.length === 0 && outOfStockProducts.length === 0 ? (
                  <div className="p-8 text-center text-xs font-bold text-slate-400">
                    لا يوجد أي منتجات أوشكت على النفاد حالياً.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold">
                        <tr>
                          <th className="py-3 px-4">المنتج</th>
                          <th className="py-3 px-4">الحالة</th>
                          <th className="py-3 px-4">الكمية المتبقية</th>
                          <th className="py-3 px-4">السعر</th>
                          <th className="py-3 px-4 text-center">إجراء سريع</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-medium">
                        {[...outOfStockProducts, ...lowStockProducts].slice(0, 15).map((p) => (
                          <tr key={p.id}>
                            <td className="py-3 px-4 font-bold text-slate-900">{p.name}</td>
                            <td className="py-3 px-4">
                              <span className={p.condition === "used" ? "text-amber-700 font-bold" : "text-emerald-700 font-bold"}>
                                {p.condition === "used" ? "كسر زيرو" : "جديد"}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-black text-amber-600">
                              <input
                                type="number"
                                min={0}
                                value={p.stock}
                                onChange={(e) => updateProductStock(p.id, Number(e.target.value) || 0)}
                                className="w-20 px-2 py-1 rounded-lg border border-amber-300 bg-amber-50 font-black"
                              />
                            </td>
                            <td className="py-3 px-4 font-black text-slate-900">{p.price.toLocaleString()} ج.م</td>
                            <td className="py-3 px-4 text-center">
                              <button
                                onClick={() => handleEditClick(p)}
                                className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-[#00C2CB] text-white text-[11px] font-bold transition-colors"
                              >
                                تعديل الـ Variants
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Full Variant Stock Manager */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-black text-slate-900">
                    إدارة مخزون كل منتج و الـ Variants ({products.length})
                  </span>
                  <div className="relative w-full sm:w-72">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="ابحث لتعديل مخزون منتج..."
                      value={inventorySearch}
                      onChange={(e) => setInventorySearch(e.target.value)}
                      className="w-full pr-8 pl-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                    />
                  </div>
                </div>
                <div className="divide-y divide-slate-100 max-h-[540px] overflow-y-auto">
                  {products
                    .filter(
                      (p) =>
                        !inventorySearch.trim() ||
                        p.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
                        (p.nameEnglish || "").toLowerCase().includes(inventorySearch.toLowerCase())
                    )
                    .map((p) => {
                      const isExpanded = expandedInventoryId === p.id;
                      return (
                        <div key={p.id} className="p-3.5 hover:bg-slate-50/70">
                          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`px-2 py-0.5 rounded text-[10px] font-black ${
                                  p.condition === "used"
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-emerald-100 text-emerald-800"
                                }`}
                              >
                                {p.condition === "used" ? "مستعمل" : "جديد"}
                              </span>
                              <span className="font-black text-slate-900 truncate max-w-xs sm:max-w-md">
                                {p.name}
                              </span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="text-slate-500 font-bold">إجمالي الكمية:</span>
                              <input
                                type="number"
                                min={0}
                                value={p.stock}
                                onChange={(e) =>
                                  updateProductStock(p.id, Number(e.target.value) || 0)
                                }
                                className="w-16 px-2 py-1 rounded-lg border border-slate-200 bg-white font-black text-center"
                              />
                              {p.variants && p.variants.length > 0 && (
                                <button
                                  onClick={() =>
                                    setExpandedInventoryId(isExpanded ? null : p.id)
                                  }
                                  className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-[11px] font-bold flex items-center gap-1"
                                >
                                  <span>{p.variants.length} Variants</span>
                                  <ChevronDown
                                    className={`w-3.5 h-3.5 transition-transform ${
                                      isExpanded ? "rotate-180" : ""
                                    }`}
                                  />
                                </button>
                              )}
                            </div>
                          </div>

                          {isExpanded && p.variants && (
                            <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                              {p.variants.map((v) => (
                                <div
                                  key={v.sku}
                                  className="p-2.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2 text-[11px]"
                                >
                                  <div className="min-w-0">
                                    <div className="font-black text-slate-800 truncate">
                                      {v.color?.name} • {v.storage}
                                    </div>
                                    <div className="font-mono text-[10px] text-slate-400">
                                      {v.sku}
                                    </div>
                                  </div>
                                  <input
                                    type="number"
                                    min={0}
                                    value={v.stock}
                                    onChange={(e) =>
                                      updateVariantStock(
                                        p.id,
                                        v.sku,
                                        Number(e.target.value) || 0
                                      )
                                    }
                                    className="w-14 px-1.5 py-1 rounded border border-slate-300 font-black text-center"
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PROMOTIONS */}
          {activeTab === "promotions" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">إدارة العروض والخصومات</h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  تطبيق خصم جماعي بالنسبة المئوية على قسم معين أو على كل المنتجات دفعة واحدة.
                </p>
              </div>

              {/* Bulk discount card */}
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs max-w-xl space-y-4">
                <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
                  <Tag className="w-4 h-4 text-rose-500" />
                  <span>تطبيق خصم جماعي فوري</span>
                </h3>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">اختر القسم</label>
                  <select
                    value={promoCategory}
                    onChange={(e) => setPromoCategory(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                  >
                    <option value="all">كل أقسام المتجر</option>
                    {(categories.length > 0 ? categories : INITIAL_CATEGORIES).map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-600 block mb-1">نسبة الخصم المئوية (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="90"
                    value={promoPercent}
                    onChange={(e) => setPromoPercent(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-hidden focus:border-[#00C2CB]"
                    placeholder="مثال: 10 أو 15"
                  />
                </div>

                <button
                  onClick={handleApplyPromo}
                  className="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-black text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Flame className="w-4 h-4" />
                  <span>تطبيق الخصم فوراً</span>
                </button>
              </div>

              {/* Discounted products count */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs p-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-black text-slate-900">
                    المنتجات الخاضعة لخصومات حالياً ({onSaleProducts.length})
                  </span>
                  <button
                    onClick={() => {
                      bulkApplyDiscount("all", 0);
                      showToast("تم إلغاء جميع الخصومات من الكتالوج.");
                    }}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    إلغاء كل الخصومات
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {onSaleProducts.map((p) => (
                    <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={p.images?.[0] || "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=100&q=80"}
                          alt={p.name}
                          className="w-10 h-10 rounded-lg object-cover bg-white border border-slate-200"
                        />
                        <div>
                          <div className="text-xs font-bold text-slate-900">{p.name}</div>
                          <div className="text-[11px] font-black text-rose-600">خصم {p.discountPercentage}%</div>
                        </div>
                      </div>
                      <span className="text-xs font-black text-slate-900">{p.price.toLocaleString()} ج.م</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">الإعدادات والنسخ الاحتياطي</h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  تصدير بيانات المتجر كملف JSON، واستعادة بيانات الديمو التجريبية الأصلية عند الحاجة.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Backup & Export */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 text-slate-900 font-black text-sm">
                    <Download className="w-4 h-4 text-[#00C2CB]" />
                    <span>تصدير نسخة احتياطية من الكتالوج</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    قم بتحميل ملف JSON يحتوي على كامل المنتجات والمواصفات والأسعار الحالية لحفظها على جهازك.
                  </p>
                  <button
                    onClick={handleExportJSON}
                    className="mt-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#00C2CB] text-white text-xs font-black transition-colors flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>تحميل الكتالوج (JSON)</span>
                  </button>
                </div>

                {/* Reset to Demo */}
                <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center gap-2 text-rose-600 font-black text-sm">
                    <RefreshCw className="w-4 h-4" />
                    <span>استعادة البيانات الافتراضية (Demo Reset)</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    استعادة جميع هواتف آيفون وسامسونج والإكسسوارات الافتراضية الأصلية بأسعارها وصورها الأساسية.
                  </p>
                  <button
                    onClick={() => {
                      if (confirm("هل أنت متأكد من استعادة بيانات الديمو الافتراضية للمتجر؟ سيتم استبدال المنتجات الحالية.")) {
                        resetCatalogToDemo();
                        showToast("تمت استعادة البيانات الافتراضية للكتالوج بنجاح.");
                      }
                    }}
                    className="mt-2 px-4 py-2.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 text-xs font-black transition-colors flex items-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>استعادة البيانات الافتراضية</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Product Modal */}
      <ProductFormModal
        isOpen={isAddEditOpen}
        onClose={() => {
          setIsAddEditOpen(false);
          setEditingProduct(null);
        }}
        categories={categories.length > 0 ? categories : INITIAL_CATEGORIES}
        initialProduct={editingProduct}
        onSave={handleSaveProduct}
      />

      {/* Category Manager Modal */}
      <CategoryManagerModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={categories.length > 0 ? categories : INITIAL_CATEGORIES}
        onAddCategory={addCategory}
        onDeleteCategory={deleteCategory}
      />

      {/* Order Details Modal */}
      {viewingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-base font-black">تفاصيل الطلب #{viewingOrder.orderNumber}</h3>
                <p className="text-xs text-slate-400">
                  {new Date(viewingOrder.createdAt).toLocaleString("ar-EG")}
                </p>
              </div>
              <button
                onClick={() => setViewingOrder(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-400 block">العميل:</span>
                  <span className="font-black text-slate-900">{viewingOrder.customerName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">الموبايل:</span>
                  <span className="font-mono font-black text-slate-900" dir="ltr">
                    {viewingOrder.customerPhone}
                  </span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-slate-400 block">عنوان التوصيل:</span>
                  <span className="font-bold text-slate-800">
                    {viewingOrder.governorate}
                    {viewingOrder.city ? ` - ${viewingOrder.city}` : ""} — {viewingOrder.address}
                  </span>
                </div>
                {viewingOrder.notes && (
                  <div className="sm:col-span-2">
                    <span className="text-slate-400 block">ملاحظات العميل:</span>
                    <span className="font-bold text-amber-700">{viewingOrder.notes}</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <h4 className="font-black text-slate-800">المنتجات المطلوبة:</h4>
                {viewingOrder.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-black text-slate-900">{item.product.name}</div>
                      <div className="text-[11px] text-slate-500 font-bold mt-0.5">
                        {item.selectedCondition === "used" ? "كسر زيرو" : "جديد"}
                        {item.selectedColor ? ` • ${item.selectedColor.name}` : ""}
                        {item.selectedStorage ? ` • ${item.selectedStorage}` : ""}
                        {item.selectedSku ? ` • SKU: ${item.selectedSku}` : ""}
                      </div>
                    </div>
                    <div className="text-left shrink-0">
                      <div className="font-black text-[#00C2CB]">
                        {((item.unitPrice ?? item.product.price) * item.quantity).toLocaleString()} ج.م
                      </div>
                      <div className="text-[10px] text-slate-400">الكمية: {item.quantity}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between">
                <span className="font-bold">إجمالي الفاتورة:</span>
                <span className="text-lg font-black text-[#00C2CB]">
                  {viewingOrder.totalAmount.toLocaleString()} ج.م
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Operations Modal */}
      <BulkOperationsModal
        isOpen={isBulkOpen}
        onClose={() => setIsBulkOpen(false)}
        categories={categories.length > 0 ? categories : INITIAL_CATEGORIES}
        products={products}
        onApplyDiscount={bulkApplyDiscount}
        onResetToDemo={resetCatalogToDemo}
        onImportJSON={importProductsJSON}
      />
    </div>
  );
}
