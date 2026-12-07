'use client';

import { useCallback, useMemo } from 'react';
import { shopApi } from '@/lib/api';
import type { NewOrder, Order, Product } from '@/lib/types';
import { toCents } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { tr } from '@/store/langStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import { haptic } from './useTelegram';

export interface CartItem {
  productId: number;
  qty: number;
  product: Product;
}

type OrderDetails = Omit<NewOrder, 'items'>;

/** Savatcha logikasi: mahsulotlar, summa (sentlarda hisoblanadi), qo'shish, buyurtma berish */
export function useCart() {
  const lines = useCartStore((s) => s.lines);
  const products = useShopStore((s) => s.products);
  const config = useShopStore((s) => s.config);

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((l) => {
        const product = products.find((p) => p.id === l.productId);
        return product ? [{ ...l, product }] : [];
      }),
    [lines, products],
  );

  const count = items.reduce((s, i) => s + i.qty, 0);
  const subtotalCents = items.reduce((s, i) => s + i.qty * toCents(i.product.price), 0);
  // Yetkazib berishning eng kam narxi — jami summaga qo'shiladi, aniq narxni menejer aytadi
  const deliveryCents = toCents(config?.deliveryPrice ?? 0);

  const addToCart = useCallback((productId: number, qty = 1, { silent = false } = {}) => {
    useCartStore.getState().add(productId, qty);
    haptic.light();
    if (!silent) useUiStore.getState().showToast(tr('cart.added'));
  }, []);

  const setQty = useCallback((productId: number, qty: number) => {
    haptic.select();
    useCartStore.getState().setQty(productId, qty);
  }, []);

  const clearCart = useCallback(() => {
    useCartStore.getState().clear();
    haptic.medium();
    useUiStore.getState().showToast(tr('cart.cleared'));
  }, []);

  const placeOrder = useCallback(async (details: OrderDetails) => {
    const { lines: current, clear } = useCartStore.getState();
    const result = await shopApi.createOrder({
      items: current.map(({ productId, qty }) => ({ productId, qty })),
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
        if (item.productId !== null && products.some((p) => p.id === item.productId)) {
          addToCart(item.productId, item.qty, { silent: true });
          added++;
        }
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
