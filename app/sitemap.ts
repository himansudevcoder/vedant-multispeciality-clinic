import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/lib/site";
import { POSTS } from "@/lib/posts";
import { visibleAwards, visibleTestimonials } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const hidden = new Set<string>([
    ...(visibleTestimonials.length ? [] : ["/testimonials"]),
    ...(visibleAwards.length ? [] : ["/awards"]),
  ]);
  const pages = NAV.filter((n) => !hidden.has(n.href)).map((n) => ({
    url: `${SITE.url}${n.href === "/" ? "" : n.href}`,
    changeFrequency: "monthly" as const,
    priority: n.href === "/" ? 1 : 0.7,
  }));
  const legal = ["/privacy", "/terms"].map((path) => ({ url: `${SITE.url}${path}`, changeFrequency: "yearly" as const, priority: 0.3 }));
  const posts = POSTS.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.5 }));
  return [...pages, ...legal, ...posts];
}
