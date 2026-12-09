import { siteConfig } from "../data/siteConfig";

const links = [
  { href: "#products", label: "Prices" },
  { href: "#why-us", label: "Why Us" },
  { href: "#about", label: "Our Story" },
  { href: "#location", label: "Location" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-bone/60 border-t border-bone/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 64 64" className="w-8 h-8">
              <rect width="64" height="64" rx="14" fill="#B8482D" />
              <path d="M10 40 L28 14 L34 14 L20 38 L54 38 L54 44 L14 44 Z" fill="#2B261F" />
              <path d="M30 50 L44 26 L50 26 L38 48 Z" fill="#E1AD4D" />
            </svg>
            <span className="font-display text-xl tracking-wide text-bone">BARACUDA</span>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm hover:text-yolk transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-8 border-t border-bone/10 flex flex-col sm:flex-row justify-between gap-3 text-xs">
          <p>© {new Date().getFullYear()} Baracuda Farm. {siteConfig.town}.</p>
          <p>Farm fresh chicken, cut daily.</p>
        </div>
      </div>
    </footer>
  );
}
