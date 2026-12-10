const MARQUEE_ITEMS = [
  "Cash on Delivery",
  "Easy Return",
  "Quality Checked",
  "Fast Delivery",
  "Made in Bangladesh",
  "Secure Checkout",
];

export default function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y border-border bg-background py-4"
    >
      <div className="animate-marquee flex whitespace-nowrap">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <span
            key={i}
            className="mx-8 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary"
          >
            <span className="h-1 w-1 rounded-full bg-current" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
