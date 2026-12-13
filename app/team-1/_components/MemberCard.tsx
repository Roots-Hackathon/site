import Image from "next/image";
import type { Member } from "./members";

export default function MemberCard({ member }: { member: Member }) {
  return (
    <article className="t1-member">
      <div className="t1-avatar">
        {member.photo ? (
          <Image src={member.photo} alt={member.name} width={300} height={300} sizes="148px" />
        ) : (
          <div className="t1-initial" aria-hidden>
            {member.name.charAt(0)}
          </div>
        )}
      </div>
      <h3>{member.name}</h3>
      {member.role && <p className="t1-role">{member.role}</p>}
      <div className="t1-bio">
        {member.bio.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </article>
  );
}
