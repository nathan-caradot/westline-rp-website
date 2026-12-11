import type { Metadata } from "next";
import { Code2, Crown, Headphones, ShieldCheck, UserCog } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageJsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { MemberCard } from "@/components/team/MemberCard";
import { TEAM_GROUPS, TEAM_MEMBERS, TEAM_SIZE, type TeamGroupId } from "@/content/team";
import { createPageMetadata } from "@/lib/seo";

const title = "Équipe et staff du serveur FiveM";
const description =
  "Découvrez l'équipe officielle de WESTLINE RP : fondateurs, développement, administration, modération et support du serveur FiveM français.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/equipe/",
  image: {
    url: "/images/gouv.webp",
    width: 1912,
    height: 937,
    alt: "Équipe officielle du serveur FiveM WESTLINE RP",
  },
});

const groupIcons: Record<TeamGroupId, LucideIcon> = {
  founders: Crown,
  development: Code2,
  administration: UserCog,
  moderation: ShieldCheck,
  support: Headphones,
};

export default function TeamPage() {
  return (
    <>
      <PageJsonLd
        type="AboutPage"
        name={`${title} | WESTLINE`}
        description={description}
        path="/equipe/"
        image="/images/gouv.webp"
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Équipe Staff", path: "/equipe/" },
        ]}
      />
      <section className="staff-hero" aria-labelledby="staff-title">
        <Container className="staff-hero__inner">
          <div className="staff-hero__meta">
            <span>Staff officiel</span><span>Organisation · 2026</span>
          </div>
          <div className="staff-hero__copy">
            <p>Celles et ceux qui portent le projet</p>
            <h1 id="staff-title"><span>Derrière</span><strong>WESTLINE.</strong></h1>
            <p>Une équipe structurée pour construire, administrer et accompagner la communauté.</p>
          </div>
          <div className="staff-hero__stats" aria-label="Composition du staff">
            <div><strong>{String(TEAM_SIZE).padStart(2, "0")}</strong><span>Profils</span></div>
            <div><strong>{String(TEAM_GROUPS.length).padStart(2, "0")}</strong><span>Pôles</span></div>
            <div><strong>01</strong><span>Vision commune</span></div>
          </div>
        </Container>
      </section>

      <section className="staff-roster" aria-labelledby="staff-roster-title">
        <Container>
          <Reveal className="staff-roster__heading">
            <p>Structure interne</p>
            <h2 id="staff-roster-title">L&apos;organisation du staff.</h2>
            <span>Fondateurs · Développement · Administration · Modération · Support</span>
          </Reveal>

          <div className="staff-roster__groups">
            {TEAM_GROUPS.map((group) => {
              const members = TEAM_MEMBERS.filter((member) => member.group === group.id);
              const Icon = groupIcons[group.id];
              return (
                <section key={group.id} className={`staff-department staff-department--${group.id}`} aria-labelledby={`staff-${group.id}`}>
                  <Reveal className="staff-department__heading">
                    <div>
                      <Icon aria-hidden="true" size={21} />
                      <h2 id={`staff-${group.id}`}>{group.label}</h2>
                      <span>{members.length}</span>
                    </div>
                    <p>{group.index} · Pôle officiel</p>
                  </Reveal>
                  <div className="staff-department__members">
                    {members.map((member, index) => (
                      <Reveal key={`${member.group}-${member.name}`} delay={index * 90}>
                        <MemberCard member={member} />
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
