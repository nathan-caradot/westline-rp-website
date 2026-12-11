import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LINKS } from "@/config/links";
import { Badge } from "@/components/ui/Badge";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="hero__light hero__light--violet" aria-hidden="true" />
      <div className="hero__light hero__light--magenta" aria-hidden="true" />
      <Container className="hero__inner">
        <div className="hero__content">
          <div className="hero__badge"><Badge>Ouverture · Septembre 2026</Badge></div>
          <div className="hero__signature">
            <div className="hero__mark"><BrandMark size={112} priority /></div>
            <div>
              <p className="hero__kicker">Une autre vision du roleplay</p>
              <h1 id="hero-title" className="hero__title" aria-label="WESTLINE">
                <span className="hero__title-west">WEST</span>
                <span className="hero__title-line">LINE</span>
              </h1>
            </div>
          </div>
          <p className="hero__lead">
            Serveur FiveM Roleplay français. Accessible en Free Access, pensé avec l&apos;implication d&apos;un WL.
          </p>
          <div className="hero__actions">
            <ButtonLink href={LINKS.discord} external className="hero__action hero__action--primary">
              Rejoindre le Discord
              <ArrowUpRight aria-hidden="true" size={17} />
            </ButtonLink>
            <ButtonLink href="#possibilites" variant="secondary" className="hero__action hero__action--secondary">
              Découvrir WESTLINE
              <ArrowDown aria-hidden="true" size={16} />
            </ButtonLink>
          </div>
        </div>

        <div className="hero__facts" aria-label="Informations essentielles">
          <div><span>01</span><p>FiveM RP français</p></div>
          <div><span>02</span><p>Free Access</p></div>
          <div><span>03</span><p>Septembre 2026</p></div>
        </div>
      </Container>
    </section>
  );
}
