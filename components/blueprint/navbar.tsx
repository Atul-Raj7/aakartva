import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Packages", href: "#packages" },
  { label: "Founders", href: "#founders" },
  { label: "Contact", href: "#book-a-call" },
];

export function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full border-b border-blueprint bg-surface/85 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 sm:h-20 max-w-7xl items-center justify-between px-4 sm:px-6"
      >
        {/* Brand */}
        <a href="#" className="flex flex-col justify-center group">
          <span className="font-syne text-lg sm:text-2xl font-extrabold tracking-[0.15em] leading-none text-ink">
            ΛΛKΛRTVA
          </span>
          <span className="mt-1 font-space-mono text-[8px] sm:text-[9px] font-bold tracking-[0.24em] text-ink-muted">
            {SITE_CONFIG.tagline}
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-10 font-space-mono text-sm font-bold tracking-widest text-ink">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="uppercase transition-colors hover:text-brand-accent"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Call Us CTA */}
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="border border-brand-accent bg-brand-accent px-4 py-2 sm:px-5 sm:py-2.5 font-space-mono text-xs sm:text-sm uppercase tracking-wider text-white transition-colors hover:bg-transparent hover:text-brand-accent"
        >
          Call Us
        </a>
      </nav>
    </header>
  );
}
