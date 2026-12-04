export interface ServicePackage {
  id: string;
  code: string;
  title: string;
  tagline: string;
  items: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "automations",
    code: "01",
    title: "Automations",
    tagline: "Eliminate manual bottlenecks with end-to-end operational workflows.",
    items: [
      "Lead Capture & CRM Automation",
      "WhatsApp & Email Follow-up Automation",
      "Appointment & Booking Automation",
      "Customer Feedback & Review Automation",
      "Automated Reporting & Dashboards",
    ],
  },
  {
    id: "marketing",
    code: "02",
    title: "Marketing",
    tagline: "Position your brand for organic reach, authority, and search visibility.",
    items: [
      "Social Media Strategy & Management",
      "Content Creation & Video Editing",
      "Personal Branding",
      "Brand Identity & Design",
      "SEO, Copywriting & Naturalistic Script Writing",
      "Influencer Campaign Planning",
      "Email Marketing",
      "SEO–AEO–GEO Trio Strategy",
    ],
  },
  {
    id: "web-development",
    code: "03",
    title: "Web Development",
    tagline: "High-converting digital infrastructure engineered from domain to payment.",
    items: [
      "Business Websites, Landing Pages & Portfolios",
      "E-commerce Websites & Redesigns",
      "Website Maintenance & Integrations",
      "Basic SEO Setup, VPS Hosting & Domain Acquisition",
      "Intermediate Website Automation",
      "Authentication System Setup",
      "Payment Gateway Setup",
    ],
  },
];

export function ServicesSection() {
  return (
    <section id="packages" className="relative w-full py-12 sm:py-16">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-space-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-accent">
            Capabilities &amp; Packages
          </span>
          <h2 className="mt-2 font-anton text-4xl uppercase leading-none text-ink sm:text-5xl md:text-6xl">
            What We Build
          </h2>
        </div>
        <p className="max-w-md font-space-mono text-xs sm:text-sm leading-relaxed text-ink-muted">
          Modular systems across automation, growth marketing, and full-stack web
          development—built to scale your business.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {SERVICE_PACKAGES.map((pkg) => (
          <article
            key={pkg.id}
            className="group relative flex flex-col justify-between border border-blueprint bg-surface p-6 sm:p-8 transition-colors hover:border-brand-accent"
          >
            <div>
              <div className="mb-6 flex items-center justify-between">
                <span className="font-space-mono text-xs font-bold tracking-widest text-brand-accent">
                  [{pkg.code}]
                </span>
                <span className="h-2 w-2 bg-brand-accent opacity-75 transition-opacity group-hover:opacity-100" />
              </div>

              <h3 className="font-anton text-3xl uppercase tracking-wide text-ink">
                {pkg.title}
              </h3>
              <p className="mt-2 font-space-mono text-xs leading-relaxed text-ink-muted">
                {pkg.tagline}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-blueprint pt-6">
                {pkg.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 font-space-mono text-sm leading-relaxed text-ink/90"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-brand-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4">
              <a
                href="#book-a-call"
                className="inline-flex items-center gap-2 font-space-mono text-sm uppercase tracking-wider text-ink transition-colors group-hover:text-brand-accent"
              >
                <span>Explore {pkg.title}</span>
                <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
