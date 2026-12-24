import Link from "next/link";

const links = ["Apparel", "Eyewear", "Footwear"];

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 text-center">
      <Link href="/" className="rise font-serif text-xl tracking-[0.26em]">ORVENNE</Link>

      <div className="mt-10 flex items-center font-serif text-[30vw] leading-none md:text-[18vw]" aria-label="404">
        <span className="rise" aria-hidden="true">4</span>
        <span className="rise" style={{ animationDelay: "120ms" }} aria-hidden="true">
          <svg viewBox="0 0 32 32" className="mx-2 h-[0.75em] w-[0.75em]" fill="none" strokeWidth="1">
            <path d="M19.1 4.4 A12 12 0 1 0 26.4 10" stroke="var(--obsidian)" />
            <path d="M16 0.75 V31.25" stroke="var(--bronze)" />
          </svg>
        </span>
        <span className="rise" style={{ animationDelay: "240ms" }} aria-hidden="true">4</span>
      </div>

      <h1 className="rise mt-6 font-serif text-4xl italic" style={{ animationDelay: "360ms" }}>
        This piece is not in the collection.
      </h1>
      <p className="rise mt-3 text-sm text-slate-ink" style={{ animationDelay: "440ms" }}>
        The page you are looking for has moved or never existed.
      </p>

      <div className="rise mt-10 flex flex-wrap justify-center gap-3 font-mono text-xs uppercase" style={{ animationDelay: "520ms" }}>
        <Link href="/" className="border border-obsidian bg-obsidian px-6 py-4 text-alabaster">Back to home</Link>
        {links.map((l) => (
          <Link key={l} href={`/${l.toLowerCase()}`} className="border border-hairline px-6 py-4 hover:border-bronze">{l}</Link>
        ))}
      </div>
    </main>
  );
}