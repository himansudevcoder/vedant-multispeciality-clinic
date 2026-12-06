import PageHero from "@/components/PageHero";
import BookingForm from "@/components/BookingForm";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Book an appointment", "Request an appointment for a consultation, dental visit, test, X-ray or ECG at Vedant Multispeciality Clinic, Padhan Sahi.", "/consultation");

export default function Consultation() {
  return (
    <>
      <PageHero title="Book an appointment" intro="Choose a service, date and time. We confirm by WhatsApp or phone." />
      <section className="section wrap split">
        <BookingForm />
        <div>
          <h2>How it works</h2>
          <ol className="steps">
            <li>Pick a service, a date and a preferred time.</li>
            <li>Send your request. You get a reference number.</li>
            <li>Send it on WhatsApp for a quick reply, or add it to your calendar.</li>
            <li>We reply with your confirmed time.</li>
          </ol>
          <p className="note">Prefer to talk? Call <a href={`tel:${SITE.clinicPhone}`}>{SITE.clinicPhoneDisplay}</a>. For emergencies, call 112.</p>
        </div>
      </section>
    </>
  );
}
