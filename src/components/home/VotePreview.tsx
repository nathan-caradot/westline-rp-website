import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/config/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VoteRanking } from "@/components/vote/VoteRanking";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

export function VotePreview() {
  return (
    <section className="vote-preview section-band">
      <SectionAtmosphere variant="ranking" />
      <Container className="vote-preview__grid">
        <Reveal className="vote-preview__intro">
          <SectionHeading
            eyebrow="05 — TopServeur"
            title="Faites monter WESTLINE."
            description="Chaque vote donne plus de visibilité au projet et aide la communauté à grandir."
          />
          <div className="vote-preview__actions">
            <ButtonLink href={LINKS.topServeurVote} external>
              Voter pour WESTLINE
              <ArrowUpRight aria-hidden="true" size={17} />
            </ButtonLink>
            <ButtonLink href="/vote/" variant="text">Voir le classement complet</ButtonLink>
          </div>
        </Reveal>
        <Reveal className="vote-preview__ranking" delay={120}>
          <VoteRanking compact />
        </Reveal>
      </Container>
    </section>
  );
}
