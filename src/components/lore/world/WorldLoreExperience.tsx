import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Landmark,
  Newspaper,
  Radio,
  ShieldCheck,
  Siren,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import { WorldLoreProgress } from "@/components/lore/world/WorldLoreProgress";
import { WorldLoreTimeline } from "@/components/lore/world/WorldLoreTimeline";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { LINKS } from "@/config/links";
import { LORE_OVERVIEW } from "@/content/lore/overview";

const todayIcons: LucideIcon[] = [
  Landmark,
  ShieldCheck,
  Banknote,
  Newspaper,
  Users,
  Siren,
];

const symbolIcons: LucideIcon[] = [
  BadgeCheck,
  Radio,
  Landmark,
  Building2,
];

const powerPlaces = [
  {
    src: "/images/gouv.webp",
    label: "Centre du pouvoir",
    title: "Le gouvernement",
    alt: "Le siège du gouvernement de Los Santos",
  },
  {
    src: "/images/frontiere.webp",
    label: "Nouveau territoire",
    title: "La frontière",
    alt: "La frontière de Los Santos",
  },
] as const;

const cityInstitutions = [
  { src: "/images/sasp.webp", label: "Sécurité", title: "SASP", alt: "Les locaux de la SASP" },
  { src: "/images/sams.webp", label: "Santé", title: "SAMS", alt: "Le centre médical du SAMS" },
  { src: "/images/job-center.webp", label: "Emploi", title: "Job Center", alt: "Le Job Center de Los Santos" },
  { src: "/images/concess.webp", label: "Mobilité", title: "Concessionnaire", alt: "Le concessionnaire de Los Santos" },
] as const;

function SectionHeading({ id, index, label, title }: { id: string; index: string; label: string; title: string }) {
  return (
    <Reveal className="world-section-heading">
      <span>{index}</span>
      <div><p>{label}</p><h2 id={id}>{title}</h2></div>
    </Reveal>
  );
}

