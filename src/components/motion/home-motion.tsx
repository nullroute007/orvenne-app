"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export default function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const ease = "expo.out";
    const stage = "[aria-label^='Look carousel']";

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Page load timeline (blueprint chapter 4)
      SplitText.create("#hero h1", {
        type: "lines", mask: "lines", linesClass: "pb-2", autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 0.9, stagger: 0.08, delay: 0.2, ease }),
      });
      gsap.fromTo(`${stage} > div:first-child > div`,
        { clipPath: "inset(100% 0 0 0)", scale: 1.06 },
        { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.1, delay: 0.35, ease, clearProps: "all" });
      gsap.from(`${stage} > div:nth-child(n+2) > div`, { opacity: 0, duration: 0.8, delay: 0.55, clearProps: "all" });
      gsap.from("#hero aside > div", { y: 16, opacity: 0, duration: 0.6, stagger: 0.06, delay: 0.75, clearProps: "all" });
      gsap.from("[aria-label^='Zoom '] > span", { scale: 0, stagger: 0.1, delay: 1.1, ease: "back.out(2)", clearProps: "all" });

      // Hero leaves: pehle 60% scroll
      gsap.to("#hero > section", {
        scale: 0.94, opacity: 0.3, ease: "none",
        scrollTrigger: { trigger: "#hero", start: "top top", end: "+=60%", scrub: true },
      });

      gsap.utils.toArray<HTMLElement>(".title").forEach((el) => {
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "pb-2", autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 0.7, ease, scrollTrigger: { trigger: el, start: "top 85%" } }),
        });
      });

      gsap.from(".card", {
        clipPath: "inset(100% 0 0 0)", duration: 0.8, stagger: 0.07, ease,
        scrollTrigger: { trigger: ".cards", start: "top 75%" },
      });

      gsap.utils.toArray<HTMLElement>(".drift").forEach((el, i) => {
        gsap.fromTo(el, { y: i % 2 ? -40 : 40 }, {
          y: i % 2 ? 40 : -40, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      gsap.fromTo(".film", { scale: 0.7 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: ".film", start: "top bottom", end: "center center", scrub: true },
      });
    });

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".frame", { rotateY: -30, scale: 0.8 }, {
        rotateY: 30, scale: 1.1, ease: "none",
        scrollTrigger: { trigger: ".eyewear", start: "top top", end: "+=100%", pin: true, scrub: true },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}