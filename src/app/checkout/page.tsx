"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { placeOrder } from "@/lib/actions/checkout";
import { useCart } from "@/store/cart";

const fields = [
  ["name", "Full name"],
  ["phone", "Phone (03XXXXXXXXX)"],
  ["city", "City"],
  ["address", "Address"],
] as const;

export default function Checkout() {
  const lines = useCart((s) => s.lines);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);
  const total = lines.reduce((n, l) => n + l.price * l.qty, 0);

  useEffect(() => { useCart.persist.rehydrate(); }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");
    setBusy(true);
    setError("");
    const result = await placeOrder(
      { name: get("name"), phone: get("phone"), city: get("city"), address: get("address") },
      lines,
    );
    setBusy(false);
    if (!result.ref) return setError(result.error ?? "Dobara koshish karein.");
    setDone(result.ref);
    useCart.setState({ lines: [] });
  };

  return (
    <main className="mx-auto min-h-screen max-w-lg px-4 py-16">
      <Link href="/" className="font-serif text-xl tracking-[0.26em]">ORVENNE</Link>

      {done ? (
        <div className="mt-12">
          <h1 className="font-serif text-4xl">Thank you.</h1>
          <p className="mt-3 font-mono text-sm">Test order {done} received.</p>
        </div>
      ) : (
        <>
          <h1 className="mt-12 font-serif text-4xl">Checkout</h1>
          <ul className="mt-6">
            {lines.map((l) => (
              <li key={l.id + l.size} className="flex justify-between border-t border-hairline py-3 text-sm">
                <span>{l.name} · {l.size} × {l.qty}</span>
                <span className="font-mono">${(l.price * l.qty).toLocaleString("en-US")}</span>
              </li>
            ))}
          </ul>
          <p className="flex justify-between border-t border-obsidian py-3 font-mono text-sm">
            <span>Total</span><span>${total.toLocaleString("en-US")}</span>
          </p>

          <form onSubmit={submit} className="mt-6 space-y-5">
            {fields.map(([name, label]) => (
              <label key={name} className="block text-sm">
                {label}
                <input name={name} required className="mt-1 w-full border-b border-slate-ink bg-transparent py-2" />
              </label>
            ))}
            <p className="font-mono text-xs text-slate-ink">Payment: Cash on Delivery</p>
            <p aria-live="polite" className="text-sm text-bronze-ink">{error}</p>
            <button disabled={busy || !lines.length}
              className="h-12 w-full bg-obsidian font-mono text-xs uppercase tracking-[0.12em] text-alabaster disabled:opacity-40">
              {busy ? "Placing order..." : "Place order"}
            </button>
          </form>
        </>
      )}
    </main>
  );
}