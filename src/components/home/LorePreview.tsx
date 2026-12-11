import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

export function LorePreview() {
  return (
    <section className="lore-preview section-band">
      <SectionAtmosphere variant="lore" />
      <Container>
        <Reveal className="lore-preview__panel">
          <div className="lore-preview__number" aria-hidden="true">2026</div>
          <div className="lore-preview__content">
            <p className="section-index">Lore officiel · Los Santos</p>
            <h2 aria-label="Los Santos change">
              <span>Los Santos</span>
              <strong>change.</strong>
            </h2>
            <p>Un nouveau gouverneur. Un nouvel ordre. Une ville au milieu de sa transformation.</p>
            <div className="lore-preview__promises" aria-label="Ses trois promesses">
              <span>Ordre.</span><span>Sécurité.</span><span>Stabilité.</span>
            </div>
            <ButtonLink href="/lore/" variant="text">
              Comprendre le contexte
              <ArrowRight aria-hidden="true" size={17} />
            </ButtonLink>
          </div>
          <div className="lore-preview__seal">
            <Image
              src="/images/profile-dictateur.webp"
              alt="Portrait officiel de Darwin Fitcher"
              fill
              sizes="(max-width: 900px) 100vw, 38vw"
            />
            <div className="lore-preview__portrait-meta">
              <strong>Darwin Fitcher</strong>
              <span>Gouverneur · 2026</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
