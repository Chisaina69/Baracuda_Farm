import { products } from "../data/products";

function Item({ p }) {
  return (
    <span className="flex items-center gap-3 px-8 py-4 shrink-0">
      <span className="w-1.5 h-1.5 rounded-full bg-scale-light" />
      <span className="font-body font-bold uppercase tracking-wide text-sm sm:text-base">
        {p.name}
      </span>
      <span className="font-tag text-sm text-scale-light sm:text-base">
        KES {p.price}/{p.unit === "kg" ? "kg" : "bird"}
      </span>
    </span>
  );
}

export default function Marquee() {
  const doubled = [...products, ...products];
  return (
    <div className="overflow-hidden border-y border-bone/15 bg-forest text-bone">
      <div className="flex w-max animate-marquee motion-reduce:animate-none">
        {doubled.map((p, i) => (
          <Item p={p} key={p.id + i} />
        ))}
      </div>
    </div>
  );
}
