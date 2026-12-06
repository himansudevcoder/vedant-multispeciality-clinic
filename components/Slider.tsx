"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

const DELAY = 5000;

export default function Slider({ label, itemLabel = "slide", children }: { label: string; itemLabel?: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const track = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduce";
    setPlaying(!reduce && n > 1);
  }, [n]);

  const go = useCallback((i: number) => {
    const t = track.current;
    if (!t) return;
    const idx = Math.max(0, Math.min(n - 1, i));
    const el = t.children[idx] as HTMLElement | undefined;
    const first = t.children[0] as HTMLElement | undefined;
    if (!el || !first) return;
    t.scrollTo({ left: el.offsetLeft - first.offsetLeft, behavior: "smooth" });
    setActive(idx);
  }, [n]);

  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const t = track.current;
      if (!t || n < 2) return;
      const step = (t.children[1] as HTMLElement).offsetLeft - (t.children[0] as HTMLElement).offsetLeft;
      const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 2;
      setActive(atEnd ? n - 1 : Math.round(t.scrollLeft / step));
    });
  };

  const running = playing && !hover && !focus;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => go(active >= n - 1 ? 0 : active + 1), DELAY);
    return () => window.clearInterval(id);
  }, [running, active, n, go]);

  return (
    <section
      className="slider"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
    >
      <div className="slider-track" ref={track} onScroll={onScroll} tabIndex={0} aria-live={running ? "off" : "polite"}>
        {slides.map((s, i) => (
          <div className="slide" key={i} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`}>{s}</div>
        ))}
      </div>
      {n > 1 ? (
        <div className="slider-ctrl">
          <button type="button" className="slider-btn" aria-label={`Previous ${itemLabel}`} disabled={active === 0} onClick={() => go(active - 1)}><Icon name="chevL" /></button>
          <div className="dots">
            {slides.map((_, i) => (
              <button type="button" className="dot" key={i} aria-label={`Go to ${itemLabel} ${i + 1}`} aria-current={i === active} onClick={() => go(i)} />
            ))}
          </div>
          <button type="button" className="slider-btn" aria-label={`Next ${itemLabel}`} disabled={active === n - 1} onClick={() => go(active + 1)}><Icon name="chevR" /></button>
          <button type="button" className="slider-btn" aria-pressed={!playing} onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? "pause" : "play"} size={18} />&nbsp;{playing ? "Pause" : "Play"}
          </button>
        </div>
      ) : null}
    </section>
  );
}
