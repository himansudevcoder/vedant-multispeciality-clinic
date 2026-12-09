import Image from "next/image";

type Props = {
  src?: string;
  alt?: string;
  priority?: boolean;
};

export default function HeroImage({
  src = "/images/clinic/vedant-clinic.png",
  alt = "Front of Vedant Multispeciality Clinic and Vedant Medicine Store in Padhan Sahi",
  priority = true,
}: Props) {
  return (
    <figure className="hero-img">
      <Image
        className="hero-img__photo"
        src={src}
        alt={alt}
        width={1600}
        height={1200}
        priority={priority}
        sizes="(min-width: 900px) 45vw, 100vw"
      />
    </figure>
  );
}

// export default function HeroArt() {
//   return (
//     <svg viewBox="0 0 520 440" role="img" aria-label="Illustration of the Vedant building with the clinic on the first floor and the medicine store on the ground floor">
//       <rect width="520" height="440" rx="28" fill="#e8ebfb" />
//       <circle className="sun" cx="430" cy="82" r="42" fill="#f1c940" />
//       <rect x="60" y="118" width="400" height="272" rx="10" fill="#fff" />
//       <rect x="60" y="118" width="400" height="14" rx="7" fill="#23379b" />
//       <rect x="84" y="148" width="352" height="46" rx="6" fill="#23379b" />
//       <text x="260" y="177" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="800" textLength="300" lengthAdjust="spacingAndGlyphs">VEDANT MULTISPECIALITY CLINIC</text>
//       {[84, 192, 300, 408 - 12].map((x, i) => (
//         <g key={i}>
//           <rect x={x} y="208" width="72" height="52" rx="6" fill="#cfd6f6" />
//           <path d={`M${x + 36} 208v52M${x} 234h72`} stroke="#fff" strokeWidth="3" />
//         </g>
//       ))}
//       <rect x="60" y="274" width="400" height="14" fill="#e6764d" />
//       <rect x="84" y="302" width="206" height="34" rx="6" fill="#35318a" />
//       <text x="187" y="325" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800" textLength="178" lengthAdjust="spacingAndGlyphs">VEDANT MEDICINE STORE</text>
//       <rect x="84" y="344" width="206" height="46" rx="6" fill="#cfeae4" />
//       <circle cx="187" cy="367" r="14" fill="#2f7d6e" />
//       <path d="M185 359h4v6h6v4h-6v6h-4v-6h-6v-4h6z" fill="#fff" />
//       <rect x="320" y="302" width="96" height="88" rx="6" fill="#2f7d6e" />
//       <rect x="330" y="312" width="34" height="78" rx="3" fill="#cfeae4" />
//       <rect x="372" y="312" width="34" height="78" rx="3" fill="#cfeae4" />
//       <rect x="0" y="390" width="520" height="50" fill="#d3d8f3" />
//       <circle cx="40" cy="386" r="22" fill="#2f7d6e" />
//       <circle cx="486" cy="388" r="26" fill="#2f7d6e" />
//       <path d="M24 440v-30M486 440v-30" stroke="#1f5a4f" strokeWidth="4" />
//     </svg>
//   );
// }
