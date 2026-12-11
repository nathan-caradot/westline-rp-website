import { Building2, BriefcaseBusiness, Landmark, Route } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

const paths = [
  { name: "Vie civile", text: "Construisez votre carrière.", icon: BriefcaseBusiness },
  { name: "Entreprises", text: "Développez votre entreprise.", icon: Building2 },
  { name: "Services publics", text: "Servez l'État.", icon: Landmark },
  { name: "Illégal", text: "Écrivez votre propre ascension.", icon: Route },
] as const;

export function World() {
  return (
    <section className="world section-band">
      <SectionAtmosphere variant="world" />
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="03 — Le monde WESTLINE"
            title="Une ville. Plusieurs trajectoires."
            description="Aucune route n'est écrite à votre place. Choisissez votre terrain, puis donnez-lui du relief."
          />
        </Reveal>
        <div className="world__stage">
          <div className="world__line" aria-hidden="true" />
          {paths.map(({ name, text, icon: Icon }, index) => (
            <Reveal key={name} className={`world__path world__path--${index + 1}`} delay={index * 90}>
              <div className="world__icon"><Icon aria-hidden="true" /></div>
              <span>0{index + 1}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
