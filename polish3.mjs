import { readFileSync, writeFileSync } from "node:fs";

function swap(file, find, put) {
  const s = readFileSync(file, "utf8");
  if (s.includes(put)) return console.log("Already done:", file);
  if (!s.includes(find)) return console.log("NOT FOUND:", file);
  writeFileSync(file, s.replace(find, () => put));
  console.log("OK:", file);
}

const layout = "src/app/(shop)/layout.tsx";
swap(layout, "<SmoothScroll />", "<SmoothScroll />\n      <Extras />");
swap(layout, "import SmoothScroll", 'import Extras from "@/components/motion/extras";\nimport SmoothScroll');

// Products par VIEW cursor
swap("src/components/motion/smooth-scroll.tsx", 'el.closest("figure img, .film")', 'el.closest("figure img, .film, article img")');

// Text image se tez chale (depth)
swap("src/components/motion/story.tsx", "{ yPercent: 80, opacity: 0 }", "{ yPercent: 180, opacity: 0 }");