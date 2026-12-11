import { ArrowDown } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { LORE_OVERVIEW } from "@/content/lore/overview";

export function WorldLoreHero() {
  const { hero } = LORE_OVERVIEW;

  return (
    <section className="world-lore-hero" aria-labelledby="world-lore-title">
      <div className="world-lore-hero__visual">
        <Image
          src="/images/dictateur-regarde-los-santos.webp"
          alt="Darwin Fitcher observe Los Santos depuis le siège du pouvoir"
          fill
          priority
          sizes="100vw"
        />
      </div>
      <div className="world-lore-hero__grid" aria-hidden="true" />
      <Container className="world-lore-hero__inner">
        <div className="world-lore-hero__meta">
          <span>{hero.label}</span>
          <span>Situation · Septembre 2026</span>
        </div>

        <div className="world-lore-hero__heading">
          <h1 id="world-lore-title">
            <span>{hero.place}</span>
            <strong>{hero.year}</strong>
          </h1>
          <p className="world-lore-hero__statement">{hero.statement}</p>
        </div>

        <div className="world-lore-hero__footer">
          <p>{hero.summary}</p>
          <a href="#contexte" className="world-lore-hero__action">
            Comprendre le contexte <ArrowDown aria-hidden="true" size={17} />
          </a>
        </div>
      </Container>
    </section>
  );
}
