"use client";

import { useEffect, useState } from "react";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "./seed-data";
import {
  CartItem,
  Category,
  CategoryId,
  Order,
  OrderStatus,
  Product,
  ProductColor,
  ProductCondition,
} from "./types";

const PRODUCTS_STORAGE_KEY = "dubai_store_products_v4";
const CATEGORIES_STORAGE_KEY = "dubai_store_categories_v4";
const CART_STORAGE_KEY = "dubai_store_cart_v4";
const WISHLIST_STORAGE_KEY = "dubai_store_wishlist_v4";
const ORDERS_STORAGE_KEY = "dubai_store_orders_v1";
const ADMIN_AUTH_KEY = "dubai_store_admin_auth_v2";
const ADMIN_ATTEMPTS_KEY = "dubai_store_admin_attempts_v2";
const ADMIN_LOCKOUT_KEY = "dubai_store_admin_lockout_v2";

type Listener = () => void;
const listeners = new Set<Listener>();
function notify() {
  listeners.forEach((listener) => listener());
}

// Initial realistic seed orders for the Admin Dashboard
const INITIAL_ORDERS: Order[] = [
  {
    id: "ord-1732981200001",
    orderNumber: "DS-2026-1048",
    customerName: "محمود حسن الشناوي",
    customerPhone: "01098765432",
    governorate: "القاهرة",
    city: "مدينة نصر",
    address: "شارع عباس العقاد، عمارة 45 الدور الثالث",
    notes: "برجاء الاتصال قبل التوصيل بنصف ساعة، المعاينة قبل الاستلام",
    items: [
      {
        product: INITIAL_PRODUCTS[0], // iPhone 16 Pro Max
        selectedColor: INITIAL_PRODUCTS[0].colors?.[0],
        selectedStorage: "256 جيجا",
        selectedCondition: "new",
        selectedSku: "DS-IP16PM-256-DT-NEW",
        unitPrice: 78500,
        quantity: 1,
      },
      {
        product: INITIAL_PRODUCTS.find((p) => p.id === "apple-20w-adapter") || INITIAL_PRODUCTS[0],
        selectedColor: { name: "أبيض", hex: "#FFFFFF" },
        unitPrice: 1150,
        quantity: 1,
      },
    ],
    totalAmount: 79650,
    paymentMethod: "cod",
    status: "processing",
    createdAt: "2026-11-28T14:30:00Z",
    updatedAt: "2026-11-29T10:15:00Z",
  },
  {
    id: "ord-1732981200002",
    orderNumber: "DS-2026-1042",
    customerName: "أحمد عبد العزيز",
    customerPhone: "01234567890",
    governorate: "الجيزة",
    city: "الدقي",
    address: "شارع مصدق، بجوار محطة مترو الدقي",
    notes: "تم تحويل دفعة جدية عبر إنستاباي",
    items: [
      {
        product: INITIAL_PRODUCTS.find((p) => p.id === "used-iphone-15-pro-max") || INITIAL_PRODUCTS[1],
        selectedColor: { name: "تيتانيوم طبيعي", hex: "#9E9993" },
        selectedStorage: "256 جيجا",
        selectedCondition: "used",
        selectedSku: "DS-IP15PM-256-NT-USD",
        unitPrice: 47500,
        quantity: 1,
      },
    ],
    totalAmount: 47500,
    paymentMethod: "instapay",
    status: "shipped",
    createdAt: "2026-11-27T18:20:00Z",
    updatedAt: "2026-11-29T12:00:00Z",
  },
  {
    id: "ord-1732981200003",
    orderNumber: "DS-2026-1035",
    customerName: "سارة إبراهيم فتحي",
    customerPhone: "01123456789",
    governorate: "الإسكندرية",
    city: "سموحة",
    address: "شارع فوزي معاذ، أمام نادي سموحة",
    notes: "طلب عبر الواتساب مع تأكيد التوصيل السريع",
    items: [
      {
        product: INITIAL_PRODUCTS.find((p) => p.id === "airpods-pro-2-usbc") || INITIAL_PRODUCTS[0],
        selectedColor: { name: "أبيض", hex: "#FFFFFF" },
        unitPrice: 11900,
        quantity: 1,
      },
    ],
    totalAmount: 11900,
    paymentMethod: "whatsapp",
    status: "delivered",
    createdAt: "2026-11-25T11:00:00Z",
    updatedAt: "2026-11-27T16:45:00Z",
  },
];

