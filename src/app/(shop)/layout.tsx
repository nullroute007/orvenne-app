import type { ReactNode } from "react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import Shell from "@/components/motion/shell";
import Extras from "@/components/motion/extras";
import SmoothScroll from "@/components/motion/smooth-scroll";
import Fx from "@/components/motion/fx";
import Music from "@/components/motion/music";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Extras />
      <Shell />
      <Fx />
      <Music />
      <Header />
      <main className="relative z-10 bg-alabaster">
        {children}
        <div className="overflow-hidden border-y border-hairline py-6 font-serif text-4xl italic" aria-hidden="true">
          <div className="marquee flex w-max whitespace-nowrap">
            {[0, 1].map((i) => (
              <span key={i}>{"Architecture you can wear — Study 01 — ".repeat(3)}</span>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}