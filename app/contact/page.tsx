import PageHero from "@/components/PageHero";
import AtAGlance from "@/components/AtAGlance";
import SocialLinks from "@/components/SocialLinks";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { pageNode } from "@/lib/schema";
import { SITE } from "@/lib/site";

export const metadata = pageMeta(
  "Contact and location in Padhan Sahi",
  "Call, email or visit Vedant Multispeciality Clinic and Vedant Medicine Store in Padhan Sahi, 752050, Odisha.",
  "/contact",
);

export default function Contact() {
  return (
    <>
      <PageHero
        title="Contact us"
        intro={`${SITE.street}, ${SITE.postalCode}, ${SITE.region}`}
      />
      <section className="section wrap split">
        <div className="where b">
          <h2>Clinic, first floor</h2>
          <p>
            <a className="phone-link" href={`tel:${SITE.clinicPhone}`}>
              {SITE.clinicPhoneDisplay}
            </a>
          </p>
          <a
            className="btn btn-blue"
            href={`https://wa.me/${SITE.clinicWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp the clinic
          </a>
        </div>
        <div className="where g">
          <h2>Medicine store, ground floor</h2>
          <p>
            <a className="phone-link" href={`tel:${SITE.storePhone}`}>
              {SITE.storePhoneDisplay}
            </a>
          </p>
          <a className="btn btn-blue" href={`tel:${SITE.storePhone}`}>
            Call the store
          </a>
        </div>
      </section>

      <section className="section wrap">
        <div className="where mail">
          <h2>Email us</h2>
          <p>
            For non-urgent questions. To book a visit, use the appointment page
            or call.
          </p>
          <p>
            <a className="phone-link email" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
          </p>
          <a
            className="btn btn-blue"
            href={`mailto:${SITE.email}?subject=${encodeURIComponent("Enquiry from the website")}`}
          >
            Send an email
          </a>
        </div>
      </section>

      <section className="section wrap">
        <h2>Find us</h2>
        <iframe
          className="map"
          title="Map showing Vedant Multispeciality Clinic in Padhan Sahi"
          src={`https://www.google.com/maps?q=${encodeURIComponent("Vedant Multispeciality Clinic Padhan Sahi 752050")}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <p style={{ marginTop: "1rem" }}>
          <a
            className="btn btn-blue"
            href={SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions in Google Maps
          </a>
        </p>
      </section>

      <section className="section alt">
        <div className="wrap">
          <h2>At a glance</h2>
          <AtAGlance />
          <SocialLinks heading="Follow us" />
        </div>
      </section>
      <JsonLd
        data={pageNode(
          "ContactPage",
          "/contact",
          "Contact Vedant Multispeciality Clinic",
        )}
      />
    </>
  );
}
