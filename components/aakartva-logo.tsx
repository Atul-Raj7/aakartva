import { cn } from "@/lib/utils";

interface AakartvaLogoProps {
  className?: string;
}

/**
 * Geometric AAKARTVA wordmark using 180-degree rotated V glyphs for symmetric A characters.
 */
export function AakartvaLogo({ className }: AakartvaLogoProps) {
  return (
    <h1
      aria-label="AAKARTVA"
      className={cn(
        "font-syne text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-none font-extrabold text-white flex items-center justify-center select-none tracking-[0.06em] sm:tracking-[0.12em]",
        className
      )}
    >
      <span className="inline-block rotate-180">V</span>
      <span className="inline-block rotate-180">V</span>
      <span className="inline-block">K</span>
      {/* Pulled closer to K to remove the optical gap */}
      <span className="inline-block rotate-180 -ml-[0.12em]">V</span>
      <span className="inline-block">R</span>
      <span className="inline-block">T</span>
      <span className="inline-block">V</span>
      {/* Pulled closer to V to close the double-diverging diagonal void */}
      <span className="inline-block rotate-180 -ml-[0.18em]">V</span>
    </h1>
  );
}
