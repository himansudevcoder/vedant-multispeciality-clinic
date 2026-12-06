import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { TEST_GROUPS } from "@/lib/content";
import { SITE } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { testsSchema } from "@/lib/schema";

export const metadata = pageMeta("Pathology tests and sample collection in Padhan Sahi", "Common blood, urine and infection tests with sample collection at Vedant Multispeciality Clinic, Padhan Sahi.", "/tests");

export default function Tests() {
  return (
    <>
      <PageHero title="Pathology tests" intro="Sample collection and testing at the clinic." />
      <section className="section wrap">
        <div className="grid">
          {TEST_GROUPS.map((g) => (
            <div className="card" key={g.title}>
              <h2 style={{ fontSize: "1.4rem" }}>{g.title}</h2>
              <ul>{g.items.map((i) => (<li key={i}>{i}</li>))}</ul>
            </div>
          ))}
        </div>
        <p className="note" style={{ marginTop: "2rem" }}>This is a general list. Call {SITE.clinicPhoneDisplay} to confirm which tests are available, fasting rules and when reports are ready.</p>
      </section>
      <JsonLd data={testsSchema()} />
    </>
  );
}
