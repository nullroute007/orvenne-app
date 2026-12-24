"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import LogoMark from "../icons/logo-mark";
import BagButton from "../cart/cart-drawer";

const links = ["Apparel", "Eyewear", "Footwear", "Lookbook", "Archive"];

export default function Header() {
  const [compact, setCompact] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 80);
      setHidden(y > 160 && y > last.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 border-b border-hairline bg-alabaster transition-transform duration-500 ${hidden && !open ? "-translate-y-full" : ""}`}>
      <div className={`flex items-center justify-between px-4 transition-all duration-500 md:px-12 ${compact ? "h-14" : "h-20"}`}>
        <Link href="/" className="flex items-center gap-3 font-serif text-xl tracking-[0.26em]">
          <LogoMark /> ORVENNE
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-8 text-xs uppercase tracking-[0.12em] lg:flex">
          {links.map((l) => <Link key={l} href={`/${l.toLowerCase()}`} className="hover:text-bronze-ink"><span className="roll"><span data-text={l}>{l}</span></span></Link>)}
        </nav>
        <div className="flex gap-5 text-xs uppercase tracking-[0.12em]">
          <BagButton />
          <button className="uppercase lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav className="flex h-dvh flex-col gap-4 px-4 py-8 font-serif text-4xl lg:hidden">
          {links.map((l) => <Link key={l} href={`/${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</Link>)}
        </nav>
      )}
    </header>
  );
}