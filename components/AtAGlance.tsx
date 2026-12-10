import { SITE } from "@/lib/site";
import { LOCAL, formatHours } from "@/lib/local";

export default function AtAGlance() {
  return (
    <dl className="dl glance">
      <div>
        <dt>Clinic</dt>
        <dd>{SITE.name}, first floor</dd>
      </div>
      <div>
        <dt>Medicine store</dt>
        <dd>{SITE.storeName}, ground floor</dd>
      </div>
      <div>
        <dt>Address</dt>
        <dd>
          <address>
            {SITE.street}, {SITE.postalCode}, {SITE.region}, India
          </address>
        </dd>
      </div>
      <div>
        <dt>Clinic phone</dt>
        <dd>
          <a className="phone-link" href={`tel:${SITE.clinicPhone}`}>
            {SITE.clinicPhoneDisplay}
          </a>
        </dd>
      </div>
      <div>
        <dt>Store phone</dt>
        <dd>
          <a className="phone-link" href={`tel:${SITE.storePhone}`}>
            {SITE.storePhoneDisplay}
          </a>
        </dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </dd>
      </div>
      <div>
        <dt>Services</dt>
        <dd>
          Dental care, X-ray, ECG and Patholab (Home sample collection),
          Orthopedics, General Medicine, Physiotherapy, Gastroenterology
        </dd>
      </div>
      <div>
        <dt>Area served</dt>
        <dd>{LOCAL.areaServed.join(", ")}</dd>
      </div>
      <div>
        <dt>Opening hours</dt>
        <dd>
          {LOCAL.hours.length
            ? formatHours(LOCAL.hours)
            : "Call to confirm before you visit"}
        </dd>
      </div>
    </dl>
  );
}
