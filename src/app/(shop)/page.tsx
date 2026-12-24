import Dress from "@/components/motion/dress";
import Story from "@/components/motion/story";
import Landing from "@/components/motion/landing";
import Collection from "@/components/product/collection";
import Link from "next/link";
import OrbitHero from "@/components/orbit/orbit-hero";
import HomeMotion from "@/components/motion/home-motion";
import Rail from "@/components/product/rail";

const Title = ({ children }: { children: string }) => (
  <h2 className="title mb-10 font-serif text-5xl md:text-7xl">{children}</h2>
);

export default function Home() {
  return (
    <HomeMotion>
      <Landing />
      <Dress />
      <Story />
      <div id="hero"><OrbitHero /></div>
      <Rail />
      <Collection />

      <section className="eyewear flex min-h-screen flex-col items-center justify-center px-4 py-24">
        <Title>Eyewear</Title>
        <div style={{ perspective: 1000 }}>
          <img src="/products/glasses-1.png" alt="Square frame" className="frame w-[min(80vw,520px)] mix-blend-multiply" />
        </div>
        <Link href="/eyewear" className="mt-8 font-mono text-xs uppercase underline">View frames</Link>
      </section>

      <section className="px-4 py-24 md:px-12">
        <Title>Lookbook</Title>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <figure key={n} className="drift">
              <img src={`/looks/look-${n}.png`} alt={`Look ${n}`} className="aspect-[2/3] w-full object-cover" />
              <figcaption className="mt-2 font-mono text-xs">Study 0{n}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </HomeMotion>
  );
}