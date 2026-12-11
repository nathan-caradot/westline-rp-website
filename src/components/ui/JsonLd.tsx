import { SITE } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: SITE.name,
        alternateName: SITE.alternateName,
        description: SITE.description,
        url: SITE.url,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/images/logo-sans-fond.png"),
          width: 500,
          height: 500,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE.url}/#website`,
        name: SITE.name,
        alternateName: SITE.alternateName,
        description: SITE.description,
        url: SITE.url,
        inLanguage: SITE.language,
        publisher: { "@id": `${SITE.url}/#organization` },
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

interface PageJsonLdProps {
  name: string;
  description: string;
  path: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage";
}

export function PageJsonLd({
  name,
  description,
  path,
  breadcrumbs,
  image,
  type = "WebPage",
}: PageJsonLdProps) {
  const url = absoluteUrl(path);
  const graph = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: SITE.language,
      isPartOf: { "@id": `${SITE.url}/#website` },
      about: { "@id": `${SITE.url}/#organization` },
      ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image) } } : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    },
  ];

  const data = { "@context": "https://schema.org", "@graph": graph };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
