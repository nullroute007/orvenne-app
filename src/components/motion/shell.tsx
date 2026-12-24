"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function Shell() {
  const path = usePathname();
  const counter = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      // Dark section par header ka rang badlo
      const header = document.querySelector("header");
      const dark = [...document.querySelectorAll(".hwrap, .portal, footer")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 40 && r.bottom >= 40;
      });
      header?.toggleAttribute("data-dark", dark);

      // Section counter
      const all = [...document.querySelectorAll("main section")];
      let i = 0;
      all.forEach((s, n) => { if (s.getBoundingClientRect().top < innerHeight / 2) i = n; });
      const name = all[i]?.querySelector("h1, h2")?.textContent || "Study One";
      const pad = (n: number) => String(n).padStart(2, "0");
      const text = `${pad(i + 1)} / ${pad(all.length)} — ${name.slice(0, 28)}`;
      if (counter.current && counter.current.textContent !== text) {
        counter.current.textContent = text;
        gsap.fromTo(counter.current, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let held: HTMLElement | null = null;
    let last = scrollY;
    let cleanup = () => {};

    const magnet = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as HTMLElement).closest<HTMLElement>("header nav a, button.border, main a.border");
      if (held && held !== el) held.style.translate = "";
      held = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.12}px ${(e.clientY - r.top - r.height / 2) * 0.25}px`;
    };

    const timer = setTimeout(() => {
      window.addEventListener("pointermove", magnet);
      const m = document.querySelector<HTMLElement>(".marquee");
      if (!m) return;
      m.style.animation = "none";
      const tween = gsap.to(m, { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
      tween.totalTime(3000);
      let hover = false;
      const speed = () => {
        const v = scrollY - last;
        last = scrollY;
        if (hover || !v) return;
        gsap.fromTo(tween, { timeScale: gsap.utils.clamp(-8, 8, v * 0.25) }, { timeScale: v > 0 ? 1 : -1, duration: 1.2, overwrite: true });
      };
      const enter = () => { hover = true; gsap.to(tween, { timeScale: 0, duration: 0.8, overwrite: true }); };
      const leave = () => { hover = false; gsap.to(tween, { timeScale: 1, duration: 0.8, overwrite: true }); };
      window.addEventListener("scroll", speed, { passive: true });
      m.addEventListener("pointerenter", enter);
      m.addEventListener("pointerleave", leave);
      cleanup = () => {
        window.removeEventListener("scroll", speed);
        m.removeEventListener("pointerenter", enter);
        m.removeEventListener("pointerleave", leave);
        tween.kill();
      };
    }, 1200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", magnet);
      cleanup();
    };
  }, []);

  return (
    <>
      <div key={path} className="curtain" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="1">
          <path pathLength={100} d="M19.1 4.4 A12 12 0 1 0 26.4 10" />
          <path pathLength={100} d="M16 0.75 V31.25" />
        </svg>
        <span>ORVENNE</span>
      </div>
      <div ref={counter} aria-hidden="true"
        className="pointer-events-none fixed bottom-4 left-20 z-[58] bg-alabaster px-3 py-2 font-mono text-xs uppercase empty:hidden" />
    </>
  );
}