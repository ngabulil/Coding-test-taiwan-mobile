import { useMemo } from 'react';
import { useCartStore } from '../store/useCartStore';

export function useCartTotals() {
  const items = useCartStore((state) => state.items);

  return useMemo(
    () =>
      items.reduce(
        (totals, item) => ({
          quantity: totals.quantity + item.quantity,
          price: totals.price + item.product.price * item.quantity,
        }),
        { quantity: 0, price: 0 },
      ),
    [items],
  );
}
