export const metadata = { title: "About | ORVENNE" };

const values = [
  ["Structure", "Tailoring with clear lines and nothing added for show."],
  ["Material", "Pieces chosen to be worn for years, not one season."],
  ["Restraint", "A quiet palette, so each piece works with the next."],
];

export default function About() {
  return (
    <section className="min-h-screen px-4 pb-24 pt-32 md:px-12">
      <h1 className="rise max-w-4xl font-serif text-5xl leading-tight md:text-8xl">
        Architecture <em className="text-bronze">you can wear.</em>
      </h1>
      <p className="rise mt-8 max-w-xl leading-relaxed text-slate-ink">
        ORVENNE is a concept store for apparel, footwear and eyewear. Structured tailoring,
        considered shoes and frames treated like small buildings.
      </p>
      <div className="mt-20 grid gap-8 md:grid-cols-3">
        {values.map(([title, text], i) => (
          <div key={title} className="rise border-t border-hairline pt-5" style={{ animationDelay: `${i * 120}ms` }}>
            <h2 className="font-serif text-3xl">{title}</h2>
            <p className="mt-3 text-sm text-slate-ink">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}