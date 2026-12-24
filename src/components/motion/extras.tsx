"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const SIZE = 180;
const ZOOM = 2.5;

export default function Extras() {
  const lens = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const hide = () => {
      if (lens.current) lens.current.style.display = "none";
      if (spot.current) spot.current.style.display = "none";
    };

    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      hide();

      // Dot par hover: baqi outfit dim
      const dot = t.closest<HTMLElement>("[aria-label^='Zoom ']");
      if (dot?.parentElement && spot.current) {
        const box = dot.parentElement.getBoundingClientRect();
        const d = dot.getBoundingClientRect();
        const x = d.left + d.width / 2 - box.left;
        const y = d.top + d.height / 2 - box.top;
        Object.assign(spot.current.style, {
          display: "block", left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px`,
          background: `radial-gradient(circle at ${x}px ${y}px, transparent 55px, rgba(20,20,20,.5) 150px)`,
        });
        return;
      }

      // Fabric zoom lens
      if (!(t instanceof HTMLImageElement) || !t.naturalWidth || !lens.current) return;
      const stage = t.closest("[aria-label^='Look carousel']");
      const zoomed = stage && [...stage.querySelectorAll("button")].some((b) => b.textContent?.trim() === "Zoom out");
      if (!t.closest("article") && !zoomed) return;

      const r = t.getBoundingClientRect();
      const fit = getComputedStyle(t).objectFit === "contain" ? Math.min : Math.max;
      const s = fit(r.width / t.naturalWidth, r.height / t.naturalHeight);
      const w = t.naturalWidth * s;
      const h = t.naturalHeight * s;
      const px = e.clientX - r.left - (r.width - w) / 2;
      const py = e.clientY - r.top - (r.height - h) / 2;
      Object.assign(lens.current.style, {
        display: "block", left: `${e.clientX - SIZE - 12}px`, top: `${e.clientY - SIZE - 12}px`,
        backgroundImage: `url("${t.currentSrc}")`, backgroundSize: `${w * ZOOM}px ${h * ZOOM}px`,
        backgroundPosition: `${SIZE / 2 - px * ZOOM}px ${SIZE / 2 - py * ZOOM}px`, filter: t.style.filter,
      });
    };

    // Rail tez chale to kapre tirche hon
    let last = 0;
    const skew = (e: Event) => {
      const el = e.target;
      if (!(el instanceof HTMLElement) || !el.classList.contains("rail")) return;
      const v = gsap.utils.clamp(-12, 12, (el.scrollLeft - last) * 0.35);
      last = el.scrollLeft;
      gsap.fromTo(el.querySelectorAll(".pic"), { skewX: v }, { skewX: 0, duration: 0.8, ease: "power3.out", overwrite: "auto" });
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("pointerdown", hide);
    document.addEventListener("scroll", skew, true);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", hide);
      window.removeEventListener("pointerdown", hide);
      document.removeEventListener("scroll", skew, true);
    };
  }, []);

  return (
    <>
      <div ref={spot} aria-hidden="true" className="pointer-events-none fixed z-[40] hidden" />
      <div ref={lens} aria-hidden="true"
        className="pointer-events-none fixed z-[59] hidden rounded-full border border-bronze bg-stone bg-no-repeat"
        style={{ width: SIZE, height: SIZE }} />
    </>
  );
}