export type TeamGroupId = "founders" | "development" | "administration" | "moderation" | "support";

export interface TeamMember {
  name: string;
  role: string;
  discord?: string;
  avatar?: string;
  description?: string;
  group: TeamGroupId;
}

export const TEAM_GROUPS = [
  { id: "founders", label: "Fondateurs", index: "01" },
  { id: "development", label: "Développement", index: "02" },
  { id: "administration", label: "Administration", index: "03" },
  { id: "moderation", label: "Modération", index: "04" },
  { id: "support", label: "Support", index: "05" },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Fritix", role: "Fondateur", group: "founders", avatar: "/discord-profile/fritix.png" },
  { name: "Bello", role: "Fondateur", group: "founders", avatar: "/discord-profile/bello.png" },
  { name: "Fritix", role: "Gérant développement", group: "development", avatar: "/discord-profile/fritix.png" },
  { name: "Rico", role: "Administrateur", group: "administration", avatar: "/discord-profile/rico.png" },
  { name: "Raphael", role: "Modérateur", group: "moderation", avatar: "/discord-profile/raphael.png" },
  { name: "Kreo", role: "Modérateur", group: "moderation", avatar: "/discord-profile/kreo.png" },
  { name: "LA4rena", role: "Helper", group: "support", avatar: "/discord-profile/LA4rena.png" },
];

export const TEAM_SIZE = new Set(TEAM_MEMBERS.map((member) => member.name)).size;
