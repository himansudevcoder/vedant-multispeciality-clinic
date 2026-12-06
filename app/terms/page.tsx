import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta("Terms and conditions", "Terms for using the Vedant Multispeciality Clinic and Vedant Medicine Store website.", "/terms");

export default function Terms() {
  return (
    <>
      <PageHero title="Terms and conditions" intro="Last updated: 1 December 2026" />
      <section className="section wrap prose">
        <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>

        <h2>Information only, not medical advice</h2>
        <p>Content on this website, including blog posts and test lists, is general information. It does not replace advice from a qualified doctor. Do not delay or ignore medical care because of something you read here.</p>
        <p><b>In an emergency, call 112 or go to the nearest hospital.</b> Do not use this website or WhatsApp for emergencies.</p>

        <h2>Appointments</h2>
        <p>A request sent through the consultation form is not a confirmed booking. Your appointment is confirmed only when we reply with a time. We may need to reschedule because of clinical needs.</p>

        <h2>Services, tests and prices</h2>
        <p>Services, test availability, fasting rules, prices and report times can change. Please call {SITE.clinicPhoneDisplay} to confirm before you visit. Test reports must be reviewed by a doctor.</p>

        <h2>Medicine store</h2>
        <p>Medicines are supplied as the law requires, including a valid prescription for prescription-only medicines. Product availability is not guaranteed. Call {SITE.storePhoneDisplay} to check.</p>

        <h2>Using this website</h2>
        <ul>
          <li>Use the site lawfully and do not try to disrupt or gain unauthorised access to it.</li>
          <li>Give accurate details when you contact us.</li>
        </ul>

        <h2>Our content</h2>
        <p>The text, design and images on this site belong to {SITE.name} or are used with permission. Do not copy or reuse them without our written consent.</p>

        <h2>Third-party services</h2>
        <p>Links and buttons may open WhatsApp, Google Maps or other services. We do not control them, and their own terms and privacy policies apply.</p>

        <h2>Limits of liability</h2>
        <p>We work to keep this site accurate and available, but we provide it “as is”. To the extent the law allows, we are not liable for losses from using the site or relying on its general information. Nothing here limits your rights under law, including consumer rights or any liability that cannot be excluded.</p>

        <h2>Accessibility</h2>
        <p>We want this site to work for everyone. If you have trouble using any part of it, call us and we will help another way.</p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India. Disputes are subject to the courts with jurisdiction in {SITE.region}.</p>

        <h2>Changes</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>

        <h2>Contact</h2>
        <p>{SITE.name}, {SITE.street}, {SITE.postalCode}, {SITE.region}. Phone: <a href={`tel:${SITE.clinicPhone}`}>{SITE.clinicPhoneDisplay}</a>.</p>
      </section>
    </>
  );
}
