export function HeroBlueprint() {
  return (
    <section
      id="services"
      className="relative grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-2 lg:gap-8 lg:py-20"
    >
      {/* Left: Typography */}
      <div className="relative z-20">
        <div className="relative mb-8 inline-block">
          <h2 className="font-anton text-5xl uppercase leading-[0.92] tracking-normal text-ink sm:text-6xl md:text-8xl">
            An empty sky.
            <br />
            <span className="mt-2 block font-normal lowercase italic tracking-wide text-brand-accent">
              Infinite
              <br />
              possibilities.
            </span>
          </h2>
        </div>

        <div className="relative mt-6 max-w-md border-l-2 border-brand-accent pl-6 sm:mt-10">
          <p className="font-space-mono text-sm font-bold leading-relaxed text-ink-muted">
            Every star begins as an idea. We bring together the right minds,
            creativity and technology to turn those ideas into reality.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#book-a-call"
            className="bg-brand-accent px-6 py-3 font-space-mono text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
          >
            Book a Call
          </a>
          <a
            href="#packages"
            className="border border-blueprint px-6 py-3 font-space-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-brand-accent hover:text-brand-accent"
          >
            Explore Services
          </a>
        </div>
      </div>

      {/* Right: Abstract Cobalt & Geometry Graphic */}
      <div className="relative h-[380px] sm:h-[460px] w-full overflow-hidden border border-blueprint bg-surface">
        {/* Accent Streaks */}
        <div className="absolute left-[20%] top-0 h-[120%] w-[15%] -skew-x-12 origin-top bg-brand-accent opacity-85" />
        <div className="absolute bottom-0 right-[10%] h-[60%] w-[5%] bg-brand-accent opacity-75" />

        {/* Subtle Architectural Frames */}
        <div className="absolute right-[20%] top-[10%] h-[60%] w-[60%] border border-blueprint" />
        <div className="absolute right-[15%] top-[15%] h-[60%] w-[60%] border border-blueprint" />

        {/* Abstract Wireframe Globe */}
        <div className="absolute left-1/2 top-1/2 h-56 w-56 sm:h-64 sm:w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blueprint" />
        <div className="absolute left-1/2 top-1/2 h-20 w-56 sm:h-24 sm:w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blueprint" />
        <div className="absolute left-1/2 top-1/2 h-56 w-20 sm:h-64 sm:w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blueprint" />

        {/* Data Node */}
        <div className="absolute left-[60%] top-1/3 flex items-center gap-2">
          <div className="h-2 w-2 bg-brand-accent" />
          <span className="border border-blueprint bg-surface px-2 py-0.5 font-space-mono text-[10px] font-bold uppercase tracking-widest text-ink">
            SEC: 001
          </span>
        </div>
      </div>
    </section>
  );
}
