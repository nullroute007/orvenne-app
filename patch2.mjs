import { readFileSync, writeFileSync } from "node:fs";
const edit = (file, change) => writeFileSync(file, change(readFileSync(file, "utf8")));

edit("src/lib/actions/checkout.ts", (s) => s.includes("l.look >= 100") ? s :
  s.replace(/l\.look < \d+/, "(l.look < 30 || (l.look >= 100 && l.look < 124))"));

edit("src/components/cart/add-to-bag.tsx", (s) => s.includes("art(item.type") ? s :
  s.replace('"use client";', '"use client";\nimport { art } from "../product/garments";')
   .replace(/img\.src = `\/products[^\n]*`;/, () =>
     "img.src = item.look >= 100 ? art(item.type, item.look) : `/products/${item.type.toLowerCase()}-${(item.look % 6) + 1}.png`;"));

// Mard ke liye mardana, aurat ke liye zanana options
edit("src/components/orbit/orbit-hero.tsx", (s) => s.includes("active % 2") ? s :
  s.replace("n !== active && have.includes", 'n !== active && (p.name === "Glasses" || n % 2 === active % 2) && have.includes'));
console.log("Done");