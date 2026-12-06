import Link from "next/link";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import { POSTS } from "@/lib/posts";

export const metadata = pageMeta("Health blog", "Dental and diagnostic health tips from Vedant Multispeciality Clinic.", "/blog");

export default function Blog() {
  return (
    <>
      <PageHero title="Health blog" />
      <section className="section wrap grid">
        {POSTS.map((p) => (
          <article className="tile" key={p.slug}>
            <h2 style={{ fontSize: "1.4rem" }}><Link style={{ textDecoration: "none" }} href={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <small className="post-meta">{p.date}</small>
            <p>{p.excerpt}</p>
          </article>
        ))}
      </section>
    </>
  );
}
