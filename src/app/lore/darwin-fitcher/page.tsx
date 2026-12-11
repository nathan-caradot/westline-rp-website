import type { Metadata } from "next";
import { LoreExperience } from "@/components/lore/LoreExperience";
import { LoreHero } from "@/components/lore/LoreHero";
import { PageJsonLd } from "@/components/ui/JsonLd";
import { createPageMetadata } from "@/lib/seo";

const title = "Darwin Fitcher : lore du gouverneur";
const description =
  "Lisez le dossier de Darwin Fitcher dans le lore WESTLINE RP : ses origines, son ascension et sa vision politique comme gouverneur de Los Santos.";

export const metadata: Metadata = createPageMetadata({
  title,
  description,
  path: "/lore/darwin-fitcher/",
  image: {
    url: "/images/profile-dictateur.webp",
    width: 1448,
    height: 1086,
    alt: "Portrait officiel de Darwin Fitcher, gouverneur de Los Santos",
  },
});

export default function DarwinFitcherPage() {
  return (
    <>
      <PageJsonLd
        name={`${title} | WESTLINE`}
        description={description}
        path="/lore/darwin-fitcher/"
        image="/images/profile-dictateur.webp"
        breadcrumbs={[
          { name: "Accueil", path: "/" },
          { name: "Lore officiel", path: "/lore/" },
          { name: "Darwin Fitcher", path: "/lore/darwin-fitcher/" },
        ]}
      />
      <LoreHero />
      <LoreExperience />
    </>
  );
}
