import Link from "next/link";
import Slider from "./Slider";
import TestimonialCard from "./TestimonialCard";
import { visibleTestimonials } from "@/lib/content";

export default function TestimonialsStrip() {
  if (visibleTestimonials.length === 0) return null;
  return (
    <section className="section alt" aria-labelledby="say-h">
      <div className="wrap">
        <h2 id="say-h">What our patients say</h2>
        <Slider label="Patient testimonials" itemLabel="testimonial">
          {visibleTestimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </Slider>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/testimonials">Read more patient stories</Link>
        </p>
      </div>
    </section>
  );
}
