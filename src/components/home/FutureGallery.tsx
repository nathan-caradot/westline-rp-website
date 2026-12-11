import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionAtmosphere } from "@/components/ui/SectionAtmosphere";

const galleryItems = [
  { index: "01", title: "Le gouvernement", label: "Institution", src: "/images/gouv.webp", alt: "Le bâtiment du gouvernement de Los Santos" },
  { index: "02", title: "La frontière", label: "Territoire", src: "/images/frontiere.webp", alt: "Le poste frontière au nord de Los Santos" },
  { index: "03", title: "La SASP", label: "Sécurité", src: "/images/sasp.webp", alt: "Le quartier général de la SASP" },
  { index: "04", title: "Le SAMS", label: "Santé", src: "/images/sams.webp", alt: "Le centre médical du SAMS" },
  { index: "05", title: "Le Job Center", label: "Emploi", src: "/images/job-center.webp", alt: "Le Job Center de Los Santos" },
  { index: "06", title: "Le concessionnaire", label: "Mobilité", src: "/images/concess.webp", alt: "Le concessionnaire automobile de Los Santos" },
] as const;

export function FutureGallery() {
  return (
    <section className="future-gallery section-band" aria-labelledby="gallery-title">
      <SectionAtmosphere variant="world" />
      <Container>
        <Reveal className="future-gallery__heading">
          <div>
            <p className="section-index">La ville en images</p>
            <h2 id="gallery-title">Six regards sur WESTLINE.</h2>
          </div>
          <p>Découvrez les institutions, services et lieux qui façonnent la ville.</p>
        </Reveal>

        <div className="future-gallery__grid">
          {galleryItems.map(({ index, title, label, src, alt }, delay) => (
            <Reveal key={index} delay={delay * 55}>
              <article className="future-gallery__card">
                <div className="future-gallery__media">
                  <Image src={src} alt={alt} fill sizes="(max-width: 720px) 50vw, (max-width: 1100px) 50vw, 33vw" />
                  <span>{index}</span>
                </div>
                <div className="future-gallery__meta">
                  <h3>{title}</h3>
                  <span>{label}</span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
