"use client";

import { useState } from "react";
import { item } from "@/config/catalog";
import { SHOP } from "@/config/shop";
import AddToBag from "../cart/add-to-bag";
import { Garment } from "./garments";

const tab = (on: boolean) => `border px-5 py-2 ${on ? "border-obsidian bg-obsidian text-alabaster" : "border-hairline"}`;
const labels: Record<string, string> = { Jacket: "Coats", Bag: "Purses", Shoes: "Shoes", Glasses: "Glasses", Trousers: "Trousers" };

export default function Collection() {
  const [g, setG] = useState("men");
  const [type, setType] = useState("Shoes");
  const types = [...new Set(SHOP.filter((p) => p.g === g).map((p) => p.type))];
  const current = types.includes(type as never) ? type : types[0];

  return (
    <section className="px-4 py-24 md:px-12">
      <h2 className="mb-8 font-serif text-6xl md:text-8xl">Collection</h2>
      <div className="mb-3 flex gap-2 font-mono text-xs uppercase">
        {["men", "women"].map((n) => <button key={n} onClick={() => setG(n)} className={tab(g === n)}>{n}</button>)}
      </div>
      <div className="mb-10 flex flex-wrap gap-2 font-mono text-xs uppercase">
        {types.map((t) => <button key={t} onClick={() => setType(t)} className={tab(current === t)}>{labels[t]}</button>)}
      </div>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {SHOP.filter((p) => p.g === g && p.type === current).map((s, i) => {
          const p = item(s.type, s.look);
          return (
            <article key={p.id}>
              <div className="rise" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="overflow-hidden bg-stone">
                  <Garment type={s.type} look={s.look} className="aspect-square w-full transition duration-700 hover:scale-110" />
                </div>
                <h3 className="mt-4 font-serif text-xl">{p.name}</h3>
                <p className="font-mono text-xs text-slate-ink">${p.price.toLocaleString("en-US")}</p>
                <AddToBag item={p} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}