import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { visibleAwards } from "@/lib/content";

export const metadata: Metadata = {
  ...pageMeta("Awards and certifications", "Registrations, certifications and recognition for Vedant Multispeciality Clinic.", "/awards"),
  robots: visibleAwards.length ? { index: true, follow: true } : { index: false, follow: true },
};

export default function Awards() {
  return (
    <>
      <PageHero title="Awards and certifications" intro="Registrations and certificates that back our care." />
      <section className="section wrap">
        {visibleAwards.length === 0 ? (
          <p>Our registrations and certificates will be listed here.</p>
        ) : (
          <div className="grid">
            {visibleAwards.map((a) => (
              <figure className="award" key={a.title}>
                {a.image ? (
                  <a href={a.image} target="_blank" rel="noopener noreferrer" aria-label={`View ${a.title} certificate full size (opens in a new tab)`}>
                    <Image src={a.image} alt={a.imageAlt ?? `Certificate: ${a.title}`} width={800} height={560} sizes="(min-width: 900px) 360px, 90vw" unoptimized={a.image.endsWith(".svg")} />
                  </a>
                ) : null}
                <figcaption>
                  {/* {a.sample ? <span className="badge-sample">Sample, replace in lib/content.ts</span> : null} */}
                  <h2>{a.title}</h2>
                  <p className="doc-role">{a.issuer}{a.year ? `, ${a.year}` : ""}</p>
                  <p>{a.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
