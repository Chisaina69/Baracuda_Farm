import { ArrowDown, MapPin, MessageCircle } from "lucide-react";
import { waLink } from "../data/siteConfig";

const farmPhoto =
  "/WhatsApp%20Image%202026-12-08%20at%201.05.31%20PM.jpeg";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[90svh] scroll-mt-24 items-center overflow-hidden bg-ink pt-24 pb-16"
    >
      <figure className="absolute inset-0 z-0">
        <img
          src={farmPhoto}
          alt="Broiler chickens inside the Baracuda Farm poultry house in Kitengela"
          className="h-full w-full object-cover object-[center_72%]"
          fetchPriority="high"
        />
        <figcaption className="absolute bottom-4 right-4 z-20 max-w-[calc(100%-2rem)] bg-ink/80 px-3 py-2 text-right text-[10px] leading-relaxed text-bone/80 backdrop-blur-sm sm:bottom-6 sm:right-8 sm:max-w-md sm:text-xs">
          Baracuda broiler house · Kitengela, Kenya
        </figcaption>
      </figure>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/5"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-ink/35 via-transparent to-ink/15"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex items-center gap-2 font-tag text-xs uppercase tracking-[0.18em] text-yolk sm:text-sm">
            <MapPin className="h-4 w-4" />
            Kitengela · Kajiado County
          </p>

          <h1 className="max-w-3xl font-body text-5xl font-extrabold leading-[0.98] tracking-[-0.055em] text-bone sm:text-7xl lg:text-8xl">
            Fresh broilers.
            <span className="mt-2 block text-yolk">Raised in Kitengela.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-bone/90 sm:text-xl">
            Kuku safi, kutoka shambani. Choose a whole bird or the cuts your
            family loves, then order directly from Baracuda Farm.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={waLink("Hi Baracuda, I'd like to place an order.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-sm bg-ember px-6 py-3.5 font-bold text-bone transition-colors hover:bg-ember-dark"
            >
              <MessageCircle className="h-5 w-5" />
              Order on WhatsApp
            </a>
            <a
              href="#products"
              className="inline-flex items-center gap-2 border-b border-bone/60 px-1 py-3.5 font-bold text-bone transition-colors hover:border-yolk hover:text-yolk"
            >
              See today&rsquo;s prices
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-bone/30 pt-5 text-xs font-bold uppercase tracking-wider text-bone/85 sm:text-sm">
            {["Farm-raised broilers", "Fresh cuts", "Fair KES prices"].map(
              (item) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-yolk" />
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
