import PageHero from "@/components/PageHero";
import Icon, { type IconName } from "@/components/Icon";
import { pageMeta } from "@/lib/seo";
import { DENTAL, SERVICES } from "@/lib/content";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { servicesSchema } from "@/lib/schema";

import {
  FlaskConical,
  ScanLine,
  Activity,
  Smile,
  Bone,
  Stethoscope,
  Pill,
  Accessibility,
} from "lucide-react";

export const metadata = pageMeta(
  "Dental, X-ray, ECG and pathology services in Padhan Sahi",
  "Dental treatment, X-ray, ECG and pathology testing with sample collection at Vedant Multispeciality Clinic, Padhan Sahi.",
  "/services",
);

const ICONS = {
  pathology: FlaskConical,
  "x-ray": ScanLine,
  ecg: Activity,
  dental: Smile,
  orthopedics: Bone,
  "general-medicine": Stethoscope,
  gastroenterology: Pill,
  physiotherapy: Accessibility,
} as const;

export default function Services() {
  return (
    <>
      <PageHero
        title="Our services"
        intro="Everything on the first floor, with the medicine store below."
      />
      <section className="section wrap">
        <div className="grid">
          {SERVICES.map((s) => {
            const ServiceIcon = ICONS[s.id];

            return (
              <div className="svc" key={s.id}>
                <div className="ico-badge">
                  <ServiceIcon size={30} strokeWidth={2} />
                </div>

                <h3>
                  <Link href={s.href}>{s.title}</Link>
                </h3>

                <small>{s.short}</small>
                <p>{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section alt" id="dental">
        <div className="wrap">
          <div className="ico-badge">
            <Icon name="tooth" />
          </div>
          <h2>Dental treatment</h2>
          <div className="grid">
            {DENTAL.map((d) => (
              <div className="svc" key={d.name}>
                <h3>{d.name}</h3>
                <p style={{ margin: 0 }}>{d.text}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "1.5rem" }}>
            <Link className="btn btn-blue" href="/consultation">
              Book a dental visit
            </Link>
          </p>
        </div>
      </section>
      <JsonLd data={servicesSchema()} />
    </>
  );
}
