"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LINKS } from "@/config/links";
import { BrandMark } from "@/components/ui/BrandMark";

const internalLinks = [
  { label: "Accueil", href: "/" },
  { label: "Lore RP", href: "/lore/" },
  { label: "Vote", href: "/vote/" },
  { label: "Équipe Staff", href: "/equipe/" },
];

const externalLinks = [
  { label: "Boutique", href: LINKS.boutique },
  { label: "Règlement", href: LINKS.reglement },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className={`navbar ${pathname === "/" ? "navbar--home" : ""} ${scrolled || open ? "navbar--solid" : ""}`}>
      <div className="navbar__inner">
        <Link href="/" className="navbar__brand" aria-label="WESTLINE, accueil">
          <BrandMark size={42} priority />
          <span>WESTLINE</span>
        </Link>

        <nav className="navbar__desktop" aria-label="Navigation principale">
          {internalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "is-active" : ""}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          {externalLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
              <ArrowUpRight aria-hidden="true" size={12} />
            </a>
          ))}
        </nav>

        <a
          href={LINKS.discord}
          className="navbar__cta"
          target="_blank"
          rel="noopener noreferrer"
        >
          Discord
          <ArrowUpRight aria-hidden="true" size={15} />
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <nav id="mobile-navigation" className={`mobile-nav ${open ? "mobile-nav--open" : ""}`} aria-label="Navigation mobile">
        <div className="mobile-nav__links">
          {internalLinks.map((link, index) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span>0{index + 1}</span>
              {link.label}
            </Link>
          ))}
          {externalLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
              <ArrowUpRight aria-hidden="true" size={16} />
              {link.label}
            </a>
          ))}
        </div>
        <a href={LINKS.discord} className="mobile-nav__discord" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
          Rejoindre le Discord
          <ArrowUpRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
