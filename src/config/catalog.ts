import { SHOP } from "./shop";

export type Type = "Glasses" | "Jacket" | "Trousers" | "Shoes" | "Bag";

export const colors = [
  { name: "Original", filter: "none" },
  { name: "Sand", filter: "sepia(.6)" },
  { name: "Sage", filter: "sepia(.7) hue-rotate(55deg) saturate(.8)" },
  { name: "Clay", filter: "sepia(.7) hue-rotate(-25deg) saturate(1.6)" },
  { name: "Slate", filter: "grayscale(1) brightness(.95)" },
];

const data: Record<Exclude<Type, "Bag">, [string, number][]> = {
  Glasses: [["Frame 01 Square", 18500], ["Frame 02 Round", 19500], ["Frame 03 Tortoise", 19500], ["Frame 04 Square", 18500], ["Frame 05 Square", 18500], ["Frame 06 Round", 19500]],
  Jacket: [["Study Blazer", 28500], ["Long Coat", 42000], ["Slate Jacket", 27500], ["Stone Coat", 39500], ["Rust Jacket", 29500], ["Ecru Coat", 41000]],
  Trousers: [["Pleated Trouser", 14500], ["Obsidian Trouser", 14500], ["Ivory Trouser", 15500], ["Night Trouser", 14500], ["Sand Trouser", 15000], ["Bronze Trouser", 15000]],
  Shoes: [["Plinth Derby", 24000], ["Plinth Night", 24000], ["Bronze Loafer", 24000], ["Plinth Black", 24000], ["Slate Boot", 26000], ["Plinth Ink", 24000]],
};
const prices: Record<Type, number> = { Glasses: 17500, Jacket: 32000, Trousers: 14500, Shoes: 22500, Bag: 19500 };

export const sizes: Record<Type, string[]> = {
  Glasses: ["One size"],
  Bag: ["One size"],
  Jacket: ["S", "M", "L", "XL"],
  Trousers: ["28", "30", "32", "34", "36"],
  Shoes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"],
};

const usd = (n: number) => Math.ceil(n / 2800) * 10 - 1;

const houses = ["Marlow","Calder","Ashby","Linden","Orsay","Vale","Noor","Soren","Aster","Cove","Ridge","Ellis"];
const kinds: Record<Type, string> = { Glasses: "Frame", Jacket: "Coat", Trousers: "Trouser", Shoes: "Shoe", Bag: "Bag" };

export const item = (type: Type, look: number) => {
  const id = `${type}-${look}`;
  if (look >= 200) {
    const p = SHOP.find((s) => s.look === look)!;
    return { id, type, look, name: houses[(look - 201) % houses.length] + " " + kinds[p.type], price: usd(prices[p.type]) + ((look * 7) % 9) * 5 };
  }
  const [name, price] = data[type as Exclude<Type, "Bag">][look % 6];
  const color = Math.floor(look / 6);
  return { id, type, look, price: usd(price), name: color ? `${name} · ${colors[color].name}` : name };
};
export type Item = ReturnType<typeof item>;