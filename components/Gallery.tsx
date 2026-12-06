import Image from "next/image";
import { GALLERY } from "@/lib/doctors";

export default function Gallery() {
  if (GALLERY.length === 0) return null;
  return (
    <section className="section wrap">
      <h2>Inside the clinic</h2>
      <div className="gallery">
        {GALLERY.map((g) => (
          <Image key={g.src} src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 900px) 360px, 90vw" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
