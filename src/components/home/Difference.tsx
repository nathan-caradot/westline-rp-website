import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

const pillars = [
  { index: "01", name: "Immersion", text: "Chaque action nourrit un univers crédible." },
  { index: "02", name: "Communauté", text: "Un projet construit avec celles et ceux qui le font vivre." },
  { index: "03", name: "Cohérence", text: "Des choix qui ont du sens, dans un cadre RP lisible." },
  { index: "04", name: "Évolution", text: "Une ville appelée à changer avec ses histoires." },
] as const;

export function Difference() {
  return (
    <section className="difference section-band">
      <SectionAtmosphere variant="difference" />
      <div className="difference__monogram" aria-hidden="true">WL</div>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="02 — Notre ligne"
            title="Pas un serveur comme les autres."
            description="WESTLINE veut construire une expérience où les joueurs ne viennent pas seulement jouer sur un serveur, mais participent réellement à son univers."
          />
        </Reveal>

        <div className="pillar-list">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.name} className="pillar-row" delay={index * 70}>
              <span>{pillar.index}</span>
              <h3>{pillar.name}</h3>
              <p>{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
