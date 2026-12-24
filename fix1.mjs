import { readFileSync, writeFileSync } from "node:fs";
const edit = (file, change) => writeFileSync(file, change(readFileSync(file, "utf8")));

edit("src/components/orbit/orbit-hero.tsx", (s) => s.replace(
  '`/products/${type.toLowerCase()}-${look + 1}.png`',
  () => '`/looks/look-${look + 1}.png`'));

edit("src/components/product/garments.tsx", (s) => s
  .replace('"jacket-1", ', "")
  .replace('"trousers-1", ', ""));

edit("src/app/globals.css", (s) => s.includes("overflow-x: clip") ? s : s + "\nhtml, body { overflow-x: clip; }\n");
console.log("Done");