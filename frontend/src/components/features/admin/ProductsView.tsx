'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Package, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import EmptyState from '@/components/ui/EmptyState';
import ErrorBar from '@/components/ui/ErrorBar';
import PageHeader from '@/components/ui/PageHeader';
import { adminApi } from '@/lib/api';
import type { Product } from '@/lib/types';
import { money } from '@/lib/utils';
import ProductForm, { EMPTY_PRODUCT, toFormState, type ProductFormState } from './ProductForm';
import Thumb from './Thumb';

export default function ProductsView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<ProductFormState | null>(null);
  const [toDelete, setToDelete] = useState<Product | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      setProducts(await adminApi.products());
      setError('');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const categories = useMemo(() => [...new Set(products.map((p) => p.category))].sort(), [products]);
  const brands = useMemo(() => [...new Set(products.map((p) => p.brand).filter(Boolean))].sort(), [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? products.filter((p) => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q)) : products;
  }, [products, query]);

  const confirmDelete = async () => {
    if (!toDelete) return;
    setBusy(true);
    try {
      await adminApi.deleteProduct(toDelete.id);
      setToDelete(null);
      load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <PageHeader title="Mahsulotlar" subtitle={`${products.length} ta aksessuar`}>
        <button
          onClick={() => setEditing({ ...EMPTY_PRODUCT })}
          className="flex h-10 items-center gap-2 rounded-xl bg-ink px-4 text-[13.5px] font-semibold text-white hover:bg-ink/90"
        >
          <Plus size={17} /> Yangi aksessuar
        </button>
      </PageHeader>

      <label className="relative mt-6 block w-full sm:w-72">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input className="input pl-10" placeholder="Nomi, brend yoki kategoriya..." value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>

      <ErrorBar message={error} onRetry={load} />

      <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[1040px] text-left text-[13.5px]">
          <thead className="bg-soft text-[12px] font-semibold uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3">Rasm</th>
              <th className="px-4 py-3">Nomi</th>
              <th className="px-4 py-3">Kategoriya / brend</th>
              <th className="px-4 py-3">Ranglar</th>
              <th className="px-4 py-3 text-right">Narxi</th>
              <th className="px-4 py-3">Kafolat</th>
              <th className="px-4 py-3">Belgilar</th>
              <th className="px-4 py-3 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {loading &&
              [0, 1, 2].map((i) => (
                <tr key={i}>
                  <td colSpan={8} className="px-4 py-4">
                    <div className="h-10 animate-pulse rounded-lg bg-soft" />
                  </td>
                </tr>
              ))}
            {!loading &&
              visible.map((p) => (
                <tr key={p.id} className="hover:bg-soft/60">
                  <td className="px-4 py-3">
                    <Thumb src={p.imageUrl} />
                  </td>
                  <td className="max-w-[320px] px-4 py-3">
                    <p className="font-semibold">{p.name}</p>
                    <p className="line-clamp-1 text-[12.5px] text-muted">{p.description}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="whitespace-nowrap rounded-full bg-soft px-2.5 py-1 text-[12.5px] font-medium">{p.category}</span>
                    {p.brand && <p className="mt-1 pl-1 text-[12.5px] font-semibold text-ink/70">{p.brand}</p>}
                  </td>
                  <td className="px-4 py-3">
                    {p.colors.length ? (
                      <div className="flex max-w-[120px] flex-wrap gap-1" title={p.colors.map((c) => c.name).join(', ')}>
                        {p.colors.map((c) => (
                          <span key={c.name} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: c.hex }} />
                        ))}
                      </div>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-right font-bold">{money(p.price)}</td>
                  <td className="whitespace-nowrap px-4 py-3">{p.warranty || <span className="text-muted">—</span>}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 whitespace-nowrap">
                      {p.bestseller && (
                        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11.5px] font-semibold text-amber-700">🔥 Xit</span>
                      )}
                      {p.premium && (
                        <span className="rounded-full bg-violet-50 px-2 py-0.5 text-[11.5px] font-semibold text-violet-700">💎 Premium</span>
                      )}
                      {!p.bestseller && !p.premium && <span className="text-muted">—</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <button
                        onClick={() => setEditing(toFormState(p))}
                        className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-ink/70 hover:bg-soft"
                      >
                        <Pencil size={14} /> Tahrirlash
                      </button>
                      <button
                        onClick={() => setToDelete(p)}
                        className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-rose-50 hover:text-danger"
                        aria-label="O'chirish"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
        {!loading && visible.length === 0 && <EmptyState icon={Package} title="Mahsulot topilmadi" text="Yangi aksessuar qo'shing" />}
      </div>

      <ProductForm
        product={editing}
        categories={categories}
        brands={brands}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          load();
        }}
      />

      <ConfirmDialog
        open={Boolean(toDelete)}
        title="Mahsulotni o'chirish"
        text={toDelete && `"${toDelete.name}" katalogdan butunlay o'chiriladi. Avvalgi buyurtmalardagi ma'lumot saqlanib qoladi.`}
        busy={busy}
        onCancel={() => setToDelete(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
