import { readFileSync, writeFileSync } from "node:fs";
const edit = (file, change) => writeFileSync(file, change(readFileSync(file, "utf8")));

edit("src/lib/actions/checkout.ts", (s) => s.replace("l.look < 6", "l.look < 30"));
edit("src/components/cart/add-to-bag.tsx", (s) => s.replaceAll("item.look + 1", "(item.look % 6) + 1"));
edit("src/app/(shop)/page.tsx", (s) => s.includes("motion/landing") ? s :
  'import Landing from "@/components/motion/landing";\nimport Collection from "@/components/product/collection";\n' +
  s.replace('<div id="hero">', '<Landing />\n      <div id="hero">').replace("<Rail />", "<Rail />\n      <Collection />"));
console.log("Done");