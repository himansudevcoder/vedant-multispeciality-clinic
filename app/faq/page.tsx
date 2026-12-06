import PageHero from "@/components/PageHero";
import FaqList from "@/components/FaqList";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Frequently asked questions", "Answers about services, booking, tests, ECG and dental care at Vedant Multispeciality Clinic.", "/faq");

export default function Faq() {
  return (
    <>
      <PageHero title="Frequently asked questions" />
      <section className="section wrap"><FaqList /></section>
    </>
  );
}
