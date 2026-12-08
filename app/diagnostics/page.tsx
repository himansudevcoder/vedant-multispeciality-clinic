import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta(
  "X-ray, ECG and Pathology Diagnostics in Padhan Sahi",
  "X-ray, ECG and pathology services with home sample collection at Vedant Multispeciality Clinic in Padhan Sahi.",
  "/diagnostics",
);

export default function Diagnostics() {
  return (
    <>
      <PageHero
        title="Diagnostics"
        intro="X-ray, ECG and pathology services with convenient home sample collection, so you can access essential diagnostic services with ease."
      />

      <section className="section wrap split">
        <div>
          <h2>X-ray</h2>
          <p>Used to look at bones, joints, the chest and teeth.</p>
          <ul className="steps">
            <li>Bring your doctor’s prescription if you have one.</li>
            <li>
              Remove jewellery and metal items from the area being imaged.
            </li>
            <li>Tell the staff if you are or may be pregnant.</li>
          </ul>
        </div>

        <div>
          <h2>ECG</h2>
          <p>
            Records your heart’s electrical activity. It is painless and takes a
            few minutes.
          </p>
          <ul className="steps">
            <li>Wear loose clothing that opens easily at the chest.</li>
            <li>Rest for a few minutes before the recording.</li>
            <li>Bring earlier ECG reports for comparison.</li>
          </ul>
        </div>

        <div>
          <h2>Patholab (Home Sample Collection)</h2>
          <p>
            Get your laboratory tests done conveniently from home. Our home
            sample collection service allows you to provide blood and urine
            samples without visiting the clinic.
          </p>
          <ul className="steps">
            <li>Book your home sample collection in advance.</li>
            <li>Follow the fasting instructions if required for your test.</li>
            <li>Keep your doctor's prescription ready, if available.</li>
            <li>
              Our collection staff will visit your home to collect the samples.
            </li>
          </ul>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <p className="note">
            Reports should be reviewed by a doctor. Call to confirm
            availability, sample collection timings and appointments before you
            visit.
          </p>
          <Link className="btn btn-blue" href="/consultation">
            Book a diagnostic visit
          </Link>
        </div>
      </section>
    </>
  );
}
