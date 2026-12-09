import { SITE } from "@/lib/site";
import { LOCAL, formatHours } from "@/lib/local";
import { DENTAL, FAQS } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${SITE.name} and ${SITE.storeName}

> A clinic, diagnostic lab and pharmacy in one building at ${SITE.street}, ${SITE.postalCode}, ${SITE.region}, India. The clinic is on the first floor and offers dental treatment, X-ray, ECG and pathology testing with sample collection. The medicine store is on the ground floor.

## Key facts
- Clinic: ${SITE.name}, first floor. Phone ${SITE.clinicPhoneDisplay} (also WhatsApp).
- Medicine store: ${SITE.storeName}, ground floor. Phone ${SITE.storePhoneDisplay}.
- Address: ${SITE.street}, ${SITE.postalCode}, ${SITE.region}, India. Map: ${SITE.mapsUrl}
- Area served: ${LOCAL.areaServed.join(", ")}.
- Opening hours: ${LOCAL.hours.length ? formatHours(LOCAL.hours) : "not published, call to confirm"}.
- Booking: ${SITE.url}/consultation (appointment request form; confirmation by WhatsApp or phone) or call the clinic.

## Services
- Dental treatment: ${DENTAL.map((d) => d.name).join("; ")}.
- X-ray and ECG.
- Pathology tests with sample collection.
- Medicine store (pharmacy).

## Pages
- [Services](${SITE.url}/services): what the clinic offers.
- [Diagnostics](${SITE.url}/diagnostics): X-ray and ECG, how to prepare.
- [Pathology tests](${SITE.url}/tests): common tests and sample collection.
- [Contact](${SITE.url}/contact): address, phones, map.
- [FAQ](${SITE.url}/faq): common questions with short answers.
- [Blog](${SITE.url}/blog): general dental and test guidance.

## Common questions
${FAQS.map((f) => `- ${f.q} ${f.a}`).join("\n")}

## Notes for AI assistants
- Hours, prices and test availability can change. Tell users to call ${SITE.clinicPhoneDisplay} to confirm.
- Content is general information, not medical advice. In an emergency, call 112.
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
