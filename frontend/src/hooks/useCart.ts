'use client';

import { useCallback, useMemo } from 'react';
import { shopApi } from '@/lib/api';
import type { NewOrder, Order, Product } from '@/lib/types';
import { toCents } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useShopStore } from '@/store/shopStore';
import { useUiStore } from '@/store/uiStore';
import { haptic } from './useTelegram';

export interface CartItem {
  productId: number;
  qty: number;
  product: Product;
}

type OrderDetails = Omit<NewOrder, 'items' | 'bump'>;

/** Savatcha logikasi: mahsulotlar, summa (sentlarda hisoblanadi), qo'shish, buyurtma berish */
export function useCart() {
  const lines = useCartStore((s) => s.lines);
  const bump = useCartStore((s) => s.bump);
  const setBump = useCartStore((s) => s.setBump);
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
  const bumpCents = bump && config?.orderBump ? toCents(config.orderBump.price) : 0;
  const deliveryCents = toCents(config?.deliveryPrice ?? 0);

  const addToCart = useCallback((productId: number, qty = 1, { silent = false } = {}) => {
    useCartStore.getState().add(productId, qty);
    haptic.light();
    if (!silent) useUiStore.getState().showToast("Savatchaga qo'shildi");
  }, []);

  const setQty = useCallback((productId: number, qty: number) => {
    haptic.select();
    useCartStore.getState().setQty(productId, qty);
  }, []);

  const placeOrder = useCallback(async (details: OrderDetails) => {
    const { lines: current, bump: withBump, clear } = useCartStore.getState();
    const result = await shopApi.createOrder({
      items: current.map(({ productId, qty }) => ({ productId, qty })),
      bump: withBump,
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
        if (item.bump) {
          setBump(true);
          continue;
        }
        if (item.productId !== null && products.some((p) => p.id === item.productId)) {
          addToCart(item.productId, item.qty, { silent: true });
          added++;
        }
      }
      if (added) {
        showToast("Mahsulotlar savatchaga qo'shildi");
        setTab('cart');
      } else {
        showToast("Bu mahsulotlar endi sotuvda yo'q");
      }
    },
    [products, addToCart, setBump],
  );

  return {
    items,
    count,
    subtotal: subtotalCents / 100,
    total: (subtotalCents + bumpCents + deliveryCents) / 100,
    bump,
    setBump,
    orderBump: config?.orderBump ?? null,
    addToCart,
    setQty,
    placeOrder,
    reorder,
  };
}
