import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_ITEM_QUANTITY = 99;

const normalizeQuantity = (quantity) => {
  const parsedQuantity = Number.parseInt(quantity, 10);

  if (Number.isNaN(parsedQuantity)) {
    return 1;
  }

  return Math.min(Math.max(parsedQuantity, 1), MAX_ITEM_QUANTITY);
};

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product, amount = 1) =>
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id,
          );

          if (!existingItem) {
            return {
              items: [
                ...state.items,
                { product, quantity: normalizeQuantity(amount) },
              ],
            };
          }

          return {
            items: state.items.map((item) =>
              item.product.id === product.id
                ? {
                    ...item,
                    quantity: normalizeQuantity(item.quantity + amount),
                  }
                : item,
            ),
          };
        }),

      increaseQuantity: (productId, amount = 1) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? {
                  ...item,
                  quantity: normalizeQuantity(item.quantity + amount),
                }
              : item,
          ),
        })),

      decreaseQuantity: (productId, amount = 1) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? {
                  ...item,
                  quantity: normalizeQuantity(item.quantity - amount),
                }
              : item,
          ),
        })),

      setQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId
              ? { ...item, quantity: normalizeQuantity(quantity) }
              : item,
          ),
        })),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.product.id !== productId,
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'rona-goods-cart',
      version: 1,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);
