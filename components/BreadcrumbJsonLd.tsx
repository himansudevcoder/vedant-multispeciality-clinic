"use client";
import { usePathname } from "next/navigation";
import JsonLd from "./JsonLd";
import { NAV, SITE } from "@/lib/site";
import { POSTS } from "@/lib/posts";

const EXTRA: Record<string, string> = { "/privacy": "Privacy policy", "/terms": "Terms and conditions" };

export default function BreadcrumbJsonLd() {
  const path = usePathname();
  if (path === "/") return null;
  const items = [{ name: "Home", url: SITE.url }];
  let acc = "";
  for (const part of path.split("/").filter(Boolean)) {
    acc += `/${part}`;
    const name = NAV.find((n) => n.href === acc)?.label ?? EXTRA[acc] ?? POSTS.find((p) => `/blog/${p.slug}` === acc)?.title ?? part;
    items.push({ name, url: `${SITE.url}${acc}` });
  }
  return (
    <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })) }} />
  );
}
