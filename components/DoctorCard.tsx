import Image from "next/image";
import DoctorAvatar from "./DoctorAvatar";
import type { Doctor } from "@/lib/doctors";

export default function DoctorCard({ d }: { d: Doctor }) {
  return (
    <article className="doc">
      {d.photo ? (
        <Image src={d.photo} alt={`Photo of ${d.name}`} width={600} height={600} sizes="(min-width: 900px) 320px, 90vw" />
      ) : (
        <DoctorAvatar />
      )}
      <div className="doc-body">
        {/* {d.placeholder ? <span className="badge-sample">Sample, replace in lib/doctors.ts</span> : null} */}
        <h3>{d.name}</h3>
        <p className="doc-role">{d.role}</p>
        <p><b>{d.qualification}</b>{d.experience ? `, ${d.experience} years of experience` : ""}</p>
        <p>{d.about}</p>
      </div>
    </article>
  );
}
