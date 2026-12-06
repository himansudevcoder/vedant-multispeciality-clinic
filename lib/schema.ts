import { SITE } from "./site";
import { LOCAL, type Hours } from "./local";
import { DENTAL, SERVICES, TEST_GROUPS } from "./content";
import { DOCTORS } from "./doctors";
import { SOCIAL } from "./social";

type Json = Record<string, unknown>;

export const ID = { clinic: `${SITE.url}/#clinic`, store: `${SITE.url}/#store`, site: `${SITE.url}/#website` };

const address: Json = {
  "@type": "PostalAddress",
  streetAddress: SITE.street,
  addressLocality: SITE.street,
  addressRegion: SITE.region,
  postalCode: SITE.postalCode,
  addressCountry: "IN",
};

const hoursSpec = (h: Hours[]) =>
  h.map((x) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: x.days, opens: x.opens, closes: x.closes }));

const sameAs = Array.from(new Set([...LOCAL.sameAs, ...SOCIAL.map((x) => x.url), LOCAL.googleBusinessUrl].filter(Boolean)));
const areaServed = LOCAL.areaServed.map((name) => ({ "@type": "Place", name }));
const image = `${SITE.url}/opengraph-image`;
const logo = `${SITE.url}${SITE.logo}`;

export function localGraph(): Json {
  const geo = LOCAL.geo ? { geo: { "@type": "GeoCoordinates", latitude: LOCAL.geo.lat, longitude: LOCAL.geo.lng } } : {};
  const price = LOCAL.priceRange ? { priceRange: LOCAL.priceRange } : {};
  const same = sameAs.length ? { sameAs } : {};

  const clinic: Json = {
    "@type": "MedicalClinic",
    "@id": ID.clinic,
    name: SITE.name,
    alternateName: LOCAL.odiaClinicName,
    url: SITE.url,
    logo,
    image,
    description: "Multispeciality clinic in Padhan Sahi, Odisha, with dental treatment, X-ray, ECG and pathology testing with sample collection. The Vedant Medicine Store is on the ground floor of the same building.",
    telephone: SITE.clinicPhone,
    address,
    hasMap: SITE.mapsUrl,
    areaServed,
    isAcceptingNewPatients: true,
    knowsAbout: ["Dental treatment", "X-ray", "ECG", "Pathology tests", "Root canal treatment", "Orthodontic treatment"],
    availableService: [
      ...DENTAL.map((d) => ({ "@type": "MedicalProcedure", name: d.name, description: d.text })),
      { "@type": "DiagnosticProcedure", name: "X-ray" },
      { "@type": "DiagnosticProcedure", name: "ECG" },
      { "@type": "MedicalTest", name: "Pathology tests with sample collection" },
    ],
    contactPoint: { "@type": "ContactPoint", telephone: SITE.clinicPhone, contactType: "customer service", areaServed: "IN" },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book an appointment",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/consultation`, actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] },
      result: { "@type": "Reservation", name: "Consultation request" },
    },
    ...geo,
    ...price,
    ...same,
    ...(LOCAL.hours.length ? { openingHoursSpecification: hoursSpec(LOCAL.hours) } : {}),
  };

  const store: Json = {
    "@type": "Pharmacy",
    "@id": ID.store,
    name: SITE.storeName,
    alternateName: LOCAL.odiaStoreName,
    url: SITE.url,
    logo,
    image,
    description: "Medicine store on the ground floor of the building that houses Vedant Multispeciality Clinic, Padhan Sahi, Odisha.",
    telephone: SITE.storePhone,
    address,
    hasMap: SITE.mapsUrl,
    areaServed,
    ...geo,
    ...price,
    ...same,
    ...(LOCAL.storeHours.length ? { openingHoursSpecification: hoursSpec(LOCAL.storeHours) } : {}),
  };

  const website: Json = { "@type": "WebSite", "@id": ID.site, url: SITE.url, name: SITE.name, inLanguage: "en-IN", publisher: { "@id": ID.clinic } };

  return { "@context": "https://schema.org", "@graph": [clinic, store, website] };
}

export function pageNode(type: "AboutPage" | "ContactPage" | "WebPage", path: string, name: string): Json {
  return { "@context": "https://schema.org", "@type": type, "@id": `${SITE.url}${path}#page`, url: `${SITE.url}${path}`, name, inLanguage: "en-IN", isPartOf: { "@id": ID.site }, about: { "@id": ID.clinic } };
}

export function servicesSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": SERVICES.map((s) => ({
      "@type": "Service",
      name: s.title,
      description: s.text,
      serviceType: s.short,
      provider: { "@id": ID.clinic },
      areaServed,
      ...(s.id === "dental"
        ? { hasOfferCatalog: { "@type": "OfferCatalog", name: "Dental treatments", itemListElement: DENTAL.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "MedicalProcedure", name: d.name, description: d.text } })) } }
        : {}),
    })),
  };
}

export function testsSchema(): Json {
  const names = TEST_GROUPS.flatMap((g) => g.items);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Pathology tests at Vedant Multispeciality Clinic",
    itemListElement: names.map((name, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "MedicalTest", name } })),
  };
}

/** Only real (non-sample) doctors are described to search engines. */
export function doctorsSchema(): Json | null {
  const real = DOCTORS.filter((d) => !d.placeholder);
  if (real.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@graph": real.map((d) => ({
      "@type": "Physician",
      name: d.name,
      description: `${d.role}. ${d.qualification}. ${d.about}`,
      worksFor: { "@id": ID.clinic },
      ...(d.photo ? { image: `${SITE.url}${d.photo}` } : {}),
    })),
  };
}
