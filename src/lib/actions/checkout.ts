"use server";

import { item, sizes, type Type } from "@/config/catalog";

type Line = { type: Type; look: number; size: string; qty: number };

export async function placeOrder(
  customer: { name: string; phone: string; city: string; address: string },
  lines: Line[],
) {
  if (Object.values(customer).some((v) => !v.trim())) return { error: "Tamam khane bharein." };
  if (!/^03\d{9}$/.test(customer.phone)) return { error: "Phone number 03XXXXXXXXX likhein." };

  const valid = lines.length > 0 && lines.every((l) =>
    sizes[l.type]?.includes(l.size) && Number.isInteger(l.look) && l.look >= 0 && (l.look < 30 || (l.look >= 200 && l.look < 300)) &&
    Number.isInteger(l.qty) && l.qty > 0 && l.qty <= 10);
  if (!valid) return { error: "Bag check karein." };

  // Price server par dobara nikalte hain
  const total = lines.reduce((sum, l) => sum + item(l.type, l.look).price * l.qty, 0);
  const ref = "ORV-" + Date.now().toString(36).toUpperCase();
  console.log("NEW ORDER", { ref, customer, lines, total });

  return { ref, total };
}