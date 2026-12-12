'use client';

import { useCallback, useMemo } from 'react';
import { shopApi } from '@/lib/api';
import { colorImage, colorPrice, findColor } from '@/lib/catalog';
import type { NewOrder, Order, Product, ProductColor } from '@/lib/types';
import { toCents } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { tr } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import { haptic } from './useTelegram';

export interface CartItem {
  key: string;
  productId: number;
  qty: number;
  product: Product;
  color: ProductColor | null;
  /** Rang narxi (USD) */
  price: number;
  imageUrl: string;
}

type OrderDetails = Omit<NewOrder, 'items'>;

/** Savatcha logikasi: mahsulotlar, summa (sentlarda hisoblanadi), qo'shish, buyurtma berish */
export function useCart({ pickup = false }: { pickup?: boolean } = {}) {
  const lines = useCartStore((s) => s.lines);
  const products = useShopStore((s) => s.products);
  const config = useShopStore((s) => s.config);

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((l) => {
        const product = products.find((p) => p.id === l.productId);
        if (!product) return [];
        const color = findColor(product, l.color);
        return [
          {
            key: `${l.productId}|${color?.name ?? ''}`,
            productId: l.productId,
            qty: l.qty,
            product,
            color,
            price: colorPrice(product, color),
            imageUrl: colorImage(product, color),
          },
        ];
      }),
    [lines, products],
  );

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotalCents = items.reduce((s, i) => s + i.qty * toCents(i.price), 0);
  // Yetkazib berishning eng kam narxi — jami summaga qo'shiladi, aniq narxni menejer aytadi
  const deliveryCents = pickup ? 0 : toCents(config?.deliveryPrice ?? 0);

  const addToCart = useCallback((productId: number, qty = 1, color: string | null = null, { silent = false } = {}) => {
    useCartStore.getState().add(productId, qty, color);
    haptic.light();
    if (!silent) useUiStore.getState().showToast(tr('cart.added'));
  }, []);

  const setQty = useCallback((item: Pick<CartItem, 'productId' | 'color'>, qty: number) => {
    haptic.select();
    useCartStore.getState().setQty(item.productId, item.color?.name ?? null, qty);
  }, []);

  const clearCart = useCallback(() => {
    useCartStore.getState().clear();
    haptic.medium();
    useUiStore.getState().showToast(tr('cart.cleared'));
  }, []);

  const placeOrder = useCallback(async (details: OrderDetails) => {
    const { lines: current, clear } = useCartStore.getState();
    const result = await shopApi.createOrder({
      items: current.map(({ productId, qty, color }) => ({ productId, qty, color: color ?? null })),
      ...details,
    });
    clear();
    useShopStore.getState().loadAccount();
    return result;
  }, []);

  const reorder = useCallback(
    (order: Order) => {
      const { showToast, setTab } = useUiStore.getState();
      let added = 0;
      for (const item of order.items) {
        const product = item.productId !== null ? products.find((p) => p.id === item.productId) : undefined;
        if (!product) continue;
        // Rang endi sotuvda bo'lmasa — birinchi rang
        const color = product.colors.length ? (findColor(product, item.color) ?? product.colors[0]).name : null;
        addToCart(product.id, item.qty, color, { silent: true });
        added++;
      }
      if (added) {
        showToast(tr('cart.reordered'));
        setTab('cart');
      } else {
        showToast(tr('cart.unavailable'));
      }
    },
    [products, addToCart],
  );

  return {
    items,
    count,
    subtotal: subtotalCents / 100,
    delivery: deliveryCents / 100,
    total: (subtotalCents + deliveryCents) / 100,
    addToCart,
    setQty,
    clearCart,
    placeOrder,
    reorder,
  };
}
