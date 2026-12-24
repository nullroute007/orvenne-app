"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
const stats = [[6, "Looks"], [4, "Categories"], [120, "Variations"]] as const;

export default function Landing() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const word = SplitText.create(".giant", { type: "chars", mask: "chars" });
      gsap.from(word.chars, { yPercent: 110, rotate: 8, stagger: 0.07, duration: 1.1, ease: "expo.out" });
      gsap.from(".col", { clipPath: "inset(100% 0 0 0)", stagger: 0.15, duration: 1.3, delay: 0.4, ease: "expo.out" });

      const intro = { trigger: ".intro", start: "top top", end: "bottom top", scrub: true };
      gsap.to(".col", { y: (i) => [-90, -220, -140][i], scrollTrigger: intro });
      gsap.to(".giant", { xPercent: -12, scrollTrigger: intro });

      const words = SplitText.create(".manifesto", { type: "words" });
      gsap.from(words.words, { opacity: 0.12, stagger: 0.1, scrollTrigger: { trigger: ".manifesto", start: "top 80%", end: "bottom 45%", scrub: true } });

      gsap.utils.toArray<HTMLElement>(".num").forEach((el) => {
        gsap.from(el, { textContent: 0, snap: { textContent: 1 }, duration: 2, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
    });

    gsap.matchMedia().add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const track = root.current!.querySelector<HTMLElement>(".track")!;
      const distance = () => track.scrollWidth - innerWidth;
      gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: ".hwrap", start: "top top", end: () => `+=${distance()}`, pin: true, scrub: true, invalidateOnRefresh: true },
      });
    });
  }, { scope: root });

  return (
    <div ref={root}>
      <section className="intro flex min-h-screen flex-col justify-end overflow-hidden px-4 pt-24 md:px-12">
        <div className="grid flex-1 grid-cols-3 gap-3 md:gap-8">
          {[2, 1, 5].map((n, i) => (
            <div key={n} className={`col h-[55vh] overflow-hidden ${i === 1 ? "" : "mt-12"}`}>
              <img src={`/looks/look-${n}.png`} alt={`Look ${n}`} className="h-full w-full object-cover object-top" />
            </div>
          ))}
        </div>
        <p className="giant relative -mt-[6vw] whitespace-nowrap font-serif text-[18vw] leading-none tracking-wide">ORVENNE</p>
        <p className="pb-6 font-mono text-xs uppercase">Study 01 — Scroll ↓</p>
      </section>

      <section className="px-4 py-32 md:px-24">
        <p className="manifesto font-serif text-4xl leading-tight md:text-7xl">
          Structured tailoring, considered footwear and frames built like small buildings. Cut with patience, worn without noise.
        </p>
        <div className="mt-24 grid grid-cols-3 border-t border-hairline">
          {stats.map(([n, label]) => (
            <div key={label} className="pt-6">
              <span className="num font-serif text-6xl text-bronze md:text-9xl">{n}</span>
              <p className="font-mono text-xs uppercase">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hwrap overflow-x-auto bg-obsidian text-alabaster md:overflow-hidden">
        <div className="track flex h-screen w-max items-center gap-8 px-12">
          <p className="w-[60vw] font-serif text-6xl italic md:w-[35vw] md:text-8xl">Six looks, one language.</p>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <figure key={n} className="h-[75vh] shrink-0">
              <img src={`/looks/look-${n}.png`} alt={`Look ${n}`} className="h-[68vh] w-auto" />
              <figcaption className="mt-3 font-mono text-xs">0{n} / 06</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}