let productsState: Product[] = INITIAL_PRODUCTS;
let categoriesState: Category[] = INITIAL_CATEGORIES;
let cartState: CartItem[] = [];
let wishlistState: string[] = [];
let ordersState: Order[] = INITIAL_ORDERS;
let isAdminState = false;
let isInitialized = false;

function initStore() {
  if (typeof window === "undefined" || isInitialized) return;

  try {
    const savedProducts = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (savedProducts) {
      const parsed = JSON.parse(savedProducts);
      if (Array.isArray(parsed) && parsed.length > 0) {
        productsState = parsed;
      }
    } else {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    }

    const savedCategories = localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (savedCategories) {
      const parsed = JSON.parse(savedCategories);
      if (Array.isArray(parsed) && parsed.length > 0) {
        categoriesState = parsed;
      }
    } else {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES));
    }

    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (savedCart) {
      cartState = JSON.parse(savedCart);
    }

    const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (savedWishlist) {
      wishlistState = JSON.parse(savedWishlist);
    }

    const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (savedOrders) {
      const parsedOrders = JSON.parse(savedOrders);
      if (Array.isArray(parsedOrders) && parsedOrders.length > 0) {
        ordersState = parsedOrders;
      }
    } else {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
    }

    const savedAuth = sessionStorage.getItem(ADMIN_AUTH_KEY);
    if (savedAuth === "true") {
      isAdminState = true;
    }

    isInitialized = true;
  } catch (err) {
    console.error("Failed to initialize store from localStorage", err);
  }
}

