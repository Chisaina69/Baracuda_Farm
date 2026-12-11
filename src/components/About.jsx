import { useReveal } from "../hooks/useReveal";

const farmStoryPhoto =
  "/WhatsApp%20Image%202026-12-08%20at%201.05.32%20PM.jpeg";

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="scroll-mt-24 bg-bone py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div
            ref={ref}
            className={`transition-all duration-700 ${
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="font-tag text-xs tracking-[0.25em] uppercase text-ember mb-4">
              Our Story
            </p>
            <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl mb-6">
              Built on the
              <br />
              Kitengela plains.
            </h2>
            <div className="space-y-4 font-body text-ash text-base sm:text-lg leading-relaxed max-w-xl">
              <p>
                Baracuda started with a simple idea: chicken in Kitengela and Nairobi
                should be fresh, fairly priced, and easy to order — no
                middlemen, no stale stock, no guessing games.
              </p>
              <p>
                We raise our birds on our own farm, dress them fresh, and
                sell everything from the whole bird down to the gizzards
                and heads, because a good farm wastes nothing and a good
                customer deserves all of it at a fair price.
              </p>
              <p>
                Today Baracuda supplies households, butcheries and food
                joints across Kitengela who want chicken that was on the
                farm this morning — not in a cold store for a week.
              </p>
            </div>
          </div>

          <figure className="relative min-h-[360px] overflow-hidden text-bone sm:min-h-[420px]">
            <img
              src={farmStoryPhoto}
              alt="Broiler chickens in the Baracuda Farm house in Kitengela"
              className="absolute inset-0 h-full w-full object-cover object-[center_72%]"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/10"
            />
            <figcaption className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12">
              <p className="font-tag text-xs uppercase tracking-[0.2em] text-yolk">
                Baracuda Farm · Kitengela
              </p>
              <div>
                <p className="font-display text-3xl leading-tight sm:text-4xl">
                  &ldquo;Nothing leaves the farm unless it&rsquo;s fresh enough
                  to serve our own family.&rdquo;
                </p>
                <p className="mt-6 font-tag text-xs uppercase tracking-[0.18em] text-bone/80 sm:text-sm">
                  — The Baracuda Farm Promise
                </p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
