import type { AdminStats, Me, NewOrder, Order, OrderStatus, OrderUpdate, PaymentSettings, Product, ProductInput, ShopConfig } from './types';
import { storage } from './utils';
import { tr } from '@/store/langStore';

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  networkError?: string;
  /** Javob JSON emas, fayl */
  blob?: boolean;
}

async function request<T>(path: string, { method = 'GET', body, headers = {}, networkError, blob }: RequestOptions = {}): Promise<T> {
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res: Response;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(networkError ?? tr('common.networkError'), 0);
  }

  if (blob && res.ok) return (await res.blob()) as T;
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(data?.error || tr('common.serverError'), res.status);
  return data as T;
}

// ── Mini App (Telegram initData bilan) ───────────────

const tgHeaders = (): Record<string, string> => {
  const initData = typeof window !== 'undefined' ? window.Telegram?.WebApp?.initData : '';
  return initData ? { 'X-Telegram-Init-Data': initData } : {};
};

export const shopApi = {
  products: () => request<Product[]>('/client/products'),
  config: () => request<ShopConfig>('/client/config'),
  me: () => request<Me>('/client/me', { headers: tgHeaders() }),
  orders: () => request<Order[]>('/client/orders', { headers: tgHeaders() }),
  createOrder: (payload: NewOrder) =>
    request<{ order: Order; notified: boolean }>('/client/orders', { method: 'POST', body: payload, headers: tgHeaders() }),
  /** To'lov usullari xabarini botga qayta yuborish */
  requestPayment: (id: number) =>
    request<{ notified: boolean }>(`/client/orders/${id}/payment`, { method: 'POST', headers: tgHeaders() }),
};

// ── Admin panel (JWT bilan) ──────────────────────────

const TOKEN_KEY = 'pp_admin_token';
export const LOGOUT_EVENT = 'pp:logout';

export const adminAuth = {
  get token(): string | null {
    return storage.get<string | null>(TOKEN_KEY, null);
  },
  set(token: string) {
    storage.set(TOKEN_KEY, token);
  },
  clear() {
    storage.remove(TOKEN_KEY);
  },
};

async function adminRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const headers: Record<string, string> = {};
  const token = adminAuth.token;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    return await request<T>(`/admin${path}`, {
      ...options,
      headers,
      networkError: "Serverga ulanib bo'lmadi. Backend ishlayotganini tekshiring.",
    });
  } catch (err) {
    if (err instanceof ApiError && err.status === 401 && path !== '/login') {
      adminAuth.clear();
      window.dispatchEvent(new Event(LOGOUT_EVENT));
    }
    throw err;
  }
}

export const adminApi = {
  login: (username: string, password: string) =>
    adminRequest<{ token: string; username: string }>('/login', { method: 'POST', body: { username, password } }),
  stats: () => adminRequest<AdminStats>('/stats'),
  orders: () => adminRequest<Order[]>('/orders'),
  agreeOrder: (id: number, data: { price: number; delivery: number; som: number | null }) =>
    adminRequest<OrderUpdate>(`/orders/${id}/agree`, { method: 'PATCH', body: data }),
  setOrderStatus: (id: number, status: OrderStatus) =>
    adminRequest<OrderUpdate>(`/orders/${id}/status`, { method: 'PATCH', body: { status } }),
  receipt: (id: number) => adminRequest<Blob>(`/orders/${id}/receipt`, { blob: true }),
  rejectReceipt: (id: number) => adminRequest<OrderUpdate>(`/orders/${id}/reject-receipt`, { method: 'POST' }),
  deleteOrder: (id: number) => adminRequest<null>(`/orders/${id}`, { method: 'DELETE' }),
  products: () => adminRequest<Product[]>('/products'),
  createProduct: (data: ProductInput) => adminRequest<Product>('/products', { method: 'POST', body: data }),
  updateProduct: (id: number, data: Partial<ProductInput>) =>
    adminRequest<Product>(`/products/${id}`, { method: 'PUT', body: data }),
  paymentSettings: () => adminRequest<PaymentSettings>('/settings/payment'),
  savePaymentSettings: (data: PaymentSettings) => adminRequest<PaymentSettings>('/settings/payment', { method: 'PUT', body: data }),
  deleteProduct: (id: number) => adminRequest<null>(`/products/${id}`, { method: 'DELETE' }),
};
