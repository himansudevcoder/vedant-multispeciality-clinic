"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR = [
  "main section h2", "main .grid > *", "main .why > *", "main .split > *", "main .find > *",
  "main .chips", "main .faq", "main .note", "main .prose > *", "main .steps", "main .slider",
].join(",");

/** Fades and lifts content as it scrolls into view. Content stays visible without JavaScript or with reduced motion. */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "reduce";
    if (reduce || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.visible = "1";
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (el.closest(".hero, .page-hero")) return;
      el.setAttribute("data-reveal", "");
      io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