export function WorldLoreExperience() {
  const lore = LORE_OVERVIEW;

  return (
    <div className="world-lore">
      <WorldLoreProgress />

      <section id="contexte" className="world-section world-quick" aria-labelledby="quick-title">
        <Container>
          <SectionHeading id="quick-title" index="01" label="Le contexte essentiel" title="WESTLINE en 30 secondes." />
          <div className="world-quick__grid">
            {lore.quickRead.map((item, index) => (
              <Reveal key={item.index} delay={index * 80} className="world-quick__item">
                <span>{item.index}</span><p>{item.label}</p><strong>{item.text}</strong>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="world-section world-before" aria-labelledby="before-title">
        <Container>
          <SectionHeading id="before-title" index="02" label="Le point de départ" title="Avant WESTLINE." />
          <div className="world-before__layout">
            <div className="world-before__copy">
              {lore.before.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={index * 80}><p>{paragraph}</p></Reveal>
              ))}
            </div>
            <Reveal className="world-before__date">
              <span>{lore.before.year}</span><strong>{lore.before.event}</strong>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="world-section world-lore-images" aria-labelledby="lore-images-title">
        <Container>
          <Reveal className="world-lore-images__heading">
            <p>Le pouvoir redessine la ville</p>
            <h2 id="lore-images-title">Deux lieux.<br />Un nouvel ordre.</h2>
          </Reveal>
          <div className="world-lore-images__duo">
            {powerPlaces.map((place, index) => (
              <Reveal key={place.src} delay={index * 90}>
                <figure className="world-lore-image">
                  <Image src={place.src} alt={place.alt} fill sizes="(max-width: 720px) 100vw, 50vw" />
                  <figcaption><span>{place.label}</span><strong>{place.title}</strong></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="tournant" className="world-section world-turn" aria-labelledby="turn-title">
        <Container>
          <SectionHeading id="turn-title" index="03" label="Le tournant politique" title="2026 : la ville bascule." />
          <WorldLoreTimeline />
        </Container>
      </section>

      <section className="world-section world-promises" aria-labelledby="promises-title">
        <Container>
          <p className="world-promises__label">La promesse · et son autre lecture</p>
          <div id="promises-title"><ScrollReveal className="world-promises__title">Ordre. Sécurité. Stabilité.</ScrollReveal></div>
          <div className="world-promises__grid">
            {lore.promises.map((promise, index) => (
              <Reveal key={promise.title} delay={index * 110} className="world-promise">
                <span>0{index + 1}</span><h3>{promise.title}</h3><ArrowRight aria-hidden="true" />
                <p>{promise.consequence}</p>
              </Reveal>
            ))}
          </div>
          <p className="world-promises__note">Deux lectures d&apos;une même transformation. À Los Santos, chacun se forge sa propre opinion.</p>
        </Container>
      </section>

      <section id="aujourdhui" className="world-section world-today" aria-labelledby="today-title">
        <Container>
          <SectionHeading id="today-title" index="04" label="Septembre 2026" title="Los Santos aujourd'hui." />
          <div className="world-today__grid">
            {lore.today.map((item, index) => {
              const Icon = todayIcons[index];
              return (
                <Reveal key={item.label} delay={(index % 3) * 70} className="world-today__item">
                  <Icon aria-hidden="true" size={22} />
                  <span>0{index + 1}</span><h3>{item.label}</h3><p>{item.text}</p>
                </Reveal>
              );
            })}
          </div>
          <div className="world-today__gallery" aria-label="Les institutions de Los Santos">
            {cityInstitutions.map((place, index) => (
              <Reveal key={place.src} delay={(index % 2) * 80}>
                <figure className="world-today__place">
                  <Image src={place.src} alt={place.alt} fill sizes="(max-width: 720px) 100vw, 50vw" />
                  <figcaption><span>{place.label}</span><strong>{place.title}</strong></figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="fitcher" className="world-section world-fitcher" aria-labelledby="fitcher-title">
        <Container>
          <div className="world-fitcher__layout">
            <Reveal className="world-fitcher__identity">
              <span>2026 · Gouverneur</span>
              <h2 id="fitcher-title">L&apos;homme au centre du système.</h2>
              <strong>{lore.darwin.title}</strong>
            </Reveal>
            <Reveal className="world-fitcher__summary">
              <div className="world-fitcher__portrait">
                <Image
                  src="/images/profile-dictateur.webp"
                  alt="Portrait officiel de Darwin Fitcher"
                  fill
                  sizes="(max-width: 720px) 100vw, 42vw"
                />
              </div>
              {lore.darwin.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <ButtonLink href="/lore/darwin-fitcher/" variant="secondary">
                Lire le dossier complet <ArrowRight aria-hidden="true" size={16} />
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="world-section world-symbols" aria-labelledby="symbols-title">
        <Container>
          <SectionHeading id="symbols-title" index="05" label="Identité politique" title="Les symboles du nouveau pouvoir." />
          <div className="world-symbols__grid">
            {lore.symbols.map((item, index) => {
              const Icon = symbolIcons[index];
              return (
                <Reveal key={item.id} delay={index * 70} className="world-symbol">
                  <div><Icon aria-hidden="true" size={22} /><span>0{index + 1}</span></div>
                  <h3>{item.title}</h3><p>{item.text}</p>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="world-section world-opinions" aria-labelledby="opinions-title">
        <Container>
          <p className="world-opinions__label">Des avis qui se divisent</p>
          <h2 id="opinions-title">Une ville.<br />Deux lectures.</h2>
          <div className="world-opinions__grid">
            <Reveal className="world-opinion world-opinion--support">
              <span>Pour certains</span><p>{lore.opinions.support}</p>
            </Reveal>
            <div className="world-opinions__question"><span>Et vous ?</span></div>
            <Reveal className="world-opinion world-opinion--concern">
              <span>Pour d&apos;autres</span><p>{lore.opinions.concern}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section id="votre-histoire" className="world-section world-player" aria-labelledby="player-title">
        <Container>
          <Reveal className="world-player__content">
            <BrandMark size={68} />
            <span>{lore.player.date}</span>
            <h2 id="player-title">{lore.player.title}</h2>
            <p>{lore.player.text}</p>
            <strong>{lore.player.question}</strong>
            <ButtonLink href={LINKS.discord} external>
              Rejoindre le Discord <ArrowRight aria-hidden="true" size={16} />
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
