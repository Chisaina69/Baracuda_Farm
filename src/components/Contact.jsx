import { MessageCircle, Phone, Mail } from "lucide-react";
import { siteConfig, waLink } from "../data/siteConfig";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const [ref, visible] = useReveal();

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-forest text-bone">
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-100"
        preserveAspectRatio="none"
        viewBox="0 0 1440 500"
      >
        <path d="M0 500 L0 340 L420 500Z" fill="#17291c" fillOpacity="0.65" />
        <path d="M1440 0 L1440 180 L1040 0Z" fill="#496447" fillOpacity="0.55" />
      </svg>

      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-5 sm:px-8 py-24 sm:py-32 transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        <div className="max-w-3xl">
          <p className="font-tag text-xs tracking-[0.25em] uppercase text-leaf mb-4">
            Ready When You Are
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6">
            Order your chicken
            <br />
            the fast way.
          </h2>
          <p className="font-body text-bone/90 text-lg max-w-xl">
            Message us on WhatsApp with what you need and we&rsquo;ll sort
            out the rest — pickup or delivery around Kitengela.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <a
            href={waLink("Hi Baracuda, I'd like to place an order.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 bg-ink hover:bg-ink-soft transition-colors text-bone font-bold px-7 py-4 rounded-sm clip-notch"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
          </a>
          <a
            href={`tel:+${siteConfig.whatsappNumber}`}
            className="inline-flex items-center gap-2.5 border-2 border-bone/50 hover:border-bone transition-colors font-bold px-7 py-4 rounded-sm"
          >
            <Phone className="w-5 h-5" />
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2.5 border-2 border-bone/50 hover:border-bone transition-colors font-bold px-7 py-4 rounded-sm"
          >
            <Mail className="w-5 h-5" />
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
}
