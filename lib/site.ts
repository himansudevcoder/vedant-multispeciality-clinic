export const SITE = {
  name: "Vedant Multispeciality Clinic",
  storeName: "Vedant Medicine Store",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  clinicPhone: "+918458032557",
  clinicPhoneDisplay: "+91 84580 32557",
  clinicWhatsapp: "918458032557",
  storePhone: "+918114306672",
  storePhoneDisplay: "+91 81143 06672",
  logo: "/images/logos/logo.png",
  logoWidth: 40,
  logoHeight: 40,
  street: "Padhan Sahi",
  postalCode: "752050",
  email: "vedantmulticlinic@gmail.com",
  region: "Odisha",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Vedant+Multispeciality+Clinic+Padhan+Sahi+752050",
} as const;

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact Us" },
  { href: "/testimonials", label: "Testimonials" },
  // { href: "/awards", label: "Awards and certifications" },
  { href: "/consultation", label: "Consultation" },
  // { href: "/blog", label: "Blog" },
  { href: "/tests", label: "Tests" },
  { href: "/diagnostics", label: "Diagnostics" },
  { href: "/faq", label: "FAQ" },
] as const;

/** Shown directly in the desktop header; everything else sits under "More". */
export const PRIMARY_HREFS: readonly string[] = [
  "/",
  "/services",
  "/diagnostics",
  "/tests",
  "/about",
  "/contact",
];
