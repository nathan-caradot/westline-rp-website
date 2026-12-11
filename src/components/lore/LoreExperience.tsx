import { ArrowRight, Eye, Landmark, Medal, ShieldCheck } from "lucide-react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { LoreProgress } from "@/components/lore/LoreProgress";
import { LoreSection } from "@/components/lore/LoreSection";
import { BrandMark } from "@/components/ui/BrandMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { DARWIN_FITCHER as lore } from "@/content/lore/darwin-fitcher";

export function LoreExperience() {
  return (
    <div className="lore-story">
      <LoreProgress />

      <LoreSection id="origines" index="01" eyebrow="Avant le pouvoir" title="Origines" className="lore-chapter--origins">
        <Reveal className="lore-origin__statement">
          <ScrollReveal className="lore-scroll-statement">{lore.origins.statement}</ScrollReveal>
        </Reveal>

        <div className="lore-origin__portrait" aria-label="Portrait de jeunesse">
          {lore.origins.portrait.map((word, index) => (
            <Reveal key={word} delay={index * 90}><span>{word}</span></Reveal>
          ))}
        </div>

        <div className="lore-origin__narrative">
          {lore.origins.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 70}><p>{paragraph}</p></Reveal>
          ))}
        </div>

        <Reveal className="lore-origin__silence">
          <span>Les autres regardent.</span>
          <strong>Personne n&apos;intervient.</strong>
        </Reveal>

        <Reveal className="lore-origin__conclusion"><p>{lore.origins.conclusion}</p></Reveal>
      </LoreSection>

      <LoreSection id="ascension" index="02" eyebrow="Comprendre avant d'agir" title={lore.understanding.title} className="lore-chapter--ascension">
        <div className="lore-interests" aria-label="Domaines d'intérêt">
          {lore.understanding.interests.map((interest, index) => (
            <Reveal key={interest} delay={index * 80}>
              <div><span>0{index + 1}</span><strong>{interest}</strong></div>
            </Reveal>
          ))}
        </div>

        <div className="lore-study__layout">
          <div>
            {lore.understanding.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 80}><p>{paragraph}</p></Reveal>
            ))}
          </div>
          <Reveal className="lore-study__subjects">
            {lore.understanding.studies.map((study) => <span key={study}>{study}</span>)}
          </Reveal>
        </div>

        <Reveal className="lore-power-words" aria-label="Méthode de Darwin Fitcher">
          <span>Comprendre.</span><span>Anticiper.</span><strong>Contrôler.</strong>
        </Reveal>

        <div className="lore-ascension__copy">
          {lore.ascension.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph} delay={index * 80}><p>{paragraph}</p></Reveal>
          ))}
        </div>
      </LoreSection>

      <LoreSection id="election" index="03" eyebrow="Le choix de la ville" title="L'élection" className="lore-chapter--election">
        <Reveal className="lore-election__moment">
          <span aria-hidden="true">{lore.election.year}</span>
          <div>
            <p>Élection</p>
            <h3>{lore.election.title}</h3>
          </div>
        </Reveal>

        <div className="lore-promises" aria-label="Les trois promesses électorales">
          {lore.election.promises.map((promise, index) => (
            <Reveal key={promise} delay={index * 110}><p>{promise}</p></Reveal>
          ))}
        </div>
        <Reveal className="lore-election__result"><p>{lore.election.line}</p></Reveal>

        <Reveal className="lore-beginning">
          <p className="section-index">Au début, tout semble fonctionner</p>
          <div>
            {lore.election.beginning.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </Reveal>
      </LoreSection>

      <LoreSection id="ordre" index="04" eyebrow="Une administration efficace" title="L'ordre" className="lore-chapter--order">
        <div className="lore-policy__goals">
          {lore.policy.goals.map((goal, index) => (
            <Reveal key={goal} delay={index * 65}><div><span>0{index + 1}</span><p>{goal}</p></div></Reveal>
          ))}
        </div>

        <Reveal className="lore-first-shift">
          <p className="section-index">La première bascule</p>
          <h3>Plus vite.<br />Plus de pouvoir.</h3>
          <div>
            {lore.policy.shift.map((step, index) => (
              <p key={step}><span>{String(index + 1).padStart(2, "0")}</span>{step}</p>
            ))}
          </div>
        </Reveal>

        <Reveal className="lore-security">
          <div className="lore-security__title"><ShieldCheck aria-hidden="true" /><p>Sécurité</p></div>
          <div className="lore-security__actions">
            {lore.security.actions.map((action) => <span key={action}>{action}</span>)}
          </div>
          <blockquote>« {lore.security.quote} »</blockquote>
        </Reveal>
      </LoreSection>

      <LoreSection id="controle" index="05" eyebrow="Le système se referme" title="Le contrôle" className="lore-chapter--control">
        <Reveal className="lore-institutions">
          <div><Landmark aria-hidden="true" /><span>Institutions</span></div>
          <h3>{lore.institutions.title}</h3>
          {lore.institutions.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <strong>{lore.institutions.statement}</strong>
        </Reveal>

        <div className="lore-influence">
          <Reveal className="lore-economy">
            <p className="section-index">Économie</p>
            <h3>{lore.economy.title}</h3>
            {lore.economy.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </Reveal>

          <Reveal className="lore-media">
            <div className="lore-media__title"><Eye aria-hidden="true" /><span>Médias</span></div>
            <h3>{lore.media.title}</h3>
            <div className="lore-media__documents">
              {lore.media.items.map((item, index) => (
                <div key={item.label}><span>{String(index + 1).padStart(2, "0")} / {item.label}</span><p>{item.text}</p></div>
              ))}
            </div>
            <strong>{lore.media.conclusion}</strong>
          </Reveal>
        </div>

        <Reveal className="lore-exceptional">
          <p className="section-index">Pouvoirs exceptionnels</p>
          <h3>État de<br /><strong>stabilité</strong><br />exceptionnelle</h3>
          <p>{lore.exceptionalState.description}</p>
          <div className="lore-exceptional__cases">
            {lore.exceptionalState.cases.map((item, index) => (
              <div key={item.event} style={{ "--case-index": index } as CSSProperties}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item.event}</p><ArrowRight aria-hidden="true" /><strong>{item.justification}</strong>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="lore-darwin-day">
          <p className="section-index">Une plaisanterie devient une habitude</p>
          <h3>{lore.darwinDay.title}</h3>
          <p>{lore.darwinDay.introduction}</p>
          <div>
            {lore.darwinDay.progression.map((step, index) => (
              <span key={step}>{step}{index < lore.darwinDay.progression.length - 1 ? <ArrowRight aria-hidden="true" /> : null}</span>
            ))}
          </div>
          <strong>{lore.darwinDay.conclusion}</strong>
        </Reveal>

        <div className="lore-symbols">
          <Reveal className="lore-eagle">
            <p className="section-index">Le symbole</p>
            <h3>{lore.symbols.eagle.title}</h3>
            <div>{lore.symbols.eagle.meanings.map((meaning) => <span key={meaning}>{meaning}</span>)}</div>
            <p>{lore.symbols.eagle.text}</p>
          </Reveal>
          <Reveal className="lore-medal">
            <Medal aria-hidden="true" />
            <p className="section-index">La distinction</p>
            <h3>{lore.symbols.medal.title}</h3>
            <p>{lore.symbols.medal.text}</p>
          </Reveal>
        </div>

        <Reveal className="lore-city">
          <p className="section-index">La transformation de la ville</p>
          <h3>{lore.city.title}</h3>
          <p>{lore.city.text}</p>
          <div>{lore.city.elements.map((element, index) => <span key={element}><i>{String(index + 1).padStart(2, "0")}</i>{element}</span>)}</div>
        </Reveal>

        <Reveal className="lore-tipping">
          <ScrollReveal className="lore-scroll-statement lore-scroll-statement--dark">{lore.tippingPoint.title}</ScrollReveal>
          <div className="lore-tipping__copy">
            {lore.tippingPoint.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="lore-tipping__steps">
            {lore.tippingPoint.steps.map((step, index) => <span key={step} style={{ "--step-index": index } as CSSProperties}>{step}</span>)}
          </div>
          <blockquote>« {lore.tippingPoint.pivotQuote} »</blockquote>
        </Reveal>
      </LoreSection>

      <LoreSection id="ere-fitcher" index="06" eyebrow="Un mandat devient une époque" title="L'ère Fitcher" className="lore-chapter--era">
        <Reveal className="lore-era">
          <span>{lore.era.year}</span>
          <h3>{lore.era.title}</h3>
          <p>{lore.era.question}</p>
        </Reveal>

        <Reveal className="lore-profile">
          <div className="lore-profile__heading">
            <div>
              <p className="section-index">Dossier personnel</p>
              <h3>Darwin Fitcher</h3>
            </div>
            <Image
              src="/images/dictateur-bras.png"
              alt="Darwin Fitcher en tenue officielle"
              width={447}
              height={558}
              sizes="(max-width: 720px) 180px, 260px"
            />
          </div>
          <div className="lore-profile__traits">
            {lore.profile.traits.map((trait, index) => (
              <div key={trait.title}><span>{String(index + 1).padStart(2, "0")}</span><h4>{trait.title}</h4><p>{trait.text}</p></div>
            ))}
          </div>
        </Reveal>

        <Reveal className="lore-human">
          <p className="section-index">L&apos;homme derrière le gouverneur</p>
          <h3>Ce qu&apos;il aime.</h3>
          <div>
            {lore.profile.preferences.map((item, index) => (
              <article key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><h4>{item.label}</h4><p>{item.detail}</p></article>
            ))}
          </div>
        </Reveal>

        <Reveal className="lore-conclusion">
          <BrandMark size={76} />
          <div className="lore-conclusion__loop">
            {lore.conclusion.loop.map((step, index) => (
              <span key={step}>{step}{index < lore.conclusion.loop.length - 1 ? <ArrowRight aria-hidden="true" /> : null}</span>
            ))}
          </div>
          <div className="lore-conclusion__copy">
            {lore.conclusion.lines.map((line, index) => index === 2 ? <strong key={line}>{line}</strong> : <p key={line}>{line}</p>)}
          </div>
          <ButtonLink href="/" variant="secondary">Retour à l&apos;accueil <ArrowRight aria-hidden="true" size={16} /></ButtonLink>
        </Reveal>
      </LoreSection>

      <section className="lore-end" aria-label="Fin du dossier">
        <Container><BrandMark size={62} /><span>WESTLINE</span></Container>
      </section>
    </div>
  );
}
