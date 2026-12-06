import DoctorCard from "./DoctorCard";
import JsonLd from "./JsonLd";
import { visibleDoctors } from "@/lib/doctors";
import { doctorsSchema } from "@/lib/schema";

export default function DoctorsSection({ title = "Meet our doctors" }: { title?: string }) {
  if (visibleDoctors.length === 0) return null;
  const schema = doctorsSchema();
  return (
    <section className="section alt">
      <div className="wrap">
        <h2>{title}</h2>
        <div className="grid">{visibleDoctors.map((d, i) => (<DoctorCard key={`${d.name}-${i}`} d={d} />))}</div>
      </div>
      {schema ? <JsonLd data={schema} /> : null}
    </section>
  );
}
