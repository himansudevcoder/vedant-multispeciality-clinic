export type Hours = { days: string[]; opens: string; closes: string };

export type LocalConfig = {
  /** Exact map coordinates. Right-click the building in Google Maps and copy the numbers. Leave undefined until you have them. */
  geo?: { lat: number; lng: number };
  /** Clinic opening hours, e.g. { days: ["Monday","Tuesday"], opens: "09:00", closes: "20:00" }. Add only confirmed hours. */
  hours: Hours[];
  /** Medicine store opening hours, same format. */
  storeHours: Hours[];
  /** Profiles that describe the same business: Facebook, Instagram, Justdial, Practo, Google Maps listing. */
  sameAs: string[];
  /** Your Google Business Profile link (the "Share" link from Google Maps). */
  googleBusinessUrl: string;
  /** Places you serve. Add nearby localities patients actually come from. */
  areaServed: string[];
  /** Price band such as "₹" or "₹₹". Leave empty if unsure. */
  priceRange: string;
  /** Names as written in Odia on the signboard. Please check the spelling. */
  odiaClinicName: string;
  odiaStoreName: string;
};

export const LOCAL: LocalConfig = {
  geo: undefined,
  hours: [],
  storeHours: [],
  sameAs: [],
  googleBusinessUrl: "",
  areaServed: ["Padhan Sahi", "Odisha"],
  priceRange: "",
  odiaClinicName: "ବେଦାନ୍ତ ମଲ୍ଟିସ୍ପେସିଆଲିଟି କ୍ଲିନିକ୍",
  odiaStoreName: "ବେଦାନ୍ତ ଔଷଧ ଦୋକାନ",
};

export function formatHours(h: Hours[]): string {
  return h.map((x) => `${x.days.join(", ")}: ${x.opens} to ${x.closes}`).join("; ");
}
