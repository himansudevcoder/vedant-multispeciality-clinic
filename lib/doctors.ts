import { SHOW_SAMPLES } from "./samples";

export type Doctor = {
  name: string;
  role: string;
  qualification: string;
  experience?: string;
  about: string;
  /** Path under /public, e.g. "/images/doctors/dr-name.jpg". Square, at least 600x600. */
  photo?: string;
  /** Sample entries are shown only in development. Delete this flag once you enter real details. */
  placeholder?: boolean;
};

export const DOCTORS: Doctor[] = [
  {
    name: "Dr. Himansu Bhusan Behera",
    role: "Consultant Orthopaedic",
    qualification:
      "MBBS (SCB Medical College, M.S. Orthopaedic (PGIMS Rohtak), Professor (IMS & Sum Hospital)",
    experience: "10",
    about:
      "Two or three lines about the doctor’s training, interests and the treatments they handle.",
    placeholder: true,
  },
  {
    name: "Dr. Subhashree Priyadarsini",
    role: "Dental Surgeon & Cosmetologist",
    qualification:
      "BDS (KIMS, KIIT University, FMC (Institute of Laser & Aesthetic Medicine",
    experience: "Years",
    about:
      "Two or three lines about the doctor’s training and the conditions they treat.",
    placeholder: true,
  },
  {
    name: "Dr. Himansu",
    role: "Pathology lab",
    qualification: "Degree and registration number",
    experience: "Years",
    about: "Two or three lines about who supervises the lab and reports.",
    placeholder: true,
  },
];

export const visibleDoctors: Doctor[] = DOCTORS.filter(
  (d) => !d.placeholder || SHOW_SAMPLES,
);

/** Real clinic photos: put files in /public/images/gallery and list them here. The home page gallery appears once this has entries. */
export const GALLERY: {
  src: string;
  alt: string;
  width: number;
  height: number;
}[] = [];
