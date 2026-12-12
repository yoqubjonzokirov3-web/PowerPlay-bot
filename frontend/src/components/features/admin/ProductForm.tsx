'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { LoaderCircle, Plus, Trash2 } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { adminApi } from '@/lib/api';
import type { Product, ProductInput } from '@/lib/types';
import Thumb from './Thumb';

export interface ColorRow {
  name: string;
  hex: string;
  imageUrl: string;
  price: string;
}

export interface ProductFormState {
  id?: number;
  name: string;
  imageUrl: string;
  description: string;
  features: string;
  warranty: string;
  price: string;
  category: string;
  brand: string;
  colors: ColorRow[];
  bestseller: boolean;
  premium: boolean;
}

const NEW_COLOR: ColorRow = { name: '', hex: '#1d1d1f', imageUrl: '', price: '' };

export const EMPTY_PRODUCT: ProductFormState = {
  name: '',
  imageUrl: '',
  description: '',
  features: '',
  warranty: '',
  price: '',
  category: '',
  brand: '',
  colors: [],
  bestseller: false,
  premium: false,
};

export const toFormState = (p: Product): ProductFormState => ({
  id: p.id,
  name: p.name,
  imageUrl: p.imageUrl,
  description: p.description,
  features: (p.features ?? []).join('\n'),
  warranty: p.warranty ?? '',
  price: String(p.price),
  category: p.category,
  brand: p.brand ?? '',
  colors: (p.colors ?? []).map((c) => ({ name: c.name, hex: c.hex, imageUrl: c.imageUrl ?? '', price: c.price === undefined ? '' : String(c.price) })),
  bestseller: p.bestseller,
  premium: p.premium,
});

interface ProductFormProps {
  product: ProductFormState | null;
  categories: string[];
  brands: string[];
  onClose: () => void;
  onSaved: () => void;
}

