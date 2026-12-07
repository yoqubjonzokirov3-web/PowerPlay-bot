// ── Backend ma'lumot turlari ─────────────────────────

export interface ProductColor {
  name: string;
  hex: string;
  /** Shu rangdagi rasm; bo'lmasa — mahsulotning asosiy rasmi */
  imageUrl?: string;
  /** Shu rangning narxi (USD); bo'lmasa — mahsulot narxi */
  price?: number;
}

export interface Product {
  id: number;
  imageUrl: string;
  name: string;
  description: string;
  features: string[];
  warranty: string | null;
  price: number; // USD, ranglar ichida eng arzoni
  category: string;
  brand: string;
  colors: ProductColor[];
  bestseller: boolean;
  premium: boolean;
}

export interface PaymentMethod {
  id: string;
  label: string;
}

export interface ShopConfig {
  shopName: string;
  currency: string;
  address: string;
  mapUrl: string;
  phones: string[];
  paymentMethods: PaymentMethod[];
  /** Yetkazib berishning eng kam narxi (USD). Aniq narx manzilga qarab belgilanadi */
  deliveryPrice: number;
  categories: string[];
}

export interface Me {
  telegramId: string;
  name: string;
  username: string | null;
  phone: string | null;
  isDev: boolean;
}

export type OrderStatus = 'kutilmoqda' | 'yetkazildi';

export interface OrderItem {
  productId: number | null;
  name: string;
  color?: string | null;
  imageUrl: string;
  price: number;
  qty: number;
  bump?: boolean;
}

export interface OrderUser {
  id: number;
  telegramId: string;
  name: string;
  username: string | null;
  phone: string | null;
}

export interface Order {
  id: number;
  items: OrderItem[];
  total: number;
  location: string;
  latitude: number | null;
  longitude: number | null;
  paymentMethod: string;
  status: OrderStatus;
  createdAt: string;
  user?: OrderUser;
}

export interface NewOrder {
  items: { productId: number; qty: number; color: string | null }[];
  phone: string;
  location: string;
  latitude: number | null;
  longitude: number | null;
  paymentMethod: string;
}

export interface AdminStats {
  total: number;
  pending: number;
  delivered: number;
  revenue: number;
  today: number;
  customers: number;
}

export type ProductInput = Omit<Product, 'id'>;

// ── Mini App holati ──────────────────────────────────

export type Tab = 'home' | 'catalog' | 'cart' | 'info' | 'profile';

export interface SavedAddress {
  id: string;
  label: string;
  address: string;
  lat: number | null;
  lng: number | null;
}

export interface CartLine {
  productId: number;
  qty: number;
  /** Tanlangan rang nomi (rangsiz mahsulotda — null) */
  color?: string | null;
}

// ── Telegram WebApp (faqat ishlatiladigan qismi) ─────

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  language_code?: string;
}

type Callback = () => void;

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: { user?: TelegramUser };
  version: string;
  isVersionAtLeast(version: string): boolean;
  ready(): void;
  expand(): void;
  close(): void;
  openLink(url: string): void;
  showConfirm(message: string, cb: (ok: boolean) => void): void;
  setHeaderColor(color: string): void;
  setBackgroundColor(color: string): void;
  setBottomBarColor(color: string): void;
  disableVerticalSwipes(): void;
  requestContact(cb: (ok: boolean, res?: { responseUnsafe?: { contact?: { phone_number?: string } } }) => void): void;
  BackButton: { show(): void; hide(): void; onClick(cb: Callback): void; offClick(cb: Callback): void };
  HapticFeedback: {
    impactOccurred(style: 'light' | 'medium' | 'heavy'): void;
    notificationOccurred(type: 'success' | 'error' | 'warning'): void;
    selectionChanged(): void;
  };
  CloudStorage: {
    getItem(key: string, cb: (err: unknown, value?: string) => void): void;
    setItem(key: string, value: string): void;
  };
  LocationManager?: {
    isLocationAvailable: boolean;
    isAccessRequested: boolean;
    isAccessGranted: boolean;
    init(cb: Callback): void;
    getLocation(cb: (loc: { latitude: number; longitude: number } | null) => void): void;
    openSettings?(): void;
  };
}

declare global {
  interface Window {
    Telegram?: { WebApp: TelegramWebApp };
  }
}
