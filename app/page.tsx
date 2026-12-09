import type { Metadata } from "next";
import Link from "next/link";
import Signboard from "@/components/Signboard";
import HeroImage from "@/components/HeroImage";
import Icon, { type IconName } from "@/components/Icon";
import FaqList from "@/components/FaqList";
import DoctorsSection from "@/components/DoctorsSection";
import Gallery from "@/components/Gallery";
import TestimonialsStrip from "@/components/TestimonialsStrip";
import { SITE } from "@/lib/site";
import { SERVICES, DENTAL } from "@/lib/content";

import {
  FlaskConical,
  ScanLine,
  Activity,
  Smile,
  Bone,
  Stethoscope,
  Pill,
  Accessibility,
  HeartPulse,
  Utensils,
} from "lucide-react";

import { SERVICE_ICONS } from "@/lib/service-icons";

export const metadata: Metadata = {
  title: {
    absolute:
      "Vedant Multispeciality Clinic | Dental, X-ray, ECG and Pathology in Padhan Sahi",
  },
  alternates: { canonical: "/" },
};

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

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <h1>Your health our priority.</h1>
            <h2>Trusted care for better Health.</h2>
            <p className="home-description">
              Dental care, X-ray, ECG and Patholab (Home sample collection),
              Orthopedics, General Medicine, Physiotherapy, Gastroenterology on
              the first floor. Medicine Store on the ground floor. Padhan Sahi,{" "}
              {SITE.postalCode}.
            </p>
            <div className="actions">
              <Link className="btn btn-blue" href="/consultation">
                Book an appointment
              </Link>
              <a className="btn btn-outline" href={`tel:${SITE.clinicPhone}`}>
                Call {SITE.clinicPhoneDisplay}
              </a>
            </div>
            <ul className="trust">
              <li>
                <Smile size={18} aria-hidden="true" />
                Dental
              </li>
              <li>
                <ScanLine size={18} aria-hidden="true" />
                X-ray
              </li>
              <li>
                <Bone size={18} aria-hidden="true" />
                Orthopedics
              </li>
              <li>
                <Accessibility size={18} aria-hidden="true" />
                Physiotherapy
              </li>
              <li>
                <Utensils size={18} aria-hidden="true" />
                Gastroenterology
              </li>
              <li>
                <HeartPulse size={18} aria-hidden="true" />
                ECG
              </li>
              <li>
                <FlaskConical size={18} aria-hidden="true" />
                Lab tests
              </li>
              <li>
                <Pill size={18} aria-hidden="true" />
                Pharmacy
              </li>
            </ul>
          </div>
          <div className="art">
            <HeroImage />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2>Our services</h2>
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
                <p className="service-text">{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* <DoctorsSection /> */}
      {/* <Gallery /> */}

      {/* <TestimonialsStrip /> */}

      <section className="band">
        <div className="wrap find">
          <div>
            <h2>Find us in Padhan Sahi</h2>
            <p>
              Look for the blue board. Vedant Multispeciality Clinic is located
              on the First Floor, and the Medicine Store is on the Ground Floor.
            </p>
            <div className="actions">
              <a className="btn btn-gold" href={SITE.mapsUrl} rel="noopener">
                <Icon name="pin" size={20} />
                &nbsp;Open in Maps
              </a>
              <Link className="btn btn-line" href="/contact">
                Contact details
              </Link>
            </div>
          </div>
          <Signboard />
        </div>
      </section>

      <section className="section wrap">
        <h2>Common questions</h2>
        <FaqList limit={4} />
        <p>
          <Link href="/faq">Read all questions</Link>
        </p>
      </section>

      <section className="section alt cta-end">
        <div className="wrap">
          <h2>Ready to book?</h2>
          <p>Send your request on WhatsApp and we will confirm a time.</p>
          <div className="actions">
            <Link className="btn btn-blue" href="/consultation">
              Book an appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
