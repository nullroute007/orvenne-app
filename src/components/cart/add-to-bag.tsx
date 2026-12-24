"use client";

import { useState, type MouseEvent } from "react";
import gsap from "gsap";
import { colors, sizes, type Item } from "@/config/catalog";
import { SHOP } from "@/config/shop";
import { useCart } from "@/store/cart";

const drawnBag = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="M70 62V45q0-30 30-30t30 30v17" fill="none" stroke="#A65E3E" stroke-width="6"/><path d="M40 58h120l10 132H30Z" fill="#141414"/><text x="100" y="132" fill="#F6F5F2" font-family="serif" font-size="16" letter-spacing="4" text-anchor="middle">ORVENNE</text></svg>',
);

// Product bag mein girta hai, phir bag upar header mein chala jata hai
function fly(item: Item, button: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = button.getBoundingClientRect();
  const size = 220;
  const left = innerWidth / 2 - size / 2;
  const top = innerHeight - size - 30;

  const bag = new Image();
  bag.onerror = () => { bag.onerror = null; bag.src = drawnBag; };
  bag.src = "/bag.png";
  bag.style.cssText = `position:fixed;left:${left}px;top:${top}px;width:${size}px;height:${size}px;object-fit:contain;mix-blend-mode:multiply;z-index:71;pointer-events:none`;

  const shop = SHOP.find((p) => p.look === item.look);
  const base = (item.look % 6) + 1;
  const pic = new Image();
  pic.onerror = () => { pic.onerror = null; pic.src = `/looks/look-${base}.png`; };
  pic.src = shop ? `/shop/${shop.file}` : `/products/${item.type.toLowerCase()}-${base}.png`;
  const x = r.left + r.width / 2 - 65;
  const y = Math.max(20, r.top - 150);
  pic.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:130px;height:130px;object-fit:cover;border:1px solid var(--hairline);z-index:70;pointer-events:none;filter:${shop ? "none" : colors[Math.floor(item.look / 6)]?.filter ?? "none"}`;
  document.body.append(pic, bag);

  const header = [...document.querySelectorAll("header button")].find((b) => b.textContent?.startsWith("Bag"));
  const t = header?.getBoundingClientRect();

  gsap.timeline({ onComplete: () => { pic.remove(); bag.remove(); } })
    .from(bag, { y: 300, rotation: -12, duration: 0.6, ease: "back.out(1.5)" })
    .to(pic, { x: left + size / 2 - 65 - x, y: top - 140 - y, rotation: -10, duration: 0.7, ease: "power2.inOut" }, "<")
    .to(pic, { y: "+=200", scale: 0.45, rotation: 8, duration: 0.55, ease: "power2.in" })
    .set(pic, { opacity: 0 })
    .to(bag, { scaleY: 0.92, scaleX: 1.06, duration: 0.12, yoyo: true, repeat: 1 })
    .to(bag, { rotation: 6, duration: 0.1, yoyo: true, repeat: 3 })
    .to(bag, {
      x: t ? t.left + t.width / 2 - (left + size / 2) : 0,
      y: t ? t.top + t.height / 2 - (top + size / 2) : -500,
      scale: 0.08, opacity: 0, duration: 0.8, ease: "power3.inOut",
    })
    .add(() => {
      if (header) gsap.fromTo(header, { scale: 1.4 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
    });
}

export default function AddToBag({ item }: { item: Item }) {
  const options = sizes[item.type];
  const [size, setSize] = useState(options.length === 1 ? options[0] : "");
  const [note, setNote] = useState("");
  const add = useCart((s) => s.add);

  const submit = (e: MouseEvent<HTMLButtonElement>) => {
    if (!size) {
      const row = e.currentTarget.previousElementSibling!;
      gsap.fromTo(row, { x: -10 }, { x: 0, duration: 0.7, ease: "elastic.out(1, 0.2)" });
      gsap.fromTo(row.children, { borderColor: "#8F4F33" }, { borderColor: "#DCD9D0", duration: 1.4, clearProps: "borderColor" });
      return setNote("Please select a size");
    }
    add(item, size);
    setNote("Added to bag ✓");
    fly(item, e.currentTarget);
  };

  return (
    <div className="mt-3 font-mono text-xs">
      <div className="flex flex-wrap gap-1" role="group" aria-label={`Size for ${item.name}`}>
        {options.map((s) => (
          <button key={s} aria-pressed={size === s} onClick={() => { setSize(s); setNote(""); }}
            className={`h-9 min-w-9 border px-2 ${size === s ? "border-obsidian bg-obsidian text-alabaster" : "border-hairline hover:border-bronze"}`}>
            {s}
          </button>
        ))}
      </div>
      <button onClick={submit}
        className="mt-2 h-11 w-full border border-obsidian uppercase tracking-[0.12em] hover:bg-bronze-ink hover:text-alabaster hover:!opacity-100">
        Add to bag
      </button>
      <p aria-live="polite" className="mt-1 h-4 text-bronze-ink">{note}</p>
    </div>
  );
}