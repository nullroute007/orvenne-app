import { readFileSync, writeFileSync } from "node:fs";
const edit = (file, change) => writeFileSync(file, change(readFileSync(file, "utf8")));

edit("src/app/(shop)/page.tsx", (s) => s.includes("motion/story") ? s :
  'import Story from "@/components/motion/story";\n' + s.replace("<Landing />", "<Landing />\n      <Story />"));

edit("src/components/motion/smooth-scroll.tsx", (s) => s.replace(/lerp: 0\.08\b/, "lerp: 0.06, wheelMultiplier: 0.9"));
console.log("Done");