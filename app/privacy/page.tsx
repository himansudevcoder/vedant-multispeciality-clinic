import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "Privacy policy",
  "How Vedant Multispeciality Clinic and Vedant Medicine Store handle your personal information on this website.",
  "/privacy",
);

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy policy" intro="Last updated: 1 December 2026" />
      <section className="section wrap prose">
        <p>
          This policy explains what information {SITE.name} and {SITE.storeName}{" "}
          (“we”, “us”) collect through this website and how we use it. We handle
          personal data in line with applicable Indian law, including the
          Digital Personal Data Protection Act, 2023.
        </p>

        <h2>Who we are</h2>
        <p>
          {SITE.name} and {SITE.storeName}, {SITE.street}, {SITE.postalCode},{" "}
          {SITE.region}. Phone:{" "}
          <a href={`tel:${SITE.clinicPhone}`}>{SITE.clinicPhoneDisplay}</a>.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <b>Appointment request.</b> Your name, mobile number, chosen
            service, preferred date and time, and any note you write. The form
            prepares a WhatsApp message that you choose to send. If our booking
            inbox is switched on, the request is also sent to us there so staff
            can confirm it.
          </li>
          <li>
            <b>Calls and messages.</b> When you call or message us, we see your
            phone number and what you tell us.
          </li>
          <li>
            <b>Accessibility settings.</b> Text size, contrast and motion
            choices are kept in your browser on your own device. They are not
            sent to us.
          </li>
          <li>
            <b>Technical logs.</b> Our hosting provider may keep standard server
            logs, such as IP address, browser type and pages requested, for
            security and reliability.
          </li>
        </ul>
        <p>
          This website does not currently use advertising or tracking cookies.
          If we add analytics, we will update this policy first.
        </p>

        <h2>Health information</h2>
        <p>
          Please do not send detailed medical history, reports or photographs
          through the website form or WhatsApp unless we ask. Share them in
          person at the clinic. Patient records created at the clinic are kept
          confidential and handled under medical and legal requirements.
        </p>

        <h2>How we use your information</h2>
        <ul>
          <li>
            To reply to your enquiry and confirm or change an appointment.
          </li>
          <li>To provide the service you asked for.</li>
          <li>To keep this website secure and working.</li>
        </ul>

        <h2>Who we share it with</h2>
        <p>
          We do not sell your information. Messages sent through WhatsApp are
          handled by WhatsApp under its own privacy policy. Our hosting provider
          and, where enabled, our booking inbox service process technical logs
          and appointment requests for us. We may disclose information when the
          law requires it.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep enquiry messages for as long as needed to deal with your
          request and meet legal obligations, then delete them.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us what personal data we hold about you, ask us to correct
          or delete it, or withdraw your consent to our using it. Call or visit
          us and we will respond within a reasonable time.
        </p>

        <h2>Children</h2>
        <p>
          This website is meant for adults. Parents or guardians should make
          bookings for children under 18.
        </p>

        <h2>Security</h2>
        <p>
          We take reasonable steps to protect information. No online service is
          completely secure, so please share only what is needed.
        </p>

        <h2>Changes</h2>
        <p>
          We may update this policy. The date at the top shows when it last
          changed.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy: call{" "}
          <a href={`tel:${SITE.clinicPhone}`}>{SITE.clinicPhoneDisplay}</a>,
          email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or visit us at{" "}
          {SITE.street}, {SITE.postalCode}.
        </p>
      </section>
    </>
  );
}
