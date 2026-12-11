import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        "/images/gouv.webp",
        "/images/profile-dictateur.webp",
        "/images/dictateur-regarde-los-santos.webp",
        "/images/frontiere.webp",
        "/images/sasp.webp",
        "/images/sams.webp",
        "/images/job-center.webp",
        "/images/concess.webp",
      ].map(absoluteUrl),
    },
    {
      url: absoluteUrl("/lore/"),
      changeFrequency: "monthly",
      priority: 0.85,
      images: [
        "/images/dictateur-regarde-los-santos.webp",
        "/images/gouv.webp",
        "/images/frontiere.webp",
        "/images/sasp.webp",
        "/images/sams.webp",
        "/images/job-center.webp",
        "/images/concess.webp",
        "/images/profile-dictateur.webp",
      ].map(absoluteUrl),
    },
    {
      url: absoluteUrl("/lore/darwin-fitcher/"),
      changeFrequency: "monthly",
      priority: 0.75,
      images: [
        "/images/profile-dictateur.webp",
        "/images/dictateur-doigt.png",
        "/images/dictateur-bras.png",
      ].map(absoluteUrl),
    },
    {
      url: absoluteUrl("/equipe/"),
      changeFrequency: "monthly",
      priority: 0.7,
      images: [
        "/discord-profile/fritix.png",
        "/discord-profile/bello.png",
        "/discord-profile/rico.png",
        "/discord-profile/raphael.png",
        "/discord-profile/kreo.png",
        "/discord-profile/LA4rena.png",
      ].map(absoluteUrl),
    },
    {
      url: absoluteUrl("/vote/"),
      changeFrequency: "daily",
      priority: 0.75,
      images: [absoluteUrl("/images/westline-background.webp")],
    },
  ];
}
