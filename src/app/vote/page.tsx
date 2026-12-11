import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CalendarDays, Check, Crown, Radio, Trophy, Users } from "lucide-react";
import { LINKS } from "@/config/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageJsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { VoteRanking } from "@/components/vote/VoteRanking";
import { createPageMetadata } from "@/lib/seo";

const title = "Vote et classement TopServeur";
const description =
  "Votez pour le serveur FiveM WESTLINE RP sur TopServeur et consultez le classement mensuel complet des joueurs et des meilleurs votants.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/vote/",
  image: {
    url: "/images/westline-background.webp",
    width: 1692,
    height: 930,
    alt: "Vote et classement du serveur FiveM WESTLINE RP",
  },
});

const reportItems = ["Le podium du mois", "Le total des votes", "Les meilleurs votants"] as const;

export default function VotePage() {
  return (
    <>
      <PageJsonLd
        name={`${title} | WESTLINE`}
        description={description}
        path="/vote/"
        image="/images/westline-background.webp"
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Vote TopServeur", path: "/vote/" },
        ]}
      />
      <section className="vote-stage" aria-labelledby="vote-title">
        <div className="vote-stage__backdrop" aria-hidden="true" />
        <Container className="vote-stage__inner">
          <div className="vote-stage__copy">
            <p><Radio aria-hidden="true" size={14} /> Classement TopServeur · En direct</p>
            <h1 id="vote-title">Une voix.<br /><strong>Un impact.</strong></h1>
            <p>Votez pour WESTLINE et retrouvez chaque joueur dans le classement complet du mois.</p>
            <div className="vote-stage__actions">
              <ButtonLink href={LINKS.topServeurVote} external>
                Voter pour WESTLINE <ArrowUpRight aria-hidden="true" size={17} />
              </ButtonLink>
              <a href="#classement" className="vote-stage__jump">
                Voir le classement <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
          </div>

          <aside className="vote-stage__cycle" aria-label="Cycle des votes">
            <header><CalendarDays aria-hidden="true" /><span>Cycle mensuel</span><strong>01 — 30</strong></header>
            <div className="vote-stage__cycle-line"><i /><i /><i /><i /></div>
            <div className="vote-stage__cycle-meta"><span>Votes ouverts</span><span>Bilan Discord</span></div>
            <p>Le classement repart chaque mois. Le 30, les meilleurs votants sont mis à l’honneur sur Discord.</p>
          </aside>
        </Container>
      </section>

      <section className="vote-board" id="classement" aria-labelledby="vote-ranking-title">
        <Container>
          <Reveal className="vote-board__heading">
            <div>
              <p>Communauté WESTLINE</p>
              <h2 id="vote-ranking-title">Le classement complet.</h2>
            </div>
            <span><i aria-hidden="true" /> Données en direct</span>
          </Reveal>
          <Reveal className="vote-board__content" delay={80}>
            <VoteRanking />
          </Reveal>
        </Container>
      </section>

      <section className="vote-report" aria-labelledby="vote-report-title">
        <Container className="vote-report__inner">
          <Reveal className="vote-report__copy">
            <p><Trophy aria-hidden="true" size={15} /> Rapport mensuel</p>
            <h2 id="vote-report-title">Le 30, les meilleurs passent à l’honneur.</h2>
            <p>Un récapitulatif automatique est envoyé sur Discord avec les résultats du mois.</p>
          </Reveal>
          <Reveal className="vote-report__manifest" delay={100}>
            <header><Crown aria-hidden="true" /><span>Rapport WESTLINE</span><strong>Automatique</strong></header>
            <ul>
              {reportItems.map((item) => <li key={item}><Check aria-hidden="true" size={16} />{item}</li>)}
            </ul>
            <footer><Users aria-hidden="true" size={16} /> Communauté · Chaque 30 du mois</footer>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
