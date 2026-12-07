'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { adminApi } from '@/lib/api';
import type { Product, ProductInput } from '@/lib/types';
import Thumb from './Thumb';

export interface ProductFormState {
  id?: number;
  name: string;
  imageUrl: string;
  description: string;
  features: string;
  warranty: string;
  price: string;
  category: string;
  bestseller: boolean;
  premium: boolean;
}

export const EMPTY_PRODUCT: ProductFormState = {
  name: '',
  imageUrl: '',
  description: '',
  features: '',
  warranty: '',
  price: '',
  category: '',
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
  bestseller: p.bestseller,
  premium: p.premium,
});

interface ProductFormProps {
  product: ProductFormState | null;
  categories: string[];
  onClose: () => void;
  onSaved: () => void;
}

export default function ProductForm({ product, categories, onClose, onSaved }: ProductFormProps) {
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
              <input className="input" value={form.imageUrl} onChange={set('imageUrl')} required type="url" placeholder="https://..." />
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

          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-3">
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
            <Field label="Kategoriya">
              <input className="input" list="pp-categories" value={form.category} onChange={set('category')} required placeholder="Audio" />
              <datalist id="pp-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </Field>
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
