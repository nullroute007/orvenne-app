import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Item } from "@/config/catalog";

export type Line = Item & { size: string; qty: number };

type Cart = {
  lines: Line[];
  add: (item: Item, size: string) => void;
  change: (id: string, size: string, by: number) => void;
};

export const useCart = create<Cart>()(
  persist(
    (set) => ({
      lines: [],
      add: (item, size) =>
        set(({ lines }) => {
          const found = lines.some((l) => l.id === item.id && l.size === size);
          return {
            lines: found
              ? lines.map((l) => (l.id === item.id && l.size === size ? { ...l, qty: l.qty + 1 } : l))
              : [...lines, { ...item, size, qty: 1 }],
          };
        }),
      change: (id, size, by) =>
        set(({ lines }) => ({
          lines: lines
            .map((l) => (l.id === id && l.size === size ? { ...l, qty: l.qty + by } : l))
            .filter((l) => l.qty > 0),
        })),
    }),
    { name: "orvenne-bag-usd", skipHydration: true },
  ),
);