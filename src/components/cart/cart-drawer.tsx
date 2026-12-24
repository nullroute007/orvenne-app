"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "@/store/cart";
import { Garment } from "../product/garments";

const pkr = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function BagButton() {
  const ref = useRef<HTMLDialogElement>(null);
  const { lines, change } = useCart();
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const total = lines.reduce((n, l) => n + l.qty * l.price, 0);

  useEffect(() => { useCart.persist.rehydrate(); }, []);

  return (
    <>
      <button className="uppercase" onClick={() => ref.current?.showModal()}>Bag ({count})</button>
      <dialog ref={ref} onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-alabaster normal-case tracking-normal text-obsidian backdrop:bg-obsidian/40">
        <div className="flex min-h-full flex-col p-6">
          <div className="flex justify-between">
            <h2 className="font-serif text-3xl">Your Bag</h2>
            <button onClick={() => ref.current?.close()}>Close</button>
          </div>
          <ul className="mt-6 flex-1">
            {lines.map((l) => (
              <li key={l.id + l.size} className="flex gap-4 border-t border-hairline py-4 text-sm">
                <Garment type={l.type} look={l.look} className="h-20 w-20 shrink-0 bg-stone" />
                <div className="flex-1">
                  <p>{l.name}</p>
                  <p className="font-mono text-xs text-slate-ink">{l.size} · {pkr(l.price)}</p>
                  <div className="mt-2 flex items-center gap-3">
                    <button className="h-8 w-8 border border-hairline" aria-label="Decrease" onClick={() => change(l.id, l.size, -1)}>−</button>
                    <span>{l.qty}</span>
                    <button className="h-8 w-8 border border-hairline" aria-label="Increase" onClick={() => change(l.id, l.size, 1)}>+</button>
                    <button className="ml-auto text-xs underline" onClick={() => change(l.id, l.size, -l.qty)}>Remove</button>
                  </div>
                </div>
              </li>
            ))}
            {!lines.length && <li className="text-sm text-slate-ink">Your bag is empty.</li>}
          </ul>
          <div className="flex justify-between border-t border-obsidian py-4 font-mono text-sm">
            <span>Subtotal</span><span>{pkr(total)}</span>
          </div>
          {lines.length > 0 && (
            <Link href="/checkout" className="block bg-obsidian py-4 text-center font-mono text-xs uppercase tracking-[0.12em] text-alabaster">
              Checkout
            </Link>
          )}
        </div>
      </dialog>
    </>
  );
}