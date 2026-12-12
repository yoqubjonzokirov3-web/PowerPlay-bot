// ── Pul (USD) ────────────────────────────────────────

const usdWhole = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const usdCents = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const toCents = (usd: number | string | null | undefined): number => Math.round((Number(usd) || 0) * 100);

export const money = (usd: number | string | null | undefined): string => {
  const c = toCents(usd);
  return c % 100 === 0 ? usdWhole.format(c / 100) : usdCents.format(c / 100);
};

/** 1690000 → "1 690 000 so'm" */
export const som = (value: number, unit = "so'm"): string => `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${unit}`;

// ── Telefon va sana ──────────────────────────────────

export const prettyPhone = (p: string): string =>
  String(p).replace(/^\+998(\d{2})(\d{3})(\d{2})(\d{2})$/, '+998 $1 $2 $3 $4');

const pad = (n: number) => String(n).padStart(2, '0');
const MONTHS = {
  uz: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'],
  ru: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
};

export function dateTime(value: string | Date, lang: 'uz' | 'ru' = 'uz'): string {
  const d = new Date(value);
  return `${d.getDate()} ${MONTHS[lang][d.getMonth()]}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function date(value: string | Date): string {
  const d = new Date(value);
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
}

export function time(value: string | Date, withSeconds = false): string {
  const d = new Date(value);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}${withSeconds ? `:${pad(d.getSeconds())}` : ''}`;
}

export const PAYMENT_LABELS: Record<string, string> = {
  naqd: "Do'konda naqd",
  terminal: 'Terminal',
  click: 'Click',
  payme: 'Payme',
  paynet: 'Paynet',
  karta: 'Karta',
};

// ── localStorage (private rejimda ham xatosiz) ───────

export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : (JSON.parse(v) as T);
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* private mode */
    }
  },
  remove(key: string): void {
    try {
      localStorage.removeItem(key);
    } catch {
      /* private mode */
    }
  },
};

export const cx = (...classes: Array<string | false | null | undefined>): string => classes.filter(Boolean).join(' ');
