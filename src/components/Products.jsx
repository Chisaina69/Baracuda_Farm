import { Leaf, MessageCircle } from "lucide-react";
import { products, moreCuts, vegetables } from "../data/products";
import { waLink } from "../data/siteConfig";
import { WholeChicken, Leg, Gizzard, Head } from "./icons/ChickenIcons";
import { useReveal } from "../hooks/useReveal";
import chickenCutsPhoto from "../assets/chicken-cuts.jpg";
import chickenBreastPhoto from "../assets/chicken-breast.jpg";

const iconMap = {
  wholeChicken: WholeChicken,
  leg: Leg,
  gizzard: Gizzard,
  head: Head,
};

function ProductCard({ p, index }) {
  const [ref, visible] = useReveal();
  const Icon = iconMap[p.icon];
  return (
    <div
      ref={ref}
      className={`group relative border border-scale/20 border-t-4 border-t-scale bg-white p-7 text-ink shadow-sm transition-all duration-700 hover:-translate-y-1 hover:shadow-md sm:p-8 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-scale/10 text-scale transition-colors group-hover:bg-scale group-hover:text-bone">
          <Icon className="w-7 h-7" />
        </div>
        <div className="text-right">
          <div className="font-tag text-2xl font-bold text-ember sm:text-3xl">
            {p.price}
          </div>
          <div className="font-tag text-[11px] uppercase tracking-wider text-ash">
            KES / {p.unit === "kg" ? "kilo" : "bird"}
          </div>
        </div>
      </div>

      <h3 className="mt-6 font-display text-2xl tracking-wide">{p.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ash">{p.desc}</p>
      {p.weightNote && (
        <p className="mt-3 border-l-2 border-yolk pl-3 text-xs font-semibold leading-relaxed text-ink/70">
          {p.weightNote}
        </p>
      )}

      <a
        href={waLink(`Hi Baracuda, I'd like to order ${p.name} (KES ${p.price}/${p.unit}).`)}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-2 border-b-2 border-scale pb-1 text-sm font-bold uppercase tracking-wide text-scale transition-colors hover:border-ember hover:text-ember"
      >
        <MessageCircle className="w-4 h-4" />
        Order this
      </a>
    </div>
  );
}

export default function Products() {
  const [moreRef, moreVisible] = useReveal();

  return (
    <section id="products" className="scroll-mt-24 bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="max-w-2xl">
            <p className="font-tag text-xs tracking-[0.25em] uppercase text-scale mb-4">
              Today&rsquo;s Board
            </p>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
              Priced fair.
              <br />
              Prepared fresh.
            </h2>
            <p className="font-body text-ash mt-5 text-base sm:text-lg">
              From a whole bird to the cuts your family loves, find a fresh
              choice for every kitchen. Tap any item to order on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-[1.25fr_0.75fr] gap-3 sm:gap-4">
            <figure className="relative min-h-56 overflow-hidden rounded-3xl sm:min-h-72">
              <img
                src={chickenCutsPhoto}
                alt="Fresh chicken portions with vegetables on a wooden board"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-bone/95 px-3 py-1.5 text-xs font-bold text-ink sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-sm">
                Fresh cuts
              </figcaption>
            </figure>
            <figure className="relative min-h-56 overflow-hidden rounded-3xl sm:min-h-72">
              <img
                src={chickenBreastPhoto}
                alt="Fresh chicken breast cuts arranged on a wooden board"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-bone/95 px-3 py-1.5 text-xs font-bold text-ink sm:bottom-4 sm:left-4 sm:px-4 sm:py-2 sm:text-sm">
                Chicken breast
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {products.map((p, i) => (
            <ProductCard p={p} index={i} key={p.id} />
          ))}
        </div>

        <div className="relative isolate mt-12 overflow-hidden bg-forest p-5 text-bone shadow-lg shadow-forest/15 sm:p-8">
          <Leaf
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-12 -z-10 h-48 w-48 rotate-[-28deg] text-scale/35 sm:h-64 sm:w-64"
            strokeWidth={0.8}
          />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 flex items-center gap-2 font-tag text-xs uppercase tracking-[0.2em] text-leaf">
                <Leaf className="h-4 w-4" />
                Also from our farm
              </p>
              <h3 className="font-display text-2xl leading-tight text-bone sm:text-3xl">
                Fresh greens for your kitchen
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-bone/75 sm:text-base">
                See what we grow, and message us to check what&rsquo;s fresh
                today.
              </p>
            </div>
            <a
              href={waLink(
                "Hi Baracuda, which fresh vegetables are available today? I'm interested in kales, sukuma wiki, managu, pumpkin leaves and dhania.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-scale-light px-5 py-3 text-sm font-bold text-forest transition-colors hover:bg-bone"
            >
              <MessageCircle className="h-4 w-4" />
              Ask about today&rsquo;s greens
            </a>
          </div>

          <p className="mt-5 text-xs text-bone/60">
            Illustrative produce photos; availability may vary.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
            {vegetables.map((vegetable) => (
              <article
                key={vegetable.name}
                className="group min-w-0 overflow-hidden border border-bone/15 bg-bone shadow-md shadow-forest/20"
              >
                <figure className="aspect-[4/3] overflow-hidden bg-bone-dim">
                  <img
                    src={vegetable.image}
                    alt={vegetable.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </figure>
                <div className="p-3 sm:p-4">
                  <h4 className="font-display text-lg leading-tight text-ink sm:text-xl">
                    {vegetable.name}
                  </h4>
                  <p className="mt-2 flex flex-wrap gap-x-1 text-[10px] leading-relaxed text-ash">
                    <a
                      href={vegetable.source}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-scale"
                    >
                      Photo: {vegetable.artist}
                    </a>
                    <span aria-hidden="true">·</span>
                    <a
                      href={vegetable.license.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-2 hover:text-scale"
                    >
                      {vegetable.license.name}
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div
          ref={moreRef}
          className={`mt-8 flex flex-col gap-5 border border-scale/25 bg-scale/10 p-7 transition-all duration-700 sm:flex-row sm:items-center sm:justify-between sm:p-8 ${
            moreVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div>
            <h3 className="font-display text-xl tracking-wide sm:text-2xl">
              More cuts available
            </h3>
            <p className="font-body text-ash text-sm sm:text-base mt-1">
              {moreCuts.join(" · ")}
            </p>
          </div>
          <a
            href={waLink("Hi Baracuda, what's today's price for wings, breast, drumsticks, liver or feet?")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-scale px-6 py-3.5 text-sm font-bold text-bone transition-colors hover:bg-ink"
          >
            <MessageCircle className="w-4 h-4" />
            Ask today&rsquo;s price
          </a>
        </div>
      </div>
    </section>
  );
}
