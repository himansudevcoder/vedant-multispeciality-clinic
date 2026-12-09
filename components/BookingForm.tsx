"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";
import { BOOKING, SLOTS, isoDate, validateDate } from "@/lib/booking";
import Icon from "./Icon";

type Request = {
  ref: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  slot: string;
  note: string;
  stored: boolean;
};
type Errors = Partial<
  Record<"name" | "phone" | "date" | "slot" | "consent", string>
>;

const ORDER = ["name", "phone", "date", "slot", "consent"] as const;

function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "full" }).format(
    new Date(y, m - 1, d),
  );
}

function slotText(id: string) {
  const s = SLOTS.find((x) => x.id === id);
  return s ? `${s.label} (${s.hint})` : id;
}

function whatsappUrl(r: Request) {
  const lines = [
    `Appointment request ${r.ref}`,
    `Service: ${r.service}`,
    `Date: ${longDate(r.date)}`,
    `Preferred time: ${slotText(r.slot)}`,
    `Name: ${r.name}`,
    `Mobile: ${r.phone}`,
    r.note ? `Note: ${r.note}` : "",
  ].filter(Boolean);
  return `https://wa.me/${SITE.clinicWhatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function downloadIcs(r: Request) {
  const slot = SLOTS.find((s) => s.id === r.slot) ?? SLOTS[0];
  const [y, m, d] = r.date.split("-");
  const [hh, mm] = slot.start.split(":");
  const start = `${y}${m}${d}T${hh}${mm}00`;
  const end = `${y}${m}${d}T${String(Number(hh) + 1).padStart(2, "0")}${mm}00`;
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
  const esc = (t: string) =>
    t.replace(/[,;]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Vedant Clinic//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${r.ref}@vedant-clinic`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${esc(`Vedant Clinic: ${r.service} (requested)`)}`,
    `DESCRIPTION:${esc(`Requested ${slotText(r.slot)}. Not confirmed until the clinic replies. Phone ${SITE.clinicPhoneDisplay}. Reference ${r.ref}.`)}`,
    `LOCATION:${esc(`${SITE.name}, ${SITE.street}, ${SITE.postalCode}, ${SITE.region}`)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(
    new Blob([ics], { type: "text/calendar;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = `vedant-appointment-${r.ref}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [result, setResult] = useState<Request | null>(null);
  const [range, setRange] = useState<{ min: string; max: string } | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const now = new Date();
    const max = new Date(now);
    max.setDate(max.getDate() + BOOKING.maxAdvanceDays);
    setRange({ min: isoDate(now), max: isoDate(max) });
  }, []);

  useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").replace(/\D/g, "");
    const service = String(f.get("service") ?? BOOKING.services[0]);
    const date = String(f.get("date") ?? "");
    const slot = String(f.get("slot") ?? "");
    const note = String(f.get("note") ?? "")
      .trim()
      .slice(0, 500);
    const consent = f.get("consent") === "on";

    const errs: Errors = {};
    if (name.length < 2) errs.name = "Enter your name.";
    if (phone.length < 10 || phone.length > 13)
      errs.phone = "Enter a mobile number with at least 10 digits.";
    const de = validateDate(date);
    if (de) errs.date = de;
    if (!SLOTS.some((s) => s.id === slot))
      errs.slot = "Choose a preferred time.";
    if (!consent)
      errs.consent = "Please agree so we can contact you about this request.";
    setErrors(errs);
    const first = ORDER.find((k) => errs[k]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    const ref = `VED-${Date.now().toString(36).slice(-4).toUpperCase()}${Math.random().toString(36).slice(2, 4).toUpperCase()}`;
    let stored = false;
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ref,
          name,
          phone,
          service,
          date,
          slot,
          note,
          consent: true,
          website: String(f.get("website") ?? ""),
        }),
      });
      stored = res.ok;
    } catch {
      stored = false;
    }
    setResult({ ref, name, phone, service, date, slot, note, stored });
    setStatus("done");
  }

  if (status === "done" && result) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="booked">
        <h2>{result.stored ? "Request received" : "Almost done"}</h2>
        <p>
          Reference: <b>{result.ref}</b>
        </p>
        <dl className="dl">
          <div>
            <dt>Service</dt>
            <dd>{result.service}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{longDate(result.date)}</dd>
          </div>
          <div>
            <dt>Preferred time</dt>
            <dd>{slotText(result.slot)}</dd>
          </div>
          <div>
            <dt>Name and mobile</dt>
            <dd>
              {result.name}, {result.phone}
            </dd>
          </div>
        </dl>
        <p>
          {result.stored
            ? "We have your request. Send it on WhatsApp too for the quickest reply."
            : "Send this request on WhatsApp to complete your booking."}
        </p>
        <div className="actions">
          <a
            className="btn btn-wa"
            href={whatsappUrl(result)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={20} />
            &nbsp;Send on WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => downloadIcs(result)}
          >
            <Icon name="calendar" size={20} />
            &nbsp;Add to calendar
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setStatus("idle");
              setResult(null);
              setErrors({});
            }}
          >
            New request
          </button>
        </div>
        <p className="note">
          Your appointment is confirmed only when we reply with a time. In an
          emergency, call 112.
        </p>
      </div>
    );
  }

  const bad = (k: keyof Errors) => (errors[k] ? true : undefined);
  const desc = (k: keyof Errors) => (errors[k] ? `err-${k}` : undefined);
  const list = ORDER.filter((k) => errors[k]);

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="form"
      aria-describedby="form-help"
    >
      <p id="form-help" style={{ margin: 0 }}>
        Fields marked * are required. This is a request: we confirm the time
        with you.
      </p>

      {list.length ? (
        <div role="alert" className="err-sum">
          <b>
            Please fix{" "}
            {list.length === 1 ? "this field" : `these ${list.length} fields`}:
          </b>
          <ul>
            {list.map((k) => (
              <li key={k}>{errors[k]}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <label>
        Your name *
        <input
          name="name"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={bad("name")}
          aria-describedby={desc("name")}
        />
        {errors.name ? (
          <span id="err-name" className="field-err">
            {errors.name}
          </span>
        ) : null}
      </label>
      <label>
        Mobile number *
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          required
          aria-required="true"
          aria-invalid={bad("phone")}
          aria-describedby={desc("phone")}
        />
        {errors.phone ? (
          <span id="err-phone" className="field-err">
            {errors.phone}
          </span>
        ) : null}
      </label>
      <label>
        Service *
        <select name="service" defaultValue={BOOKING.services[0]}>
          {BOOKING.services.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label>
        Preferred date *
        <input
          name="date"
          type="date"
          required
          aria-required="true"
          min={range?.min}
          max={range?.max}
          aria-invalid={bad("date")}
          aria-describedby={desc("date")}
        />
        {errors.date ? (
          <span id="err-date" className="field-err">
            {errors.date}
          </span>
        ) : null}
      </label>

      <fieldset className="slots" aria-describedby={desc("slot")}>
        <legend>Preferred time *</legend>
        {SLOTS.map((s) => (
          <label className="slot" key={s.id}>
            <input
              type="radio"
              name="slot"
              value={s.id}
              aria-invalid={bad("slot")}
            />
            <span>
              {s.label}
              <small>{s.hint}</small>
            </span>
          </label>
        ))}
        {errors.slot ? (
          <span id="err-slot" className="field-err">
            {errors.slot}
          </span>
        ) : null}
      </fieldset>

      <label>
        Anything we should know (optional)
        <textarea name="note" rows={3} maxLength={500} />
      </label>

      <label className="check">
        <input
          type="checkbox"
          name="consent"
          aria-invalid={bad("consent")}
          aria-describedby={desc("consent")}
        />
        <span>
          I agree to be contacted about this request. I have read the{" "}
          <a href="/privacy">privacy policy</a>. *
        </span>
      </label>
      {errors.consent ? (
        <span id="err-consent" className="field-err">
          {errors.consent}
        </span>
      ) : null}

      <div className="hp" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        className="btn btn-blue"
        type="submit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Request appointment"}
      </button>
    </form>
  );
}
