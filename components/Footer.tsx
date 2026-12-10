import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <h2>{SITE.name}</h2>
          <p>
            First floor, {SITE.street}, {SITE.postalCode}, {SITE.region}
          </p>
          <p>
            <a href={`tel:${SITE.clinicPhone}`}>{SITE.clinicPhoneDisplay}</a>
          </p>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          <h2>{SITE.storeName}</h2>
          <p>Ground floor, same building</p>
          <p>
            <a href={`tel:${SITE.storePhone}`}>{SITE.storePhoneDisplay}</a>
          </p>
          <SocialLinks heading="Follow us" />
        </div>
        <nav aria-label="Footer">
          <h2>Pages</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/privacy">Privacy policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms and conditions</Link>
            </li>
          </ul>
        </nav>
      </div>
      <p className="wrap fine">
        © {new Date().getFullYear()} {SITE.name}. All Rights Reserved.
      </p>
    </footer>
  );
}
