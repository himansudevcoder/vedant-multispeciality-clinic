import PageHero from "@/components/PageHero";
import DoctorsSection from "@/components/DoctorsSection";
import Icon, { type IconName } from "@/components/Icon";
import HeroArt from "@/components/HeroImage";
import AtAGlance from "@/components/AtAGlance";
import JsonLd from "@/components/JsonLd";
import { pageNode } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "About Vedant Multispeciality Clinic",
  "Meet the doctors and team at Vedant Multispeciality Clinic, a neighbourhood clinic, lab and pharmacy in Padhan Sahi, Odisha.",
  "/about",
);

const WHY: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "building",
    title: "One building",
    text: "Consultation, tests, scans and medicines without travelling between places.",
  },
  {
    icon: "flask",
    title: "Tests and scans on site",
    text: "Sample collection, X-ray and ECG are in the clinic.",
  },
  {
    icon: "tooth",
    title: "Full dental care",
    text: "From scaling and fillings to RCT, crowns, braces and dentures.",
  },
  {
    icon: "chat",
    title: "Easy booking",
    text: "Book by WhatsApp or phone and get a confirmed time.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        title="About Vedant Multispeciality Clinic"
        intro="A neighbourhood clinic, lab and pharmacy in one place."
      />
      <section className="section wrap find">
        <div className="prose">
          <p>
            Vedant Multispecialty Clinic is a trusted healthcare center offering
            comprehensive medical services including digital X-ray,
            physiotherapy, wound dressing, dental care, and orthopaedics OPD. We
            are committed to providing quality treatment with experienced
            professionals in a safe and patient-friendly environment.
          </p>
        </div>
        <div className="art">
          <HeroArt />
        </div>
      </section>

      <DoctorsSection />

      <section className="section wrap">
        <h2>At a glance</h2>
        <AtAGlance />
      </section>

      <section className="section wrap">
        <h2>Why patients choose Vedant</h2>
        <div className="why">
          {WHY.map((w) => (
            <div key={w.title}>
              <div className="ico-badge">
                <Icon name={w.icon} />
              </div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </div>
          ))}
        </div>
      </section>
      <JsonLd
        data={pageNode(
          "AboutPage",
          "/about",
          "About Vedant Multispeciality Clinic",
        )}
      />
    </>
  );
}
