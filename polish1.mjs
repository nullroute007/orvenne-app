import { readFileSync, writeFileSync } from "node:fs";

function swap(file, find, put) {
  const s = readFileSync(file, "utf8");
  if (!s.includes(find)) return console.log("NOT FOUND:", file, "->", find.slice(0, 50));
  writeFileSync(file, s.replace(find, () => put));
  console.log("OK:", file);
}

const story = "src/components/motion/story.tsx";
// 1. Images saaf alag nazar aayen
swap(story, "scene absolute inset-0 flex items-center justify-center bg-stone", "scene absolute inset-0 flex items-center justify-center border-t-[12px] border-alabaster bg-stone");
swap(story, ".forEach((scene, i) => {", ".forEach((scene, i, all) => {");
swap(story, 'film.fromTo(scene.querySelector("img"), { scale: 1.35 }',
  'if (i) film.to(all[i - 1].querySelectorAll("img, p"), { yPercent: -12, opacity: 0, ease: "none" }, "<");\n        film.fromTo(scene.querySelector("img"), { scale: 1.35 }');
// 3. Study One narmi se ruke
swap(story, '.to(".left", { xPercent: -120, ease: "none" }, 0)', '.to(".left", { xPercent: -120, ease: "power3.out" }, 0)');
swap(story, '.to(".right", { xPercent: 120, ease: "none" }, 0)', '.to(".right", { xPercent: 120, ease: "power3.out" }, 0)');
// 5. Cards aahista
swap(story, "mb-[30vh]", "mb-[60vh]");

// 2. Marquee footer par na charhe
swap("src/components/layout/footer.tsx", "sticky bottom-0 bg-obsidian", "relative z-10 bg-obsidian");

// 4. Scroll karte hi DRAG gayab
swap("src/components/motion/smooth-scroll.tsx", 'window.addEventListener("pointermove", move);',
  'window.addEventListener("scroll", () => gsap.to(pill.current, { opacity: 0, duration: 0.2 }), { passive: true });\n    window.addEventListener("pointermove", move);');

// Size na chunne par shake
swap("src/components/cart/add-to-bag.tsx", 'if (!size) return setNote("Please select a size");',
  `if (!size) {
      const row = e.currentTarget.previousElementSibling!;
      gsap.fromTo(row, { x: -10 }, { x: 0, duration: 0.7, ease: "elastic.out(1, 0.2)" });
      gsap.fromTo(row.children, { borderColor: "#8F4F33" }, { borderColor: "#DCD9D0", duration: 1.4, clearProps: "borderColor" });
      return setNote("Please select a size");
    }`);