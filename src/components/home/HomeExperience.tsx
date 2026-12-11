import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Shield,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { LINKS } from "@/config/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const projectRoutes = [
  {
    title: "Groupe illégal",
    description: "Créez votre organisation et imposez son influence.",
    icon: Shield,
    tone: "illegal",
  },
  {
    title: "Entreprise légale",
    description: "Bâtissez, recrutez et développez votre activité.",
    icon: Building2,
    tone: "legal",
  },
] as const;

const cityPlaces = [
  { index: "01", title: "Gouvernement", label: "Institution", src: "/images/gouv.webp", alt: "Le gouvernement de Los Santos" },
  { index: "02", title: "Frontière", label: "Territoire", src: "/images/frontiere.webp", alt: "La frontière de Los Santos" },
  { index: "03", title: "SASP", label: "Sécurité", src: "/images/sasp.webp", alt: "Le quartier général de la SASP" },
  { index: "04", title: "SAMS", label: "Santé", src: "/images/sams.webp", alt: "Le centre médical du SAMS" },
  { index: "05", title: "Job Center", label: "Emploi", src: "/images/job-center.webp", alt: "Le Job Center de Los Santos" },
  { index: "06", title: "Concessionnaire", label: "Mobilité", src: "/images/concess.webp", alt: "Le concessionnaire de Los Santos" },
] as const;

export function HomeExperience() {
  return (
    <>
      <section className="home26-hero" aria-labelledby="home26-title">
        <div className="home26-hero__media" aria-hidden="true" />
        <div className="home26-hero__layout">
          <div className="home26-hero__main">
            <div className="home26-hero__status">Ouverture <span /> Septembre 2026</div>
            <div className="home26-hero__copy">
              <p>Une autre vision du roleplay</p>
              <h1 id="home26-title" aria-label="WESTLINE"><span>WEST</span><strong>LINE</strong></h1>
              <p>Serveur FiveM Roleplay français.</p>
              <div className="home26-hero__actions">
                <ButtonLink href={LINKS.discord} external>
                  Rejoindre le Discord <ArrowUpRight aria-hidden="true" size={17} />
                </ButtonLink>
                <ButtonLink href="#projets" variant="secondary">
                  Découvrir la ville <ArrowDown aria-hidden="true" size={16} />
                </ButtonLink>
              </div>
            </div>
          </div>

          <Link href="/lore/" className="home26-darwin" style={{ position: "relative" }} aria-label="Découvrir le lore officiel de Darwin Fitcher">
            <Image
              src="/images/profile-dictateur.webp"
              alt="Darwin Fitcher, gouverneur de Los Santos"
              fill
              priority
              sizes="(max-width: 820px) 100vw, 320px"
            />
            <div className="home26-darwin__shade" />
            <div className="home26-darwin__meta">
              <span>Lore officiel</span>
              <h2>Darwin Fitcher</h2>
              <p>Gouverneur de Los Santos</p>
              <strong>Lire son histoire <ArrowUpRight aria-hidden="true" size={15} /></strong>
            </div>
          </Link>
        </div>

        <div className="home26-projects" id="projets">
          <Container className="home26-projects__inner">
            {projectRoutes.map(({ title, description, icon: Icon, tone }) => (
              <a key={tone} href={LINKS.discord} target="_blank" rel="noopener noreferrer" className={`home26-project home26-project--${tone}`}>
                <Icon aria-hidden="true" />
                <div><span>Création disponible</span><h2>{title}</h2><p>{description}</p></div>
                <ArrowUpRight aria-hidden="true" className="home26-project__arrow" />
              </a>
            ))}
          </Container>
        </div>
      </section>

      <section className="home26-story" aria-labelledby="home26-story-title">
        <Container className="home26-story__inner">
          <Reveal className="home26-story__copy">
            <p className="home26-eyebrow">Los Santos · 2026</p>
            <h2 id="home26-story-title">La ville<br /><strong>change.</strong></h2>
            <p>Un nouvel ordre s’installe. Les institutions se transforment et chaque citoyen doit choisir la place qu’il veut occuper.</p>
            <ButtonLink href="/lore/" variant="text">Explorer le lore <ArrowRight aria-hidden="true" size={17} /></ButtonLink>
          </Reveal>
          <Reveal className="home26-story__visual" delay={90}>
            <Image src="/images/dictateur-regarde-los-santos.webp" alt="Darwin Fitcher observe Los Santos" fill sizes="(max-width: 820px) 100vw, 58vw" />
            <div className="home26-story__caption"><span>Ordre</span><span>Sécurité</span><span>Stabilité</span></div>
          </Reveal>
        </Container>
      </section>

      <section className="home26-city" aria-labelledby="home26-city-title">
        <Container>
          <Reveal className="home26-city__heading">
            <div><p className="home26-eyebrow">La ville en images</p><h2 id="home26-city-title">Explorez WESTLINE.</h2></div>
            <p>Six lieux essentiels. Six portes d’entrée vers votre prochain rôle.</p>
          </Reveal>
          <div className="home26-city__grid">
            {cityPlaces.map((place, index) => (
              <Reveal key={place.index} className={`home26-place home26-place--${index + 1}`} delay={index * 55}>
                <article>
                  <Image src={place.src} alt={place.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1080px) 50vw, 34vw" />
                  <div className="home26-place__shade" />
                  <div className="home26-place__meta"><span>{place.index}</span><div><p>{place.label}</p><h3>{place.title}</h3></div></div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="home26-final" aria-labelledby="home26-final-title">
        <div className="home26-final__media" aria-hidden="true" />
        <Container className="home26-final__inner">
          <Reveal>
            <BriefcaseBusiness aria-hidden="true" />
            <p>L’aventure commence maintenant.</p>
            <h2 id="home26-final-title">Écrivez votre<br /><strong>histoire.</strong></h2>
            <ButtonLink href={LINKS.discord} external>Rejoindre WESTLINE <ArrowUpRight aria-hidden="true" size={17} /></ButtonLink>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
