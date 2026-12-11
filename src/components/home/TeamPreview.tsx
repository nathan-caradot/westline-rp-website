import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

export function TeamPreview() {
  return (
    <section className="team-preview section-band">
      <SectionAtmosphere variant="team" />
      <Container>
        <Reveal className="team-preview__layout">
          <div className="team-preview__symbol" aria-hidden="true">
            <span><BrandMark size={190} /></span>
          </div>
          <div className="team-preview__content">
            <p className="section-index">06 — L&apos;équipe</p>
            <h2>Derrière WESTLINE.</h2>
            <p>Une équipe présente pour construire, encadrer et faire évoluer le projet.</p>
            <ButtonLink href="/equipe/" variant="text">
              Voir toute l&apos;équipe
              <ArrowRight aria-hidden="true" size={17} />
            </ButtonLink>
          </div>
          <div className="team-preview__status">
            <span aria-hidden="true" />
            6 profils · Composition officielle
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