export default function ProductForm({ product, categories, brands, onClose, onSaved }: ProductFormProps) {
  const [form, setForm] = useState<ProductFormState>(product ?? EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(product ?? EMPTY_PRODUCT);
    setError('');
  }, [product]);

  const isEdit = product?.id !== undefined;

  const set =
    (key: keyof ProductFormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const target = e.target;
      const value = target instanceof HTMLInputElement && target.type === 'checkbox' ? target.checked : target.value;
      setForm((f) => ({ ...f, [key]: value }));
    };

  const setColor = (i: number, key: keyof ColorRow, value: string) =>
    setForm((f) => ({ ...f, colors: f.colors.map((c, idx) => (idx === i ? { ...c, [key]: value } : c)) }));
  const addColor = () => setForm((f) => ({ ...f, colors: [...f.colors, { ...NEW_COLOR }] }));
  const removeColor = (i: number) => setForm((f) => ({ ...f, colors: f.colors.filter((_, idx) => idx !== i) }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const payload: ProductInput = {
      name: form.name,
      imageUrl: form.imageUrl,
      description: form.description,
      features: form.features.split('\n'),
      warranty: form.warranty,
      price: Number(form.price.replace(',', '.')),
      category: form.category,
      brand: form.brand,
      colors: form.colors
        .filter((c) => c.name.trim())
        .map((c) => ({
          name: c.name.trim(),
          hex: c.hex,
          ...(c.imageUrl.trim() ? { imageUrl: c.imageUrl.trim() } : {}),
          ...(c.price.trim() ? { price: Number(c.price.replace(',', '.')) } : {}),
        })),
      bestseller: form.bestseller,
      premium: form.premium,
    };
    setSaving(true);
    try {
      if (product?.id !== undefined) await adminApi.updateProduct(product.id, payload);
      else await adminApi.createProduct(payload);
      onSaved();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={Boolean(product)} title={isEdit ? 'Aksessuarni tahrirlash' : 'Yangi aksessuar'} onClose={onClose} width="max-w-[640px]">
      <form onSubmit={submit}>
        <div className="grid gap-4 px-6 py-5 sm:grid-cols-[132px_1fr]">
          <div>
            <Thumb src={form.imageUrl} size="h-[132px] w-[132px]" />
          </div>
          <div className="space-y-4">
            <Field label="Nomi">
              <input className="input" value={form.name} onChange={set('name')} required placeholder="Masalan: Simsiz quloqchin" />
            </Field>
            <Field label="Rasm URL">
              <input className="input" value={form.imageUrl} onChange={set('imageUrl')} required placeholder="https://... yoki /products/rasm.webp" />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field label="Ta'rifi">
              <textarea className="input" rows={3} value={form.description} onChange={set('description')} placeholder="Qisqacha tavsif" />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field label="Afzalliklari va tarkibi" hint="Har bir qatorga bittadan — Mini App'da bullet-point bo'lib chiqadi">
              <textarea className="input" rows={4} value={form.features} onChange={set('features')} placeholder={'Bluetooth 5.3\n30 soat ishlash'} />
            </Field>
          </div>

          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
            <Field label="Narxi ($)">
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[14px] font-semibold text-muted">$</span>
                <input
                  className="input pl-7"
                  type="number"
                  min="0.01"
                  step="0.01"
                  inputMode="decimal"
                  value={form.price}
                  onChange={set('price')}
                  required
                  placeholder="24.99"
                />
              </div>
            </Field>
            <Field label="Kafolat">
              <input className="input" value={form.warranty} onChange={set('warranty')} maxLength={60} placeholder="Masalan: 12 oy" />
            </Field>
          </div>

          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2">
            <Field label="Kategoriya" hint="Mini App'da avval kategoriya, keyin brend tanlanadi">
              <input className="input" list="pp-categories" value={form.category} onChange={set('category')} required placeholder="Simsiz quloqchinlar" />
              <datalist id="pp-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
            <Field label="Brend">
              <input className="input" list="pp-brands" value={form.brand} onChange={set('brand')} required placeholder="JBL" />
              <datalist id="pp-brands">
                {brands.map((b) => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </Field>
          </div>

          <div className="sm:col-span-2">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-[13px] font-medium text-ink/70">Ranglar</span>
              <button type="button" onClick={addColor} className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-semibold text-brand hover:bg-brand-50">
                <Plus size={15} /> Rang qo'shish
              </button>
            </div>
            {form.colors.length === 0 ? (
              <p className="rounded-xl border border-dashed border-line px-3.5 py-3 text-[12.5px] text-muted">
                Rang qo'shilmagan — mahsulot rang tanlovisiz sotiladi
              </p>
            ) : (
              <div className="space-y-2">
                {form.colors.map((c, i) => (
                  <div key={i} className="grid grid-cols-[44px_1fr_32px] items-center gap-2 rounded-xl bg-soft p-2 sm:grid-cols-[44px_140px_1fr_96px_32px]">
                    <input
                      type="color"
                      value={c.hex}
                      onChange={(e) => setColor(i, 'hex', e.target.value)}
                      className="h-10 w-11 cursor-pointer rounded-lg border border-line bg-white p-1"
                      aria-label="Rang"
                    />
                    <input className="input" value={c.name} onChange={(e) => setColor(i, 'name', e.target.value)} placeholder="Qora" required />
                    <input
                      className="input col-span-3 sm:col-span-1"
                      value={c.imageUrl}
                      onChange={(e) => setColor(i, 'imageUrl', e.target.value)}
                      placeholder="Rasm URL (ixtiyoriy)"
                    />
                    <input
                      className="input col-span-2 sm:col-span-1"
                      type="number"
                      min="0.01"
                      step="0.01"
                      inputMode="decimal"
                      value={c.price}
                      onChange={(e) => setColor(i, 'price', e.target.value)}
                      placeholder="Narx $"
                      title="Bo'sh qolsa — mahsulot narxi"
                    />
                    <button
                      type="button"
                      onClick={() => removeColor(i)}
                      className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-rose-50 hover:text-danger"
                      aria-label="Rangni o'chirish"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                ))}
                <p className="text-[12px] text-muted">Narx bo'sh qolsa — mahsulot narxi ishlatiladi. Rasm bo'sh qolsa — asosiy rasm.</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Check label="🔥 Eng ko'p sotilgan" checked={form.bestseller} onChange={set('bestseller')} />
            <Check label="💎 Premium" checked={form.premium} onChange={set('premium')} />
          </div>

          {error && <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-[13px] font-medium text-rose-600 sm:col-span-2">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
          <button type="button" onClick={onClose} className="h-10 rounded-xl px-4 text-[14px] font-medium text-ink/70 hover:bg-soft">
            Bekor qilish
          </button>
          <button disabled={saving} className="flex h-10 items-center gap-2 rounded-xl bg-ink px-5 text-[14px] font-semibold text-white disabled:opacity-60">
            {saving && <LoaderCircle size={16} className="animate-spin" />}
            {isEdit ? 'Saqlash' : "Qo'shish"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink/70">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[12px] text-muted">{hint}</span>}
    </label>
  );
}

interface CheckProps {
  label: string;
  checked: boolean;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

function Check({ label, checked, onChange }: CheckProps) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
        checked ? 'border-brand bg-brand-50' : 'border-line'
      }`}
    >
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 accent-[#4f46e5]" />
      {label}
    </label>
  );
}
