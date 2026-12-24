import { colors } from "@/config/catalog";
import { SHOP } from "@/config/shop";

const PRODUCTS = [
  "glasses-1", "glasses-2", "glasses-3", "jacket-2", "jacket-4",
  "trousers-3", "trousers-6", "shoes-1", "shoes-3", "shoes-5",
];
const crop: Record<string, { y: number; zoom: number }> = {
  glasses: { y: 0.15, zoom: 7 }, jacket: { y: 0.39, zoom: 2.3 },
  trousers: { y: 0.67, zoom: 2.3 }, shoes: { y: 0.89, zoom: 5 },
};

export function Garment({ type, look, className = "" }: { type: string; look: number; className?: string }) {
  if (look >= 200) {
    const p = SHOP.find((s) => s.look === look);
    return <img src={p ? `/shop/${p.file}` : undefined} alt="" className={`object-cover ${className}`} />;
  }
  const key = type.toLowerCase();
  const base = (look % 6) + 1;
  const filter = colors[Math.floor(look / 6)]?.filter ?? "none";
  const { y, zoom } = crop[key] ?? crop.jacket;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {PRODUCTS.includes(`${key}-${base}`) ? (
        <img src={`/products/${key}-${base}.png`} alt="" style={{ filter }} className="h-full w-full object-contain" />
      ) : (
        <img src={`/looks/look-${base}.png`} alt="" className="absolute left-1/2 max-w-none -translate-x-1/2"
          style={{ filter, height: `${zoom * 100}%`, top: `${50 - y * zoom * 100}%` }} />
      )}
    </div>
  );
}