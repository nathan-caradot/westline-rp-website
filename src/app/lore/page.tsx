import type { Metadata } from "next";
import { WorldLoreExperience } from "@/components/lore/world/WorldLoreExperience";
import { WorldLoreHero } from "@/components/lore/world/WorldLoreHero";
import { PageJsonLd } from "@/components/ui/JsonLd";
import { createPageMetadata } from "@/lib/seo";

const title = "Lore officiel : Los Santos en 2026";
const description =
  "Découvrez le lore officiel de WESTLINE RP : Los Santos en 2026, l'élection de Darwin Fitcher et la transformation politique de la ville.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/lore/",
  image: {
    url: "/images/dictateur-regarde-los-santos.webp",
    width: 1672,
    height: 941,
    alt: "Darwin Fitcher observe Los Santos dans le lore de WESTLINE RP",
  },
});

export default function LorePage() {
  return (
    <>
      <PageJsonLd
        type="CollectionPage"
        name={`${title} | WESTLINE`}
        description={description}
        path="/lore/"
        image="/images/dictateur-regarde-los-santos.webp"
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Lore officiel", path: "/lore/" },
        ]}
      />
      <WorldLoreHero />
      <WorldLoreExperience />
    </>
  );
}
