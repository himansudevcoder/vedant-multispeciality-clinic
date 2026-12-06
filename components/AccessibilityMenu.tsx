"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

type Prefs = { text: number; contrast: boolean; motion: boolean };
const KEY = "a11y-prefs";
const DEFAULT: Prefs = { text: 0, contrast: false, motion: false };
const SIZES = ["100%", "112%", "125%", "150%"];

function apply(p: Prefs) {
  const r = document.documentElement;
  r.dataset.text = String(p.text);
  r.dataset.contrast = p.contrast ? "high" : "normal";
  r.dataset.motion = p.motion ? "reduce" : "normal";
}

export default function AccessibilityMenu() {
  const [open, setOpen] = useState(false);
  const [p, setP] = useState<Prefs>(DEFAULT);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const v = JSON.parse(raw) as Partial<Prefs>;
      const next: Prefs = { text: Math.min(3, Math.max(0, Number(v.text) || 0)), contrast: v.contrast === true, motion: v.motion === true };
      setP(next);
      apply(next);
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function update(next: Prefs) {
    setP(next);
    apply(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  }

  return (
    <div className="a11y">
      <button ref={btn} type="button" className="a11y-btn" aria-expanded={open} aria-controls="a11y-panel" onClick={() => setOpen(!open)}>
        <Icon name="access" size={26} /><span className="sr">Accessibility options</span>
      </button>
      {open ? (
        <div id="a11y-panel" role="group" aria-label="Accessibility options" className="a11y-panel">
          <p aria-live="polite" style={{ margin: 0, fontWeight: 700 }}>Text size: {SIZES[p.text]}</p>
          <button type="button" className="a11y-opt" disabled={p.text === 0} onClick={() => update({ ...p, text: p.text - 1 })}>Smaller text</button>
          <button type="button" className="a11y-opt" disabled={p.text === 3} onClick={() => update({ ...p, text: p.text + 1 })}>Larger text</button>
          <button type="button" className="a11y-opt" aria-pressed={p.contrast} onClick={() => update({ ...p, contrast: !p.contrast })}>High contrast</button>
          <button type="button" className="a11y-opt" aria-pressed={p.motion} onClick={() => update({ ...p, motion: !p.motion })}>Reduce motion</button>
          <button type="button" className="a11y-opt" onClick={() => update(DEFAULT)}>Reset</button>
        </div>
      ) : null}
    </div>
  );
}
