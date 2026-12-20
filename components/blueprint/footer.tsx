import { CrowdCanvas } from "@/components/ui/skiper-ui/skiper39";
import { SITE_CONFIG } from "@/lib/site-config";

interface FooterProps {
  /**
   * Tailwind size classes for all social icons in the footer (e.g. "h-5 w-5").
   * Default: "h-4 w-4"
   */
  iconClassName?: string;
}

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: SITE_CONFIG.socials.instagram,
    renderIcon: (className: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: SITE_CONFIG.socials.facebook,
    renderIcon: (className: string) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H7.5v3h2.8v8h3.2z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: SITE_CONFIG.socials.x,
    renderIcon: (className: string) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Threads",
    href: SITE_CONFIG.socials.threads,
    renderIcon: (className: string) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M19 12a7 7 0 1 0-3.2 5.9" />
        <path d="M12 8.5a3.5 3.5 0 1 0 3.5 3.5v1a2.5 2.5 0 0 0 5 0v-1a8.5 8.5 0 1 0-3.8 7.1" />
      </svg>
    ),
  },
  {
    name: "Pinterest",
    href: SITE_CONFIG.socials.pinterest,
    renderIcon: (className: string) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5 1.18-5s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.05 6.6-6.05 3.47 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.38c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: SITE_CONFIG.socials.youtube,
    renderIcon: (className: string) => (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.51 3.5 12 3.5 12 3.5s-7.51 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.87.55 9.38.55 9.38.55s7.51 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
      </svg>
    ),
  },
];

export function Footer({ iconClassName = "h-4 w-4" }: FooterProps) {
  return (
    <footer className="relative z-20 w-full overflow-hidden border-blueprint bg-surface">
      {/* Restored CrowdCanvas in Footer */}
      <div className="relative h-[38vh] sm:h-[46vh] w-full overflow-hidden">
        <CrowdCanvas
          src="https://s3-us-west-2.amazonaws.com/s.cdpn.io/175711/open-peeps-sheet.png"
          rows={15}
          cols={7}
          crowdSize={5}
          scale={0.7}
          className="h-full w-full"
        />
      </div>

      {/* Footer Metadata Bar */}
      <div className="mx-auto flex min-h-16 flex-wrap items-center justify-between gap-4 border-t border-blueprint px-6 py-4 font-space-mono text-xs font-bold uppercase tracking-widest text-ink">
        <div className="flex items-center gap-4">
          <span>{SITE_CONFIG.established}</span>
          <div className="flex h-4 w-8 border border-blueprint">
            <div className="h-full w-1/2 bg-brand-accent" />
            <div className="h-full w-1/2 bg-ink" />
          </div>
        </div>

        {/* Social Icon Links */}
        <div className="flex items-center gap-4" aria-label="Social Links">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className="text-ink-muted transition-colors hover:text-brand-accent"
            >
              {social.renderIcon(iconClassName)}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SITE_CONFIG.contact.emailHref}
            className="transition-colors hover:text-brand-accent"
          >
            Contact Us
          </a>
          <span>{"// AAKARTVA"}</span>
        </div>
      </div>
    </footer>
  );
}
