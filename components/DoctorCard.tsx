import Image from "next/image";
import DoctorAvatar from "./DoctorAvatar";
import type { Doctor } from "@/lib/doctors";

export default function DoctorCard({ d }: { d: Doctor }) {
  return (
    <article className="doc">
      {d.photo ? (
        <Image
          src={d.photo}
          alt={`Photo of ${d.name}`}
          width={600}
          height={750}
          sizes="(min-width: 900px) 320px, 90vw"
          className="doc-image"
        />
      ) : (
        <DoctorAvatar />
      )}

      <div className="doc-body">
        <h3>{d.name}</h3>

        <p className="doc-role">{d.role}</p>

        <p className="doctors-description">
          {d.qualification}
          {d.experience ? `, ${d.experience} years of experience` : ""}
        </p>

        {d.about && <p>{d.about}</p>}
      </div>
    </article>
  );
}
