import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta("X-ray and ECG diagnostics in Padhan Sahi", "X-ray and ECG at Vedant Multispeciality Clinic in Padhan Sahi. What to expect and how to prepare.", "/diagnostics");

export default function Diagnostics() {
  return (
    <>
      <PageHero title="Diagnostics" intro="X-ray and ECG in the clinic, so you do not need to travel to another centre." />
      <section className="section wrap split">
        <div>
          <h2>X-ray</h2>
          <p>Used to look at bones, joints, the chest and teeth.</p>
          <ul className="steps">
            <li>Bring your doctor’s prescription if you have one.</li>
            <li>Remove jewellery and metal items from the area being imaged.</li>
            <li>Tell the staff if you are or may be pregnant.</li>
          </ul>
        </div>
        <div>
          <h2>ECG</h2>
          <p>Records your heart’s electrical activity. It is painless and takes a few minutes.</p>
          <ul className="steps">
            <li>Wear loose clothing that opens easily at the chest.</li>
            <li>Rest for a few minutes before the recording.</li>
            <li>Bring earlier ECG reports for comparison.</li>
          </ul>
        </div>
      </section>
      <section className="section alt"><div className="wrap">
        <p className="note">Reports should be reviewed by a doctor. Call to confirm timings before you visit.</p>
        <Link className="btn btn-blue" href="/consultation">Book a diagnostic visit</Link>
      </div></section>
    </>
  );
}
