"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import gsap from "gsap";
import AddToBag from "../cart/add-to-bag";
import { Garment } from "./garments";
import { item, type Type } from "@/config/catalog";

const types: Type[] = ["Jacket", "Trousers", "Shoes", "Glasses"];
const products = [0, 1, 2, 3, 4, 5].flatMap((n) => types.map((t) => [t, n] as [Type, number]));
const tabs = ["All", ...types] as const;

export default function Rail() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [sel, setSel] = useState<[Type, number] | null>(null);
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const from = useRef<DOMRect | null>(null);
  const last = useRef(0);
  const moved = useRef(0);
  const chosen = sel ? item(...sel) : null;
  const shown = products.filter(([type]) => tab === "All" || type === tab);

  useLayoutEffect(() => {
    if (!sel || !big.current || !from.current) return;
    const a = from.current;
    const b = big.current.getBoundingClientRect();
    gsap.fromTo(big.current,
      { x: a.left + a.width / 2 - (b.left + b.width / 2), y: a.top + a.height / 2 - (b.top + b.height / 2), scale: a.width / b.width, rotation: -8 },
      { x: 0, y: 0, scale: 1, rotation: 0, duration: 1, ease: "expo.out" });
    gsap.from(root.current!.querySelectorAll(".detail > *"), { x: 50, opacity: 0, duration: 0.6, stagger: 0.08, delay: 0.2 });
  }, [sel]);

  // Category badalne par kapre upar se girte hain
  useLayoutEffect(() => {
    gsap.from(root.current!.querySelectorAll(".hang"), { y: -60, opacity: 0, duration: 0.7, stagger: 0.05, ease: "back.out(1.6)", clearProps: "all" });
  }, [tab]);

  const swing = (angle: number) => {
    const items = root.current!.querySelectorAll(".hang");
    gsap.to(items, {
      rotation: angle, duration: 0.2, overwrite: "auto",
      onComplete: () => { gsap.to(items, { rotation: 0, duration: 1.4, ease: "elastic.out(1, 0.3)" }); },
    });
  };
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1 || e.pointerType !== "mouse") return;
    moved.current += Math.abs(e.movementX);
    e.currentTarget.scrollLeft -= e.movementX;
  };

  return (
    <section ref={root} className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-stone py-24">
      <div className={`transition-opacity duration-500 ${chosen ? "pointer-events-none opacity-10" : ""}`} inert={!!chosen}>
        <div className="mb-10 flex flex-wrap gap-2 px-4 font-mono text-xs uppercase md:px-12">
          {tabs.map((t) => (
            <button key={t} aria-pressed={tab === t}
              onClick={() => { setTab(t); track.current?.scrollTo({ left: 0 }); }}
              className={`border px-4 py-2 ${tab === t ? "border-obsidian bg-obsidian text-alabaster" : "border-slate-ink/40"}`}>
              {t}
            </button>
          ))}
        </div>

        <div ref={track} className="rail flex cursor-grab select-none overflow-x-auto border-t-2 border-slate-ink/40 px-12 [scrollbar-width:none]"
          onPointerDown={() => (moved.current = 0)}
          onPointerMove={drag}
          onScroll={(e) => {
            const x = e.currentTarget.scrollLeft;
            swing(gsap.utils.clamp(-9, 9, (x - last.current) * 0.4));
            last.current = x;
          }}>
          {shown.map(([type, n]) => (
            <button key={type + n} aria-label={`View ${item(type, n).name}`}
              className="hang flex w-64 shrink-0 origin-top flex-col items-center px-3 hover:!opacity-100"
              onPointerEnter={(e) => gsap.fromTo(e.currentTarget, { rotation: 6 }, { rotation: 0, duration: 1.4, ease: "elastic.out(1, 0.3)" })}
              onClick={(e) => {
                if (moved.current > 6) return;
                from.current = e.currentTarget.querySelector(".pic")!.getBoundingClientRect();
                setSel([type, n]);
              }}>
              <svg viewBox="0 0 100 50" className="-mt-1 h-16 w-32" fill="none" stroke="var(--bronze)" strokeWidth="2">
                <path d={type === "Jacket" || type === "Trousers" ? "M50 1q8 2 5 10t-5 12v5M50 28 10 47h80Z" : "M50 1q8 2 5 10t-5 12v24M42 47h16"} />
              </svg>
              <div className="pic -mt-3 aspect-square w-full mix-blend-multiply brightness-110">
                <Garment type={type} look={n} className="h-full w-full" />
              </div>
              <span className="mt-3 font-mono text-xs">{item(type, n).name}</span>
            </button>
          ))}
        </div>
      </div>

      <h2 className="title mt-12 px-4 font-serif text-6xl md:px-12 md:text-8xl">The Rail</h2>

      {chosen && (
        <div className="absolute inset-0 grid items-center gap-8 px-4 py-20 md:grid-cols-[2fr_1fr] md:px-12">
          <div ref={big} key={chosen.id} className="mx-auto aspect-square w-full max-w-[70vh] mix-blend-multiply brightness-110">
            <Garment type={chosen.type} look={chosen.look} className="h-full w-full" />
          </div>
          <div className="detail">
            <h3 className="font-serif text-4xl">{chosen.name}</h3>
            <p className="font-mono text-sm text-slate-ink">${chosen.price.toLocaleString("en-US")}</p>
            <AddToBag key={chosen.id} item={chosen} />
            <button className="font-mono text-xs uppercase underline" onClick={() => setSel(null)}>← Back to rail</button>
          </div>
        </div>
      )}
    </section>
  );
}