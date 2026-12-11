import { Leaf, Truck, Wallet, Clock } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

const farmDetailsPhoto =
  "/WhatsApp%20Image%202026-12-08%20at%201.05.30%20PM.jpeg";

const features = [
  {
    icon: Leaf,
    title: "Raised Right Here",
    desc: "Every bird is raised on our farm in Kitengela — no middlemen, no guesswork about where it came from.",
  },
  {
    icon: Clock,
    title: "Cut Same-Day",
    desc: "Chicken is dressed the day it's sold. What you buy today came off the farm today.",
  },
  {
    icon: Wallet,
    title: "Honest Prices",
    desc: "One price board, no haggling. What's on the list is what you pay, every visit.",
  },
  {
    icon: Truck,
    title: "Fast in Kitengela",
    desc: "Order on WhatsApp and we'll sort out quick delivery around Kitengela town and Nairobi.",
  },
];

function Feature({ f, index }) {
  const [ref, visible] = useReveal();
  const Icon = f.icon;
  return (
    <div
      ref={ref}
      className={`relative pl-6 border-l-2 border-bone/20 transition-all duration-700 ${
        visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-scale-light">
        <Icon className="h-3.5 w-3.5 text-forest" strokeWidth={2.5} />
      </div>
      <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide">{f.title}</h3>
      <p className="font-body text-bone/75 text-sm sm:text-base mt-2 leading-relaxed max-w-sm">
        {f.desc}
      </p>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-24 bg-forest py-24 text-bone sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="font-tag text-xs tracking-[0.25em] uppercase text-leaf mb-4">
              Why Baracuda
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Fast like the name.
              <br />
              Fresh like a farm.
            </h2>
            <figure className="relative mt-8 aspect-[4/3] overflow-hidden">
              <img
                src={farmDetailsPhoto}
                alt="Broiler chickens behind mesh in the Baracuda Farm poultry house"
                className="absolute inset-0 h-full w-full object-cover object-[center_78%]"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-transparent"
              />
              <figcaption className="absolute bottom-4 left-4 font-tag text-[10px] uppercase tracking-[0.15em] text-bone sm:text-xs">
                A closer look at our broiler house
              </figcaption>
            </figure>
          </div>

          <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:pt-12">
            {features.map((f, i) => (
              <Feature f={f} index={i} key={f.title} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
