"use client";

import { useRef, useState } from "react";
import { item, sizes, type Item } from "@/config/catalog";
import { SHOP } from "@/config/shop";
import AddToBag from "../cart/add-to-bag";
import { Garment } from "./garments";

const labels: Record<string, string> = { All: "All", Jacket: "Coats", Bag: "Purses", Shoes: "Shoes", Glasses: "Glasses", Trousers: "Trousers" };
const charts: Record<string, string[][]> = {
  Jacket: [["Size", "Chest (cm)"], ["S", "92–96"], ["M", "98–102"], ["L", "104–108"], ["XL", "110–114"]],
  Trousers: [["Size", "Waist (cm)"], ["28", "71"], ["30", "76"], ["32", "81"], ["34", "86"], ["36", "91"]],
  Shoes: [["EU", "Foot (cm)"], ["38", "24"], ["40", "25.5"], ["42", "27"], ["44", "28.5"]],
};
const tab = (on: boolean) => `border px-4 py-2 ${on ? "border-obsidian bg-obsidian text-alabaster" : "border-hairline"}`;

export default function Collection() {
  const [g, setG] = useState("men");
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [open, setOpen] = useState<Item | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const mine = SHOP.filter((p) => p.g === g);
  const types = ["All", ...new Set(mine.map((p) => p.type as string))];
  const list = mine
    .filter((p) => type === "All" || p.type === type)
    .map((p) => item(p.type, p.look))
    .filter((p) => `${p.name} ${labels[p.type]}`.toLowerCase().includes(query.trim().toLowerCase()));
  if (sort !== "featured") list.sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));

  const show = (p: Item) => { setOpen(p); dialog.current?.showModal(); };

  return (
    <section className="px-4 py-24 md:px-12">
      <h2 className="mb-8 font-serif text-6xl md:text-8xl">Collection</h2>
      <div className="mb-3 flex flex-wrap gap-2 font-mono text-xs uppercase">
        {["men", "women"].map((n) => <button key={n} onClick={() => { setG(n); setType("All"); }} className={tab(g === n)}>{n}</button>)}
      </div>
      <div className="mb-6 flex flex-wrap gap-2 font-mono text-xs uppercase">
        {types.map((t) => <button key={t} onClick={() => setType(t)} className={tab(type === t)}>{labels[t]}</button>)}
      </div>
      <div className="mb-10 flex flex-wrap gap-4 border-b border-hairline pb-4 text-sm">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" aria-label="Search products"
          className="min-w-0 flex-1 border-b border-slate-ink bg-transparent py-2" />
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="border border-hairline bg-alabaster px-3">
          <option value="featured">Featured</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
        <span className="self-center font-mono text-xs">{list.length} pieces</span>
      </div>

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {list.map((p) => (
          <article key={p.id}>
            <button onClick={() => show(p)} aria-label={`View ${p.name}`} className="block w-full overflow-hidden bg-stone">
              <Garment type={p.type} look={p.look} className="aspect-square w-full transition duration-700 hover:scale-110" />
            </button>
            <h3 className="mt-4 font-serif text-xl">{p.name}</h3>
            <p className="font-mono text-xs text-slate-ink">${p.price}</p>
            <AddToBag item={p} />
          </article>
        ))}
      </div>
      {!list.length && <p className="text-slate-ink">No pieces match your search.</p>}

      <dialog ref={dialog} data-lenis-prevent onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-0 ml-auto h-dvh max-h-none w-full max-w-lg overflow-y-auto bg-alabaster text-obsidian backdrop:bg-obsidian/40">
        {open && (
          <article key={open.id} className="p-6">
            <button onClick={() => dialog.current?.close()} className="mb-4 font-mono text-xs uppercase">Close ✕</button>
            <div className="overflow-hidden bg-stone">
              <Garment type={open.type} look={open.look} className="aspect-square w-full cursor-zoom-in transition duration-500 hover:scale-150" />
            </div>
            <h3 className="mt-5 font-serif text-4xl">{open.name}</h3>
            <p className="font-mono text-sm">${open.price}</p>
            <p className="mt-3 text-sm text-slate-ink">A Study 01 concept piece, shown for design purposes.</p>
            <AddToBag item={open} />
            {charts[open.type] ? (
              <table className="mt-4 w-full text-left text-sm">
                <tbody>
                  {charts[open.type].map((row) => (
                    <tr key={row[0]} className="border-b border-hairline">{row.map((c) => <td key={c} className="py-2">{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            ) : <p className="mt-4 text-sm">{sizes[open.type][0]}</p>}
          </article>
        )}
      </dialog>
    </section>
  );
}