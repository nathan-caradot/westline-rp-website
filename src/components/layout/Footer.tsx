import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { LINKS } from "@/config/links";
import { BrandMark } from "@/components/ui/BrandMark";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="footer">
      <Container>
        <div className="footer__top">
          <div className="footer__identity">
            <div className="footer__brand">
              <BrandMark size={54} />
              <span>WESTLINE</span>
            </div>
            <p>Projet communautaire de Roleplay sur GTA V via FiveM.</p>
          </div>

          <div className="footer__nav">
            <div>
              <p className="footer__label">Explorer</p>
              <Link href="/lore/">Lore</Link>
              <Link href="/vote/">Vote</Link>
              <Link href="/equipe/">Équipe</Link>
            </div>
            <div>
              <p className="footer__label">WESTLINE</p>
              {[
                ["Discord", LINKS.discord],
                ["Règlement", LINKS.reglement],
                ["Boutique", LINKS.boutique],
              ].map(([label, href]) => (
                <a key={label} href={href} target={href === "#" ? undefined : "_blank"} rel="noopener noreferrer">
                  {label}
                  <ArrowUpRight aria-hidden="true" size={13} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} WESTLINE — Projet communautaire indépendant.</p>
          <p>
            WESTLINE n&apos;est affilié ni à Rockstar Games, Rockstar North, Take-Two Interactive ou Cfx.re.
          </p>
        </div>
      </Container>
    </footer>
  );
}
