import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// gender, type, naam, photo IDs (number = Pexels, text = Unsplash)
const list = [
  ["men", "Shoes", "Derby", ["NySU2CFS9Eo", "si2oVBJRF-0", "yAF9FGmB3oY", 40263252, 8670488, 15059774, 7926150, 5383294, 15557045, 2529148]],
  ["men", "Glasses", "Frame", ["FlP6C5pkMKs", "TWorVdBUSbQ", "aqAHdkNQMrI", 25651729, 27111647]],
  ["women", "Bag", "Purse", [22432987, 36356649, 17152271, 22434758, 22432984, 22434773, 8502477, 17938771]],
  ["women", "Trousers", "Trouser", [39457747, 39457521, 39457696, 39457503, 39457509, 39457561]],
  ["women", "Shoes", "Heel", [38417952, 22500809, 26772100, 6046184]],
  ["women", "Jacket", "Coat", [19129082, 18962296]],
];

mkdirSync("public/shop", { recursive: true });
const shop = [];
let look = 200;
for (const [g, type, label, ids] of list) {
  for (const [i, id] of ids.entries()) {
    look++;
    const url = typeof id === "number"
      ? `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=900`
      : `https://unsplash.com/photos/${id}/download?force=true&w=900`;
    const file = `${g}-${type.toLowerCase()}-${i + 1}.jpg`;
    try {
      const res = await fetch(url);
      if (!res.ok || !res.headers.get("content-type")?.startsWith("image")) throw new Error(res.status);
      writeFileSync(`public/shop/${file}`, Buffer.from(await res.arrayBuffer()));
      shop.push({ look, g, type, file, name: `${label} ${String(i + 1).padStart(2, "0")}` });
      console.log("OK  ", file);
    } catch (e) {
      console.log("FAIL", file, e.message);
    }
  }
}

writeFileSync("src/config/shop.ts",
  `import type { Type } from "./catalog";\n\nexport const SHOP: { look: number; g: string; type: Type; file: string; name: string }[] = ${JSON.stringify(shop, null, 2)};\n`);

const edit = (f, change) => writeFileSync(f, change(readFileSync(f, "utf8")));
edit("src/lib/actions/checkout.ts", (s) => s.includes("l.look >= 200") ? s :
  s.replace(/\(l\.look < 30 \|\| \(l\.look >= 100 && l\.look < 124\)\)|l\.look < \d+/, "(l.look < 30 || (l.look >= 200 && l.look < 300))"));
edit("src/components/cart/add-to-bag.tsx", (s) => s
  .replace(/import \{ art \}[^\n]*\n/, "")
  .replace(/img\.src = item\.look[^\n]*;/, () =>
    'img.src = item.look >= 200 ? (document.activeElement?.closest("article")?.querySelector("img")?.src ?? "") : `/products/${item.type.toLowerCase()}-${(item.look % 6) + 1}.png`;'));
console.log(shop.length + " photos ready");