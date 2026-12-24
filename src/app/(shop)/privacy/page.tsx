export const metadata = { title: "Privacy | ORVENNE" };

const parts = [
  ["What we collect", "When you place an order: your name, phone number, city, address and the items ordered."],
  ["Why", "To confirm, deliver and support your order. We do not sell your details."],
  ["Where it is kept", "Order details are stored in our database provider, Supabase."],
  ["Your bag", "Your bag is saved in your own browser. Clearing browser data removes it."],
  ["Sharing", "Delivery details are shared with the courier who brings your order."],
  ["Your choices", "You can ask to see, correct or delete your details by emailing ahmedsidhu97@gmail.com."],
];

export default function Privacy() {
  return (
    <section className="mx-auto min-h-screen max-w-3xl px-4 pb-24 pt-32">
      <h1 className="rise font-serif text-6xl">Privacy</h1>
      <p className="mb-12 mt-3 font-mono text-xs text-slate-ink">Last updated: December 2026</p>
      {parts.map(([title, text]) => (
        <div key={title} className="border-t border-hairline py-6">
          <h2 className="font-serif text-2xl">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-ink">{text}</p>
        </div>
      ))}
    </section>
  );
}