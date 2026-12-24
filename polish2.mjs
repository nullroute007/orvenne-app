import { readFileSync, writeFileSync } from "node:fs";

function swap(file, find, put) {
  const s = readFileSync(file, "utf8");
  if (s.includes(put)) return console.log("Already done:", file);
  if (!s.includes(find)) return console.log("NOT FOUND:", file);
  writeFileSync(file, s.replace(find, () => put));
  console.log("OK:", file);
}

const layout = "src/app/(shop)/layout.tsx";
swap(layout, "<SmoothScroll />", "<SmoothScroll />\n      <Shell />");
swap(layout, "import SmoothScroll", 'import Shell from "@/components/motion/shell";\nimport SmoothScroll');

swap("src/components/layout/header.tsx", 'className="hover:text-bronze-ink">{l}</Link>',
  'className="hover:text-bronze-ink"><span className="roll"><span data-text={l}>{l}</span></span></Link>');

swap("src/app/globals.css", '@import "lenis/dist/lenis.css";', `@import "lenis/dist/lenis.css";

.curtain { position: fixed; inset: 0; z-index: 90; display: flex; flex-direction: column; gap: 16px; align-items: center; justify-content: center; background: #141414; color: #F6F5F2; letter-spacing: .4em; pointer-events: none; animation: lift .9s cubic-bezier(.65,0,.35,1) .8s forwards; }
.curtain path { stroke-dasharray: 100; animation: draw .7s ease both; }
@keyframes draw { from { stroke-dashoffset: 100; } }
@keyframes lift { to { transform: translateY(-101%); visibility: hidden; } }
@media (prefers-reduced-motion: reduce) { .curtain { display: none; } }

.roll { display: block; height: 1.4em; line-height: 1.4em; overflow: hidden; }
.roll > span { display: block; transition: transform .45s cubic-bezier(.16,1,.3,1); }
.roll > span::after { content: attr(data-text); display: block; }
a:hover .roll > span { transform: translateY(-50%); }

header { transition: background-color .4s, color .4s, transform .5s; }
header[data-dark] { background: #141414; color: #F6F5F2; border-color: transparent; }`);