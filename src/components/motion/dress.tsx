"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { item, type Type } from "@/config/catalog";
import { Garment } from "../product/garments";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// y = photo mein cheez ki jagah, zoom = camera kitna qareeb jaye
const parts: { type: Type; word: string; y: number; zoom: number; place: string }[] = [
  { type: "Glasses", word: "Sight", y: 0.15, zoom: 2.6, place: "left-4 top-24 md:left-12" },
  { type: "Jacket", word: "Form", y: 0.37, zoom: 1.8, place: "right-4 top-24 md:right-12" },
  { type: "Trousers", word: "Line", y: 0.66, zoom: 1.7, place: "left-4 bottom-20 md:left-12" },
  { type: "Shoes", word: "Ground", y: 0.89, zoom: 2.6, place: "right-4 bottom-20 md:right-12" },
];

export default function Dress() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
      });
      const cards = gsap.utils.toArray<HTMLElement>(".tag");
      const words = gsap.utils.toArray<HTMLElement>(".big");

      parts.forEach((p, i) => {
        const side = i % 2 ? 1 : -1;
        tl.to(".cam", { scale: p.zoom, yPercent: (0.5 - p.y) * p.zoom * 100, duration: 1, ease: "power2.inOut" })
          .fromTo(words[i], { xPercent: 40, opacity: 0 }, { xPercent: -10, opacity: 0.14, duration: 1 }, "<")
          .fromTo(cards[i],
            { x: () => side * innerWidth * 0.6, rotation: side * 18, scale: 1.6, opacity: 0 },
            { x: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.8, ease: "power3.out" }, "<0.3")
          // product ud kar model par
          .to(cards[i], { x: () => -side * innerWidth * 0.3, scale: 0.2, rotation: -side * 10, opacity: 0, duration: 0.6, ease: "power2.in" }, "+=0.3")
          .to(words[i], { opacity: 0, duration: 0.3 }, "<");
      });

      tl.to(".cam", { scale: 1, yPercent: 0, duration: 1, ease: "power2.inOut" })
        .to(cards, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.4)" })
        .to({}, { duration: 0.6 })
        .to(cards, { opacity: 0, y: -60, duration: 0.5, stagger: 0.05 })
        .to(".fig", { xPercent: 180, duration: 1.4, ease: "power2.in" }, "<")
        .to(".cam", { y: -14, rotation: 1.5, duration: 0.14, repeat: 9, yoyo: true, ease: "sine.inOut" }, "<")
        .fromTo(".end", { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");
    });
  }, { scope: root });

  return (
    <section ref={root} className="h-[700vh] bg-stone">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        {parts.map((p) => (
          <p key={p.word} aria-hidden="true" className="big pointer-events-none absolute font-serif text-[30vw] italic leading-none opacity-0">
            {p.word}
          </p>
        ))}

        <div className="fig relative aspect-[2/3] h-[86vh]">
          <div className="cam h-full w-full">
            <img src="/looks/look-1.png" alt="Model in the Study 01 look" className="h-full w-full object-cover [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]" />
          </div>
        </div>

        {parts.map((p) => {
          const product = item(p.type, 0);
          return (
            <div key={p.type} className={`tag absolute w-28 border border-obsidian bg-alabaster p-2 md:w-48 ${p.place}`}>
              <Garment type={p.type} look={0} className="aspect-square w-full" />
              <p className="mt-2 font-serif text-base md:text-xl">{product.name}</p>
              <p className="font-mono text-xs text-slate-ink">${product.price}</p>
            </div>
          );
        })}

        <div className="pointer-events-none absolute overflow-hidden">
          <h2 className="end translate-y-full font-serif text-[14vw] italic leading-tight">Study One</h2>
        </div>
      </div>
    </section>
  );
}