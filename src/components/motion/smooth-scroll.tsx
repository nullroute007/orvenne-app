"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ lerp: 0.06, wheelMultiplier: 0.9 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);

    const x = gsap.quickTo(pill.current, "x", { duration: 0.35 });
    const y = gsap.quickTo(pill.current, "y", { duration: 0.35 });
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = e.target as HTMLElement;
      const text = el.closest("button") ? ""
        : el.closest("[aria-label^='Look carousel'], .rail") ? "DRAG"
        : el.closest("figure img, .film, article img") ? "VIEW" : "";
      if (text && pill.current) pill.current.textContent = text;
      x(e.clientX + 16);
      y(e.clientY + 16);
      gsap.to(pill.current, { opacity: text ? 1 : 0, duration: 0.2 });
    };
    window.addEventListener("scroll", () => gsap.to(pill.current, { opacity: 0, duration: 0.2 }), { passive: true });
    window.addEventListener("pointermove", move);

    return () => {
      window.removeEventListener("pointermove", move);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={pill} aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] bg-obsidian px-4 py-2 font-mono text-xs text-alabaster opacity-0">
      DRAG
    </div>
  );
}