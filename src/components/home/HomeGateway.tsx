import { ArrowRight, Trophy, UsersRound } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

const destinations = [
  {
    index: "01",
    title: "Le vote",
    text: "Le classement TopServeur en direct.",
    href: "/vote/",
    icon: Trophy,
  },
  {
    index: "02",
    title: "L'équipe",
    text: "L'organisation du staff WESTLINE.",
    href: "/equipe/",
    icon: UsersRound,
  },
] as const;

export function HomeGateway() {
  return (
    <section className="home-gateway section-band">
      <SectionAtmosphere variant="difference" />
      <Container>
        <Reveal className="home-gateway__heading">
          <p className="section-index">Explorer WESTLINE</p>
          <h2>Choisissez la suite.</h2>
        </Reveal>

        <div className="home-gateway__list">
          {destinations.map(({ index, title, text, href, icon: Icon }, delay) => (
            <Reveal key={href} delay={delay * 60}>
              <Link href={href} className="home-gateway__link">
                <span className="home-gateway__index">{index}</span>
                <Icon aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <ArrowRight className="home-gateway__arrow" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
