"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { NAV, PRIMARY_HREFS, SITE } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.querySelectorAll("details.burger[open], details.more[open]").forEach((d) => d.removeAttribute("open"));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const link = (n: (typeof NAV)[number]) => (
    <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}>{n.label}</Link>
  );
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="Vedant Multispeciality Clinic, home">
          {/* Replace public/images/logo.svg with your logo (same path), or change SITE.logo and the size in lib/site.ts */}
          <Image src={SITE.logo} alt="" width={SITE.logoWidth} height={SITE.logoHeight} priority unoptimized={SITE.logo.endsWith(".svg")} />
          <span><strong>Vedant</strong><small>Multispeciality Clinic</small></span>
        </Link>
        <nav aria-label="Primary" className="nav-desktop">
          {NAV.filter((n) => PRIMARY_HREFS.includes(n.href)).map(link)}
          <details className="more" key={`more-${pathname}`}>
            <summary>More pages</summary>
            <div>{NAV.filter((n) => !PRIMARY_HREFS.includes(n.href)).map(link)}</div>
          </details>
        </nav>
        <Link className="btn btn-gold" href="/consultation">Book appointment</Link>
        <details className="burger" key={`burger-${pathname}`}>
          <summary>Menu</summary>
          <nav aria-label="Mobile">
            {NAV.map(link)}
            <a href={`tel:${SITE.clinicPhone}`}>Call {SITE.clinicPhoneDisplay}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
