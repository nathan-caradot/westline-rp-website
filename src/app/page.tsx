import type { Metadata } from "next";
import { HomeExperience } from "@/components/home/HomeExperience";
import { SITE } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: SITE.title,
  description: SITE.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return <HomeExperience />;
}
