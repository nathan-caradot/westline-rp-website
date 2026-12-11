import { ArrowUpRight, BadgeCheck, Building2, Shield } from "lucide-react";
import { LINKS } from "@/config/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

const opportunities = [
  {
    index: "01",
    type: "illégal",
    title: "Création de groupe illégal",
    text: "Construisez votre organisation, développez son identité et imposez sa place dans la ville.",
    icon: Shield,
  },
  {
    index: "02",
    type: "légal",
    title: "Création d'entreprise légale",
    text: "Donnez vie à votre concept, recrutez votre équipe et faites évoluer votre activité.",
    icon: Building2,
  },
] as const;

export function Opportunities() {
  return (
    <section id="possibilites" className="opportunities section-band">
      <SectionAtmosphere variant="philosophy" />
      <Container>
        <Reveal className="opportunities__heading">
          <p className="section-index">Vos projets RP</p>
          <h2>Deux voies.<strong>Une même ambition.</strong></h2>
          <p>WESTLINE ouvre la création de projets structurés dès maintenant.</p>
        </Reveal>

        <div className="opportunities__list">
          {opportunities.map(({ index, type, title, text, icon: Icon }, delay) => (
            <Reveal key={type} delay={delay * 90}>
              <article className={`opportunities__item opportunities__item--${type}`}>
                <span className="opportunities__index">{index}</span>
                <div className="opportunities__icon"><Icon aria-hidden="true" /></div>
                <div className="opportunities__content">
                  <span className="opportunities__status"><BadgeCheck aria-hidden="true" /> Disponible</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <ButtonLink href={LINKS.discord} external variant="secondary">
                  Présenter un projet
                  <ArrowUpRight aria-hidden="true" size={16} />
                </ButtonLink>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
