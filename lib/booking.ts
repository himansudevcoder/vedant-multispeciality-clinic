export const BOOKING = {
  services: [
    "General consultation",
    "Dental treatment",
    "Pathology test",
    "X-ray",
    "ECG",
    "Orthopedics",
    "Physiotherapy",
    "Gastroenterology",
  ],

  /** Days the clinic is closed: 0 = Sunday ... 6 = Saturday. Left empty until you confirm your weekly off. */
  closedWeekdays: [] as number[],
  maxAdvanceDays: 60,
} as const;

/** Preferred time windows. The clinic confirms the exact time. Edit the labels to match your real hours. */
export const SLOTS = [
  { id: "morning", label: "Morning", hint: "before noon", start: "09:00" },
  { id: "afternoon", label: "Afternoon", hint: "noon to 4 pm", start: "12:00" },
  { id: "evening", label: "Evening", hint: "after 4 pm", start: "16:00" },
] as const;

export type SlotId = (typeof SLOTS)[number]["id"];

export function isoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Returns an error message, or "" when the date can be booked. `lenient` widens the window by whole days (used on the server for time zones). */
export function validateDate(
  iso: string,
  now: Date = new Date(),
  lenient = 0,
): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return "Choose a date.";
  const y = Number(m[1]),
    mo = Number(m[2]),
    d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo - 1 ||
    dt.getUTCDate() !== d
  )
    return "Choose a valid date.";
  const day = Math.round(dt.getTime() / 864e5);
  const today = Math.round(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5,
  );
  if (day < today - lenient) return "Choose today or a later date.";
  if (day > today + BOOKING.maxAdvanceDays + lenient)
    return `Choose a date within the next ${BOOKING.maxAdvanceDays} days.`;
  if ((BOOKING.closedWeekdays as readonly number[]).includes(dt.getUTCDay()))
    return "The clinic is closed that day. Choose another date.";
  return "";
}
