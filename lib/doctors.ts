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
    photo: "/images/doctors/dr-himansu-bhusan-behera2.jpeg",
    about: "",
  },
  {
    name: "Dr. Subhashree Priyadarsini",
    role: "Dental Surgeon & Cosmetologist",
    qualification:
      "BDS (KIMS, KIIT University, FMC (Institute of Laser & Aesthetic Medicine",
    experience: "6",
    photo: "/images/doctors/dr-subhashree-priyadarshini3.jpeg",
    about: "",
  },
  {
    name: "Dr. S. Rakesh Kumar",
    role: "Associate Professor  |  Gastroenterology & Hepatology",
    qualification:
      "DM Gastroenterology — SGPGIMS MD Medicine — VSS MCH, Burla MBBS — SCB MCH, Cuttack",
    experience: "8",
    photo: "/images/doctors/dr-rakesh-kumar.png",
    about: "",
  },
  {
    name: "Dr. Sadbhabana Rout",
    role: "Assistant Professor |  General Medicine",
    qualification:
      "IMS and SUM Hospital Ex Diabetes consultant Bagchi Shankara Cancer Hospital, Mbbs (Hons) MD Medicine",
    experience: "5",
    photo: "/images/doctors/dr-sadbhabana-rout.jpeg",
    about: "",
  },
  {
    name: "Dr. Ishwar Chandra Behera",
    role: "Neurocritical Care Specialist",
    qualification:
      "MBBS  VSS MEDICAL COLLEGE BURLA MD SCB MEDICAL COLLEGE, CUTTACK FELLOWSHIP CMC VELLORE  TN(NEURO CRITICAL CARE MEDICINE) FELLOWSHIP DIABETES, CMC VELLORE",
    experience: "15",
    photo: "/images/doctors/dr-ishwar-chandra-behera.jpeg",
    about: "",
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
