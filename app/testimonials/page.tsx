import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Slider from "@/components/Slider";
import TestimonialCard from "@/components/TestimonialCard";
import { pageMeta } from "@/lib/seo";
import { visibleTestimonials } from "@/lib/content";

export const metadata: Metadata = {
  ...pageMeta("Patient testimonials", "What patients say about Vedant Multispeciality Clinic.", "/testimonials"),
  robots: visibleTestimonials.length ? { index: true, follow: true } : { index: false, follow: true },
};

export default function Testimonials() {
  return (
    <>
      <PageHero title="Patient testimonials" intro="Stories from patients about their visits." />
      <section className="section wrap">
        {visibleTestimonials.length === 0 ? (
          <>
            <p>Patient reviews will appear here soon.</p>
            <Link className="btn btn-blue" href="/consultation">Book a visit</Link>
          </>
        ) : (
          <Slider label="Patient testimonials" itemLabel="testimonial">
            {visibleTestimonials.map((t) => (<TestimonialCard key={t.name} t={t} />))}
          </Slider>
        )}
      </section>
    </>
  );
}
