import { ArrowDown, ArrowLeft } from "lucide-react";
import Image from "next/image";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { DARWIN_FITCHER } from "@/content/lore/darwin-fitcher";

export function LoreHero() {
  return (
    <section className="lore-hero" aria-labelledby="lore-hero-title">
      <div className="lore-hero__paper" aria-hidden="true" />
      <div className="lore-hero__figure" aria-hidden="true">
        <Image src="/images/dictateur-doigt.png" alt="" fill priority sizes="(max-width: 720px) 70vw, 36vw" />
      </div>
      <Container className="lore-hero__inner">
        <a href="/lore/" className="lore-hero__back">
          <ArrowLeft aria-hidden="true" size={15} /> Retour au Lore serveur
        </a>
        <div className="lore-hero__meta">
          <BrandMark size={54} priority />
          <span>Archives WESTLINE</span>
          <span>Dossier personnage - 2026</span>
        </div>

        <div className="lore-hero__content">
          <p>Gouverneur · 2026</p>
          <h1 id="lore-hero-title">
            <span>Darwin</span>
            <strong>Fitcher</strong>
          </h1>
          <h2>{DARWIN_FITCHER.figure.title}</h2>
        </div>

        <a href="#origines" className="lore-hero__scroll">
          Ouvrir le dossier
          <ArrowDown aria-hidden="true" size={16} />
        </a>
      </Container>
    </section>
  );
}
