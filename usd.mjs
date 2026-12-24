import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const files = readdirSync("src", { recursive: true })
  .filter((f) => /\.tsx?$/.test(f))
  .map((f) => "src/" + f.replaceAll("\\", "/"));

for (const file of files) {
  const old = readFileSync(file, "utf8");
  let s = old
    .replace(/PKR \{(.+?)\.toLocaleString\("en-PK"\)\}/g, (_, x) => `\${${x}.toLocaleString("en-US")}`)
    .replaceAll("PKR ${", () => "$${")
    .replaceAll('"en-PK"', '"en-US"')
    .replaceAll('priceCurrency: "PKR"', 'priceCurrency: "USD"')
    .replaceAll("total_pkr", "total_usd")
    .replaceAll('"orvenne-bag"', '"orvenne-bag-usd"');

  if (file.endsWith("config/catalog.ts") && !s.includes("const usd")) {
    s = s
      .replace("export const item =", () => "const usd = (n: number) => Math.ceil(n / 2800) * 10 - 1;\n\nexport const item =")
      .replace("price: prices[p.type] }", "price: usd(prices[p.type]) }")
      .replace("return { id, type, look, price, name", "return { id, type, look, price: usd(price), name");
  }

  if (s !== old) {
    writeFileSync(file, s);
    console.log("Updated", file);
  }
}