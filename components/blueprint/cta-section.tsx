import { SITE_CONFIG } from "@/lib/site-config";

export function CtaSection() {
  return (
    <section
      id="book-a-call"
      className="relative my-12 sm:my-16 w-full border border-blueprint bg-surface p-8 sm:p-12 lg:p-16"
    >
      <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <span className="font-space-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-accent">
            Ready to Launch
          </span>
          <h2 className="mt-3 font-anton text-4xl uppercase leading-18 text-ink sm:text-5xl md:text-6xl">
            Let&apos;s Turn Your Idea Into{" "} <br/>
            <span className="font-mono text-brand-accent">
              a living system.
            </span>
          </h2>
          <p className="mt-4 font-space-mono text-xs sm:text-sm leading-relaxed text-ink-muted">
            Book a discovery call to map out your automation workflows, marketing
            engine, or custom web build.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="inline-flex items-center justify-center bg-brand-accent px-8 py-4 font-space-mono text-sm uppercase tracking-widest text-white transition-opacity hover:opacity-90"
          >
            Call Us
          </a>
          <a
            href="#packages"
            className="inline-flex items-center justify-center border border-blueprint px-6 py-4 font-space-mono text-sm uppercase tracking-widest text-ink transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            View Packages
          </a>
        </div>
      </div>
    </section>
  );
}
