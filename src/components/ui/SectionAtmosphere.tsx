type AtmosphereVariant = "philosophy" | "difference" | "world" | "lore" | "ranking" | "team" | "final";

export function SectionAtmosphere({ variant }: { variant: AtmosphereVariant }) {
  return (
    <div className={`section-atmosphere section-atmosphere--${variant}`} aria-hidden="true">
      <span className="section-atmosphere__grid" />
      <span className="section-atmosphere__glow section-atmosphere__glow--a" />
      <span className="section-atmosphere__glow section-atmosphere__glow--b" />
      <span className="section-atmosphere__streak" />
    </div>
  );
}
