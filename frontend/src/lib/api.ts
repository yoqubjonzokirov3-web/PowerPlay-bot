import type { AdminStats, Me, NewOrder, Order, OrderStatus, Product, ProductInput, ShopConfig } from './types';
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
}

async function request<T>(path: string, { method = 'GET', body, headers = {}, networkError }: RequestOptions = {}): Promise<T> {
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
  orders: (status?: OrderStatus) => adminRequest<Order[]>(`/orders${status ? `?status=${status}` : ''}`),
  setOrderStatus: (id: number, status: OrderStatus) =>
    adminRequest<Order>(`/orders/${id}/status`, { method: 'PATCH', body: { status } }),
  deleteOrder: (id: number) => adminRequest<null>(`/orders/${id}`, { method: 'DELETE' }),
  products: () => adminRequest<Product[]>('/products'),
  createProduct: (data: ProductInput) => adminRequest<Product>('/products', { method: 'POST', body: data }),
  updateProduct: (id: number, data: Partial<ProductInput>) =>
    adminRequest<Product>(`/products/${id}`, { method: 'PUT', body: data }),
  deleteProduct: (id: number) => adminRequest<null>(`/products/${id}`, { method: 'DELETE' }),
};
