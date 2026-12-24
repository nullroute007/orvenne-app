"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Fx() {
  const ring = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tilted: HTMLElement | null = null;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = e.target as HTMLElement;
      const hot = t.closest("a, button, figure, .card, article");
      gsap.to(ring.current, { x: e.clientX - 18, y: e.clientY - 18, scale: hot ? 1.8 : 1, opacity: 1, duration: 0.45 });

      // 3D tilt
      const el = t.closest<HTMLElement>("figure, .card, article");
      if (tilted && tilted !== el) gsap.to(tilted, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
      tilted = el;
      if (el) {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          rotationY: ((e.clientX - r.left) / r.width - 0.5) * 14,
          rotationX: -((e.clientY - r.top) / r.height - 0.5) * 14,
          transformPerspective: 800, duration: 0.4,
        });
      }
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      gsap.set(bar.current, { scaleX: max > 0 ? scrollY / max : 0 });
    };

    // Page tayyar hone ke baad shuru
    const timer = setTimeout(() => {
      window.addEventListener("pointermove", move);
      window.addEventListener("scroll", scroll, { passive: true });
    }, 1000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-bronze" />
      <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[55] h-9 w-9 rounded-full border border-bronze opacity-0" />
    </>
  );
}