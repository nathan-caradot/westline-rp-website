import Image from "next/image";
import { SpotlightSurface } from "@/components/ui/SpotlightSurface";
import type { TeamMember } from "@/content/team";

export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <SpotlightSurface className={`staff-person staff-person--${member.group}`}>
      <div className="staff-person__avatar">
        {member.avatar ? (
          <Image src={member.avatar} alt={`Photo de profil de ${member.name}`} fill sizes="96px" />
        ) : (
          <span aria-hidden="true">{member.name.slice(0, 1).toUpperCase()}</span>
        )}
      </div>
      <h3>{member.name}</h3>
      <p>{member.role}</p>
    </SpotlightSurface>
  );
}
