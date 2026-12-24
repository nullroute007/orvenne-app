import { item, type Item } from "@/config/catalog";
import AddToBag from "../cart/add-to-bag";
import { Garment } from "./garments";

export default function CategoryPage({ title, items }: { title: string; items: Item[] }) {
  const all = [...new Set(items.map((i) => i.type))].flatMap((t) => [0, 1, 2, 3, 4, 5].map((n) => item(t, n)));

  return (
    <section className="min-h-screen px-4 pb-24 pt-32 md:px-12">
      <h1 className="rise mb-12 font-serif text-6xl">{title}</h1>
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-3">
        {all.map((i, k) => (
          <article key={i.id}>
            <div className="rise" style={{ animationDelay: `${k * 80}ms` }}>
              <div className="group relative aspect-[4/5] overflow-hidden bg-stone">
                <Garment type={i.type} look={i.look} className="h-full w-full transition duration-700 group-hover:scale-110 group-hover:opacity-0" />
                <img src={`/looks/look-${i.look + 1}.png`} alt={`${i.name} on model`}
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition duration-700 group-hover:scale-100 group-hover:opacity-100" />
              </div>
              <h2 className="mt-4 font-serif text-2xl">{i.name}</h2>
              <p className="font-mono text-xs text-slate-ink">${i.price.toLocaleString("en-US")}</p>
              <AddToBag item={i} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}