"use client";

import { useRef, useState, type PointerEvent } from "react";
import ModelPlane from "./model-plane";
import { Garment } from "../product/garments";
import AddToBag from "../cart/add-to-bag";
import { item, type Type } from "@/config/catalog";
import { SHOP } from "@/config/shop";

const MODELS = { men: [0, 2, 4], women: [1, 3, 5] };
type Gender = keyof typeof MODELS;

const zones: Record<string, { top: string; origin: string; zoom: number }> = {
  Glasses: { top: "15%", origin: "50% 13%", zoom: 3 },
  Jacket: { top: "37%", origin: "50% 35%", zoom: 1.9 },
  Trousers: { top: "66%", origin: "50% 90%", zoom: 1.8 },
  Shoes: { top: "89%", origin: "50% 96%", zoom: 2.8 },
};
const types: Type[] = ["Glasses", "Jacket", "Trousers", "Shoes", "Bag"];
const r2 = (n: number) => Math.round(n * 100) / 100;

export default function OrbitHero() {
  const [g, setG] = useState<Gender>("men");
  const [rot, setRot] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [picked, setPicked] = useState<Type>("Jacket");
  const [zoom, setZoom] = useState<string | null>(null);
  const [sel, setSel] = useState<Record<string, number>>({});
  const [view, setView] = useState<{ look: number; src: string; wear: boolean } | null>(null);
  const drag = useRef({ x: 0, v: 0 });

  const models = MODELS[g];
  const index = ((Math.round(-rot / 120) % 3) + 3) % 3;
  const active = models[index];
  const zoomed = zoom ? zones[zoom] : null;

  const reset = () => { setZoom(null); setView(null); };
  const snap = (deg: number) => { reset(); setRot(Math.round(deg / 120) * 120); };
  const gender = (next: Gender) => { reset(); setG(next); setRot(0); setSel({}); setPicked("Jacket"); };
  const focus = (type: Type) => { setPicked(type); setZoom(zones[type] ? type : null); setView(null); };

  const choose = (type: Type, look: number) => {
    focus(type);
    setSel((s) => ({ ...s, [`${active}-${type}`]: look }));
    if (look === active) return;
    const shop = SHOP.find((p) => p.look === look);
    const card = () => setView({
      look: active, wear: false,
      src: shop ? `/shop/${shop.file}` : `/looks/look-${look + 1}.png`,
    });
    if (shop) return card();
    const url = `/looks/look-${active + 1}-${type.toLowerCase()}-${look + 1}.png`;
    const img = new Image();
    img.onload = () => setView({ look: active, src: url, wear: true });
    img.onerror = card;
    img.src = url;
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, v: 0 };
    reset();
    setDragging(true);
  };
  const move = (e: PointerEvent) => {
    if (!dragging) return;
    const d = (e.clientX - drag.current.x) * 0.5;
    drag.current = { x: e.clientX, v: d };
    setRot((v) => v + d);
  };
  const up = () => {
    if (!dragging) return;
    setDragging(false);
    snap(rot + drag.current.v * 6);
  };

  return (
    <section className="grid min-h-screen items-center gap-6 px-4 pb-10 pt-24 md:px-12 lg:grid-cols-[1fr_2fr_1.1fr]">
      <div>
        <h1 className="font-serif text-5xl leading-[0.95] xl:text-7xl">
          Architecture <em className="text-bronze">you can wear.</em>
        </h1>
        <div className="mt-8 flex gap-2 font-mono text-xs uppercase">
          {(["men", "women"] as Gender[]).map((n) => (
            <button key={n} aria-pressed={g === n} onClick={() => gender(n)}
              className={`border px-6 py-3 ${g === n ? "border-obsidian bg-obsidian text-alabaster" : "border-hairline"}`}>
              {n}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div tabIndex={0} aria-label="Look carousel. Use left and right arrow keys."
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") snap(rot + 120);
            if (e.key === "ArrowRight") snap(rot - 120);
            if (e.key === "Escape") reset();
          }}
          className="relative h-[calc(100vh-11rem)] min-h-[420px] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
          style={{ containerType: "inline-size" }}>
          {models.map((look, i) => {
            const a = ((i * 120 + rot) * Math.PI) / 180;
            const depth = (Math.cos(a) + 1) / 2;
            const front = i === index && !dragging;
            const shown = front && view?.look === look ? view : null;
            return (
              <div key={look} className="absolute left-1/2 top-0 aspect-[2/3] h-full motion-reduce:!transition-none"
                style={{
                  transform: `translateX(calc(-50% + ${r2(Math.sin(a) * 38)}cqw)) scale(${r2(0.55 + depth * 0.45)})`,
                  opacity: r2(0.25 + depth * 0.75),
                  filter: `blur(${r2((1 - depth) * 4)}px)`,
                  zIndex: Math.round(depth * 10),
                  transition: dragging ? "none" : "all 700ms cubic-bezier(0.16, 1, 0.3, 1)",
                }}>
                <div className="h-full w-full overflow-hidden">
                  <div className="h-full w-full transition-transform duration-700"
                    style={{ transformOrigin: zoomed?.origin ?? "50% 50%", transform: `scale(${front && zoomed ? zoomed.zoom : 1})` }}>
                    <ModelPlane label={`Look ${look + 1}`} src={shown?.wear ? shown.src : `/looks/look-${look + 1}.png`} onError={() => setView(null)} />
                  </div>
                </div>
                {front && !zoom && Object.entries(zones).map(([name, z]) => (
                  <button key={name} aria-label={`Zoom ${name}`} onClick={() => focus(name as Type)} style={{ top: z.top }}
                    className="absolute left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                    <span className={`h-3.5 w-3.5 rounded-full border-2 border-alabaster ${picked === name ? "bg-obsidian" : "bg-bronze"}`} />
                  </button>
                ))}
                {front && zoom && (
                  <button onClick={reset} className="absolute right-3 top-3 border border-obsidian bg-alabaster px-3 py-2 font-mono text-xs uppercase">
                    Zoom out
                  </button>
                )}
                {shown && !shown.wear && (
                  <img src={shown.src} alt="Selected product" className="rise absolute bottom-3 right-3 aspect-square w-2/5 border border-obsidian bg-alabaster object-contain p-1" />
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex items-center justify-center gap-6 font-mono text-xs select-none">
          <button className="h-10 w-10 border border-hairline" aria-label="Previous look" onClick={() => snap(rot + 120)}>←</button>
          <span aria-live="polite">Look {index + 1} of 3</span>
          <button className="h-10 w-10 border border-hairline" aria-label="Next look" onClick={() => snap(rot - 120)}>→</button>
        </div>
      </div>

      <aside>
        <h2 className="mb-3 font-serif text-3xl italic">In This Look</h2>
        {types.map((type) => {
          const extra = SHOP.filter((p) => p.g === g && p.type === type).map((p) => p.look);
          const options = type === "Bag" ? extra : [...models, ...extra];
          if (!options.length) return null;
          const current = sel[`${active}-${type}`] ?? (type === "Bag" ? options[0] : active);
          const it = item(type, current);
          const open = picked === type;
          return (
            <div key={type} className={`border-t border-hairline px-2 py-2 text-sm ${open ? "bg-stone" : ""}`}>
              <article>
                <button aria-expanded={open} onClick={() => focus(type)} className="flex w-full items-center gap-3 text-left">
                  <Garment type={type} look={current} className="h-12 w-12 shrink-0" />
                  <span>
                    <span className="block">{it.name}</span>
                    <span className="block font-mono text-xs text-slate-ink">${it.price.toLocaleString("en-US")}</span>
                  </span>
                </button>
                {open && (
                  <>
                    <div data-lenis-prevent className="mt-2 flex max-h-32 flex-wrap gap-1 overflow-y-auto">
                      {options.map((n) => (
                        <button key={n} aria-label={item(type, n).name} title={item(type, n).name} aria-pressed={current === n}
                          onClick={() => choose(type, n)}
                          className={`border bg-alabaster p-0.5 ${current === n ? "border-obsidian" : "border-hairline"}`}>
                          <Garment type={type} look={n} className="h-12 w-12" />
                        </button>
                      ))}
                    </div>
                    <AddToBag key={it.id} item={it} />
                  </>
                )}
              </article>
            </div>
          );
        })}
      </aside>
    </section>
  );
}