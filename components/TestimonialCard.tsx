import type { Testimonial } from "@/lib/content";

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="quote">
      {/* {t.sample ? <span className="badge-sample">Sample, replace in lib/content.ts</span> : null} */}
      <blockquote><p>{t.text}</p></blockquote>
      <figcaption>
        <span className="avatar" aria-hidden="true">{t.name.charAt(0)}</span>
        <span><b>{t.name}</b>{t.service ? <><br /><small>{t.service}</small></> : null}</span>
      </figcaption>
    </figure>
  );
}
