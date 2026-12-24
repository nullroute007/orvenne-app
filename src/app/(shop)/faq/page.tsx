export const metadata = { title: "FAQ | ORVENNE" };

const faqs = [
  ["How do I order?", "Choose a size, add the piece to your bag, then open the bag and press Checkout."],
  ["How can I pay?", "Cash on Delivery. Online payment is not available yet."],
  ["Do I need an account?", "No. You can check out as a guest."],
  ["How do I choose a size?", "Sizes are listed on each product. If you are unsure, email us before ordering."],
  ["When will my order arrive?", "Delivery time is confirmed with you before dispatch."],
  ["Can I return or exchange?", "Email us with your order number and we will explain the options."],
];

export default function Faq() {
  return (
    <section className="mx-auto min-h-screen max-w-3xl px-4 pb-24 pt-32">
      <h1 className="rise mb-12 font-serif text-6xl">Questions</h1>
      {faqs.map(([q, a], i) => (
        <details key={q} className="rise group border-t border-hairline py-5" style={{ animationDelay: `${i * 80}ms` }}>
          <summary className="flex cursor-pointer list-none justify-between font-serif text-2xl">
            {q}
            <span className="text-bronze transition-transform duration-300 group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 text-sm text-slate-ink">{a}</p>
        </details>
      ))}
    </section>
  );
}