export const Store = {
  getProducts(): Product[] {
    return productsState;
  },

  getCategories(): Category[] {
    return categoriesState;
  },

  getCart(): CartItem[] {
    return cartState;
  },

  getWishlist(): string[] {
    return wishlistState;
  },

  getOrders(): Order[] {
    return ordersState;
  },

  isAdminLoggedIn(): boolean {
    return isAdminState;
  },

  adminLogin(password: string): boolean {
    if (typeof window === "undefined") return false;

    // Rate limiting: max 5 attempts per 15-minute window
    const now = Date.now();
    const lockoutUntil = Number(sessionStorage.getItem(ADMIN_LOCKOUT_KEY) || "0");
    if (now < lockoutUntil) {
      return false; // Still locked out
    }

    const attemptsRaw = sessionStorage.getItem(ADMIN_ATTEMPTS_KEY);
    let attempts: { count: number; firstAt: number } = attemptsRaw
      ? JSON.parse(attemptsRaw)
      : { count: 0, firstAt: now };

    if (now - attempts.firstAt > 15 * 60 * 1000) {
      attempts = { count: 0, firstAt: now };
    }

    if (password === "dubai2026") {
      isAdminState = true;
      sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      sessionStorage.removeItem(ADMIN_ATTEMPTS_KEY);
      sessionStorage.removeItem(ADMIN_LOCKOUT_KEY);
      notify();
      return true;
    }

    attempts.count += 1;
    if (attempts.count >= 5) {
      sessionStorage.setItem(ADMIN_LOCKOUT_KEY, String(now + 15 * 60 * 1000));
      sessionStorage.removeItem(ADMIN_ATTEMPTS_KEY);
    } else {
      sessionStorage.setItem(ADMIN_ATTEMPTS_KEY, JSON.stringify(attempts));
    }
    return false;
  },

  adminGetLockoutInfo(): { isLockedOut: boolean; remainingMs: number; attemptsLeft: number } {
    if (typeof window === "undefined") return { isLockedOut: false, remainingMs: 0, attemptsLeft: 5 };
    const now = Date.now();
    const lockoutUntil = Number(sessionStorage.getItem(ADMIN_LOCKOUT_KEY) || "0");
    if (now < lockoutUntil) {
      return { isLockedOut: true, remainingMs: lockoutUntil - now, attemptsLeft: 0 };
    }
    const attemptsRaw = sessionStorage.getItem(ADMIN_ATTEMPTS_KEY);
    const attempts: { count: number; firstAt: number } = attemptsRaw
      ? JSON.parse(attemptsRaw)
      : { count: 0, firstAt: now };
    return { isLockedOut: false, remainingMs: 0, attemptsLeft: Math.max(0, 5 - attempts.count) };
  },

  adminLogout() {
    isAdminState = false;
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(ADMIN_AUTH_KEY);
    }
    notify();
  },

  // Product CRUD
  addProduct(product: Omit<Product, "id" | "createdAt">): Product {
    const newProduct: Product = {
      ...product,
      id: `dubai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    productsState = [newProduct, ...productsState];
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
    return newProduct;
  },

  updateProduct(updated: Product) {
    productsState = productsState.map((p) => (p.id === updated.id ? updated : p));
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
  },

  deleteProduct(productId: string) {
    productsState = productsState.filter((p) => p.id !== productId);
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    this.removeFromCart(productId);
    notify();
  },

  toggleProductStock(productId: string) {
    productsState = productsState.map((p) => {
      if (p.id === productId) {
        return {
          ...p,
          isAvailable: !p.isAvailable,
          stock: !p.isAvailable ? Math.max(5, p.stock) : 0,
        };
      }
      return p;
    });
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
  },

  updateProductStock(productId: string, stock: number) {
    const safeStock = Math.max(0, Math.floor(stock));
    productsState = productsState.map((p) =>
      p.id === productId ? { ...p, stock: safeStock, isAvailable: safeStock > 0 } : p
    );
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
  },

  updateProductPrice(productId: string, price: number) {
    const safePrice = Math.max(0, Math.round(price));
    productsState = productsState.map((p) =>
      p.id === productId ? { ...p, price: safePrice } : p
    );
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
  },

  updateVariantStock(productId: string, sku: string, stock: number) {
    const safeStock = Math.max(0, Math.floor(stock));
    productsState = productsState.map((p) => {
      if (p.id !== productId || !p.variants) return p;
      const updatedVariants = p.variants.map((v) =>
        v.sku === sku ? { ...v, stock: safeStock, isAvailable: safeStock > 0 } : v
      );
      const totalStock = updatedVariants.reduce((sum, v) => sum + v.stock, 0);
      return {
        ...p,
        variants: updatedVariants,
        stock: totalStock,
        isAvailable: totalStock > 0,
      };
    });
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
  },

  bulkApplyDiscount(category: string, discountPercentage: number) {
    productsState = productsState.map((p) => {
      if (category === "all" || p.category === category) {
        const originalPrice = p.originalPrice || p.price;
        const newPrice = Math.round(originalPrice * (1 - discountPercentage / 100));
        return {
          ...p,
          originalPrice,
          price: newPrice,
          discountPercentage,
        };
      }
      return p;
    });
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    notify();
  },

  resetCatalogToDemo() {
    productsState = INITIAL_PRODUCTS;
    categoriesState = INITIAL_CATEGORIES;
    ordersState = INITIAL_ORDERS;
    if (typeof window !== "undefined") {
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(INITIAL_CATEGORIES));
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(INITIAL_ORDERS));
    }
    notify();
  },

  importProductsJSON(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed) && parsed.length > 0) {
        productsState = parsed;
        if (typeof window !== "undefined") {
          localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
        }
        notify();
        return true;
      }
      return false;
    } catch {
      return false;
    }
  },

  // Category Actions
  addCategory(category: Category) {
    categoriesState = [...categoriesState, category];
    if (typeof window !== "undefined") {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categoriesState));
    }
    notify();
  },

  deleteCategory(categoryId: CategoryId) {
    categoriesState = categoriesState.filter((c) => c.id !== categoryId);
    if (typeof window !== "undefined") {
      localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categoriesState));
    }
    notify();
  },

  // Cart Actions
  addToCart(
    product: Product,
    color?: ProductColor,
    storage?: string,
    quantity = 1,
    condition?: ProductCondition,
    sku?: string,
    unitPrice?: number
  ) {
    if (!product.isAvailable || product.stock <= 0) {
      return;
    }

    const calculatedPrice =
      unitPrice !== undefined
        ? unitPrice
        : storage && product.storagePricing?.[storage]
        ? product.storagePricing[storage]
        : product.price;

    const existingIndex = cartState.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedColor?.name === color?.name &&
        item.selectedStorage === storage &&
        item.selectedCondition === (condition || product.condition)
    );

    if (existingIndex > -1) {
      cartState[existingIndex].quantity += quantity;
      if (unitPrice !== undefined) {
        cartState[existingIndex].unitPrice = unitPrice;
      }
    } else {
      cartState.push({
        product,
        selectedColor: color || product.colors?.[0],
        selectedStorage: storage || product.storageOptions?.[0],
        selectedCondition: condition || product.condition,
        selectedSku: sku,
        unitPrice: calculatedPrice,
        quantity,
      });
    }

    if (typeof window !== "undefined") {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
    }
    notify();
  },

  updateCartQty(index: number, quantity: number) {
    if (quantity <= 0) {
      cartState.splice(index, 1);
    } else {
      cartState[index].quantity = quantity;
    }
    if (typeof window !== "undefined") {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
    }
    notify();
  },

  removeFromCart(productId: string) {
    cartState = cartState.filter((item) => item.product.id !== productId);
    if (typeof window !== "undefined") {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
    }
    notify();
  },

  clearCart() {
    cartState = [];
    if (typeof window !== "undefined") {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
    }
    notify();
  },

  // Wishlist Actions
  toggleWishlist(productId: string) {
    if (wishlistState.includes(productId)) {
      wishlistState = wishlistState.filter((id) => id !== productId);
    } else {
      wishlistState.push(productId);
    }
    if (typeof window !== "undefined") {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistState));
    }
    notify();
  },

  // Order Actions (Checkout & Order Management)
  createOrder(orderData: {
    customerName: string;
    customerPhone: string;
    governorate: string;
    city?: string;
    address: string;
    notes?: string;
    items: CartItem[];
    totalAmount: number;
    paymentMethod: "cod" | "instapay" | "vodafone_cash" | "whatsapp";
  }): Order {
    const timestamp = Date.now();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder: Order = {
      ...orderData,
      id: `ord-${timestamp}`,
      orderNumber: `DS-2026-${randomSuffix}`,
      status: "pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    ordersState = [newOrder, ...ordersState];

    // Decrement product / variant inventory for ordered items
    orderData.items.forEach((item) => {
      productsState = productsState.map((p) => {
        if (p.id !== item.product.id) return p;
        let updatedVariants = p.variants;
        if (p.variants && item.selectedSku) {
          updatedVariants = p.variants.map((v) => {
            if (v.sku !== item.selectedSku) return v;
            const nextVStock = Math.max(0, v.stock - item.quantity);
            return { ...v, stock: nextVStock, isAvailable: nextVStock > 0 };
          });
        }
        const nextStock = Math.max(0, p.stock - item.quantity);
        return {
          ...p,
          variants: updatedVariants,
          stock: nextStock,
          isAvailable: nextStock > 0,
        };
      });
    });

    if (typeof window !== "undefined") {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(ordersState));
      localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(productsState));
    }
    this.clearCart();
    notify();
    return newOrder;
  },

  updateOrderStatus(orderId: string, status: OrderStatus) {
    ordersState = ordersState.map((o) =>
      o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
    );
    if (typeof window !== "undefined") {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(ordersState));
    }
    notify();
  },

  deleteOrder(orderId: string) {
    ordersState = ordersState.filter((o) => o.id !== orderId);
    if (typeof window !== "undefined") {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(ordersState));
    }
    notify();
  },
};

export function useDubaiStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    initStore();
    const handler = () => setTick((t) => t + 1);
    listeners.add(handler);
    setTick((t) => t + 1);
    return () => {
      listeners.delete(handler);
    };
  }, []);

  const products = Store.getProducts();
  const categories = Store.getCategories();
  const cart = Store.getCart();
  const wishlist = Store.getWishlist();
  const orders = Store.getOrders();
  const isAdminLoggedIn = Store.isAdminLoggedIn();

  const cartTotalAmount = cart.reduce(
    (sum, item) => sum + (item.unitPrice ?? item.product.price) * item.quantity,
    0
  );
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return {
    products,
    categories,
    cart,
    wishlist,
    orders,
    isAdminLoggedIn,
    cartTotalAmount,
    cartItemCount,
    adminLogin: Store.adminLogin.bind(Store),
    adminLogout: Store.adminLogout.bind(Store),
    adminGetLockoutInfo: Store.adminGetLockoutInfo.bind(Store),
    addProduct: Store.addProduct.bind(Store),
    updateProduct: Store.updateProduct,
    deleteProduct: Store.deleteProduct.bind(Store),
    toggleProductStock: Store.toggleProductStock,
    updateProductStock: Store.updateProductStock,
    updateProductPrice: Store.updateProductPrice,
    updateVariantStock: Store.updateVariantStock,
    bulkApplyDiscount: Store.bulkApplyDiscount,
    resetCatalogToDemo: Store.resetCatalogToDemo,
    importProductsJSON: Store.importProductsJSON,
    addCategory: Store.addCategory,
    deleteCategory: Store.deleteCategory,
    addToCart: Store.addToCart,
    updateCartQty: Store.updateCartQty,
    removeFromCart: Store.removeFromCart,
    clearCart: Store.clearCart,
    toggleWishlist: Store.toggleWishlist,
    createOrder: Store.createOrder.bind(Store),
    updateOrderStatus: Store.updateOrderStatus,
    deleteOrder: Store.deleteOrder,
  };
}
