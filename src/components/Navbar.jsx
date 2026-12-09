import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { waLink } from "../data/siteConfig";

const links = [
  { href: "#products", label: "Prices" },
  { href: "#why-us", label: "Why Us" },
  { href: "#about", label: "Our Story" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur transition-colors duration-300 ${
        scrolled || open
          ? "bg-bone/95 shadow-md shadow-ink/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            <span className="relative w-8 h-8 sm:w-9 sm:h-9">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                <rect width="64" height="64" rx="14" fill="#B8482D" />
                <path d="M10 40 L28 14 L34 14 L20 38 L54 38 L54 44 L14 44 Z" fill="#2B261F" />
                <path d="M30 50 L44 26 L50 26 L38 48 Z" fill="#E1AD4D" />
              </svg>
            </span>
            <span
              className={`pt-1 font-display text-2xl leading-none tracking-wide transition-colors sm:text-[28px] ${
                scrolled || open ? "text-ink" : "text-bone"
              }`}
            >
              BARACUDA
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`font-body text-sm font-semibold transition-colors ${
                  scrolled
                    ? "text-ink/80 hover:text-scale"
                    : "text-bone/90 hover:text-yolk"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href={waLink("Hi Baracuda, I'd like to place an order.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-scale px-5 py-2.5 text-sm font-bold text-bone transition-colors hover:bg-forest"
            >
              <MessageCircle className="w-4 h-4" />
              Order Now
            </a>
          </div>

          <button
            className={`p-2 transition-colors lg:hidden ${
              scrolled || open ? "text-ink" : "text-bone"
            }`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-bone lg:hidden">
          <nav className="flex flex-col px-5 py-4 gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/10 py-3 font-body font-semibold text-ink/85 transition-colors hover:text-scale"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink("Hi Baracuda, I'd like to place an order.")}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm bg-scale px-5 py-3 font-bold text-bone"
            >
              <MessageCircle className="w-4 h-4" />
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
