"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const scenes = [["Form", 1], ["Line", 2], ["Weight", 5], ["Light", 4], ["Ease", 3]] as const;
const steps = [
  ["01", "Draw", "Every piece begins as a plan and an elevation."],
  ["02", "Cut", "Panels are shaped to hold their line."],
  ["03", "Fit", "Proportion is adjusted on the body."],
  ["04", "Wear", "It should feel settled from the first day."],
];
const words = "TAILORING — FOOTWEAR — EYEWEAR — ".repeat(3);

export default function Story() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const scrub = (trigger: string) => ({ trigger, start: "top top", end: "bottom bottom", scrub: 1 });

      // 1. Video jaisa sequence
      const film = gsap.timeline({ scrollTrigger: scrub(".reel") });
      gsap.utils.toArray<HTMLElement>(".scene").forEach((scene, i, all) => {
        if (i) film.fromTo(scene, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", ease: "none" });
        if (i) film.to(all[i - 1].querySelectorAll("img, p"), { yPercent: -12, opacity: 0, ease: "none" }, "<");
        film.fromTo(scene.querySelector("img"), { scale: 1.35 }, { scale: 1, ease: "none" }, "<");
        film.fromTo(scene.querySelector("p"), { yPercent: 180, opacity: 0 }, { yPercent: 0, opacity: 1 }, "<0.2");
      });

      // 2. Chhoti tasveer poori screen ban jati hai
      gsap.timeline({ scrollTrigger: scrub(".portal") })
        .fromTo(".window", { clipPath: "inset(32% 38% 32% 38%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
        .fromTo(".window img", { scale: 1.5 }, { scale: 1, ease: "none" }, 0)
        .to(".left", { xPercent: -120, ease: "power3.out" }, 0)
        .to(".right", { xPercent: 120, ease: "power3.out" }, 0);

      // 3. Cards ek doosre ke upar
      gsap.utils.toArray<HTMLElement>(".stack").forEach((card, i, all) => {
        if (i === all.length - 1) return;
        gsap.to(card, { scale: 0.88 + i * 0.03, opacity: 0.5, scrollTrigger: { trigger: all[i + 1], start: "top bottom", end: "top 20%", scrub: true } });
      });

      // 4. Bare huroof scroll ke saath
      gsap.utils.toArray<HTMLElement>(".slide").forEach((row, i) => {
        gsap.fromTo(row, { xPercent: i % 2 ? -35 : 0 }, { xPercent: i % 2 ? 0 : -35, scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    });
  }, { scope: root });

  return (
    <div ref={root}>

      <section className="portal h-[300vh] bg-obsidian text-alabaster">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
          <div className="window absolute inset-0">
            <img src="/looks/look-2.png" alt="Study coat" className="h-full w-full object-cover object-top" />
          </div>
          <p className="relative flex gap-6 font-serif text-[11vw] mix-blend-difference">
            <span className="left">Study</span><span className="right">One</span>
          </p>
        </div>
      </section>

      <section className="px-4 py-32 md:px-24">
        {steps.map(([n, title, text], i) => (
          <div key={n} className="stack sticky mb-[35vh] flex min-h-[60vh] flex-col justify-between border border-hairline bg-alabaster p-8 md:p-16"
            style={{ top: `${96 + i * 24}px` }}>
            <span className="font-mono text-sm text-bronze">{n}</span>
            <div>
              <h2 className="font-serif text-7xl md:text-9xl">{title}</h2>
              <p className="mt-4 max-w-md text-slate-ink">{text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="overflow-hidden py-24 font-serif text-[12vw] leading-tight" aria-hidden="true">
        <p className="slide w-max whitespace-nowrap">{words}</p>
        <p className="slide w-max whitespace-nowrap italic text-bronze">{words}</p>
      </section>
    </div>
  );
}