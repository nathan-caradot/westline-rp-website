import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

export function Philosophy() {
  return (
    <section id="philosophie" className="philosophy section-band">
      <SectionAtmosphere variant="philosophy" />
      <Container>
        <div className="philosophy__intro">
          <p className="section-index">01 — Notre philosophie</p>
          <ScrollReveal>UN FREE ACCESS. L&apos;EXIGENCE D&apos;UN WL.</ScrollReveal>
        </div>

        <Reveal className="philosophy__equation">
          <div className="equation-block">
            <span>Accessible</span>
            <strong>FREE ACCESS</strong>
            <p>Entrer sans whitelist obligatoire.</p>
          </div>
          <div className="equation-join" aria-hidden="true"><span>+</span><ArrowRight /></div>
          <div className="equation-block">
            <span>Exigeant</span>
            <strong>MENTALITÉ WL</strong>
            <p>Jouer avec cohérence et implication.</p>
          </div>
          <div className="equation-result">
            <span>Le point d&apos;équilibre</span>
            <strong>WESTLINE</strong>
          </div>
        </Reveal>

        <Reveal className="philosophy__note" delay={120}>
          <p>
            Ici, Free Access ne veut pas dire RP arcade ou serveur sans cadre. L&apos;accès est ouvert; l&apos;exigence de jeu reste entière.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
