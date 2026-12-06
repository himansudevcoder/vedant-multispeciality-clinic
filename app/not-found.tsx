import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" intro="The page you are looking for does not exist or has moved." />
      <section className="section wrap"><Link className="btn btn-blue" href="/">Go to home</Link></section>
    </>
  );
}
