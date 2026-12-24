import Link from "next/link";

const columns = {
  Shop: ["Apparel", "Eyewear", "Footwear"],
  Care: ["FAQ", "Privacy"],
  House: ["About"],
};

const socials = [
  { name: "Instagram", url: "https://www.instagram.com/nullroute_0/", d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8Z M17 6.5v.5" },
  { name: "TikTok", url: "https://www.tiktok.com/@nullroute4", d: "M14 3v12a4 4 0 1 1-4-4 M14 3c0 3 2 5 5 5" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-obsidian px-4 pb-20 pt-16 text-alabaster md:px-12">
      <div className="grid grid-cols-3 gap-6">
        {Object.entries(columns).map(([title, items]) => (
          <div key={title}>
            <h2 className="mb-4 font-mono text-xs uppercase opacity-60">{title}</h2>
            <ul className="space-y-2 text-sm">
              {items.map((i) => <li key={i}><Link href={`/${i.toLowerCase()}`}>{i}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="my-12 text-center font-serif text-[15vw] leading-none tracking-[0.08em]">ORVENNE</p>
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-alabaster/20 pt-5 font-mono text-xs">
        <div className="flex gap-5">
          {socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={s.d} /></svg>
            </a>
          ))}
        </div>
        <Link href="/privacy">Privacy</Link>
        <a href="https://ahmedsidhu.vercel.app" target="_blank" rel="noopener noreferrer" className="border border-alabaster/40 px-4 py-3 hover:bg-alabaster hover:text-obsidian">Design and development by NULL ROUTE &#8599;</a>
      </div>
    </footer>
  );
}