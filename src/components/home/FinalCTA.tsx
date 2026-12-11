import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/config/links";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

export function FinalCTA() {
  return (
    <section className="final-cta">
      <SectionAtmosphere variant="final" />
      <Container>
        <Reveal className="final-cta__inner">
          <BrandMark size={82} />
          <p className="section-index">L&apos;aventure commence bientôt.</p>
          <h2><span>WEST</span><strong>LINE</strong></h2>
          <strong>Ouverture septembre 2026</strong>
          <div className="final-cta__actions">
            <ButtonLink href={LINKS.discord} external>
              Rejoindre le Discord
              <ArrowUpRight aria-hidden="true" size={17} />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
