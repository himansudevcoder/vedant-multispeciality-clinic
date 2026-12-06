import { SHOW_SAMPLES } from "./samples";

export const SERVICES = [
  {
    id: "pathology",
    title: "PathoLab",
    short: "Routine diagnostic tests and Home sample collection available",
    text: "Blood tests, urine tests and other routine laboratory investigations. Convenient sample collection is available at the clinic. Bring your doctor's prescription or consult our medical team for guidance on required tests.",
    href: "/tests",
  },
  {
    id: "x-ray",
    title: "X-ray",
    short: "On-site digital imaging services",
    text: "X-ray imaging for bones, joints and chest conditions to help doctors assess injuries, fractures and other medical concerns without visiting a separate diagnostic centre.",
    href: "/diagnostics",
  },
  {
    id: "ecg",
    title: "ECG",
    short: "Quick and painless heart monitoring",
    text: "Electrocardiogram (ECG) records the electrical activity of your heart. It helps doctors assess heart rhythm, palpitations, chest discomfort and other cardiac concerns.",
    href: "/diagnostics",
  },
  {
    id: "dental",
    title: "Dental Care",
    short: "Complete dental care for healthy smiles",
    text: "Dental fillings, teeth scaling, removable and complete dentures, root canal treatment (RCT), dental crowns and bridges, orthodontic treatment and tooth extraction. We provide preventive, restorative and routine dental care to help maintain healthy teeth and gums.",
    href: "/services#dental",
  },

  {
    id: "orthopedics",
    title: "Orthopedics",
    short: "Complete bone, joint and fracture care",
    text: "Bone & Joint Pain Treatment, Fracture Management, Back & Neck Pain, Arthritis Treatment, Sports Injury Care, Shoulder & Elbow Disorders, Foot & Ankle Disorders, Paediatric Orthopaedics, Geriatric Orthopaedics, Post-operative Follow-up, Minor OPD Procedures.",
    href: "/services#orthopedics",
  },

  {
    id: "general-medicine",
    title: "General Medicine",
    short: "Diagnosis and treatment of common health conditions",
    text: "Consultation and management for fever, diabetes, high blood pressure (hypertension), thyroid disorders, cholesterol-related conditions, metabolic disorders and urinary tract infections (UTIs).",
    href: "/services#general-medicine",
  },
  {
    id: "gastroenterology",
    title: "Gastroenterology",
    short: "Care for digestive and liver-related conditions",
    text: "Consultation and management for acidity (acid reflux), peptic ulcer disease and fatty liver disease. Get medical guidance for digestive discomfort and liver-related health concerns.",
    href: "/services#gastroenterology",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy",
    short: "Movement, mobility and rehabilitation care",
    text: "Physiotherapy services to support recovery from injuries, improve mobility, reduce pain and restore physical function through guided rehabilitation and therapeutic exercises.",
    href: "/services#physiotherapy",
  },
] as const;

export const DENTAL = [
  {
    name: "Root canal treatment (RCT)",
    text: "Removes infected pulp from inside a tooth so the tooth can be saved, then seals it.",
  },
  {
    name: "Crown and bridge",
    text: "Caps a damaged tooth with a crown, or replaces missing teeth by bridging the gap to neighbouring teeth.",
  },
  {
    name: "Scaling",
    text: "Professional removal of plaque and tartar to keep gums healthy and breath fresh.",
  },
  {
    name: "Filling",
    text: "Repairs cavities and chipped teeth with filling material.",
  },
  {
    name: "Orthodontic treatment",
    text: "Braces to straighten teeth and correct bite problems.",
  },
  {
    name: "Removable partial denture (RPD)",
    text: "A removable appliance that replaces one or more missing teeth.",
  },
  {
    name: "Complete denture (CD)",
    text: "A full set of removable teeth for people who have lost all teeth in an arch.",
  },
] as const;

export const TEST_GROUPS = [
  {
    title: "Blood",
    items: [
      "Complete blood count (CBC)",
      "Blood sugar, fasting and post-meal",
      "HbA1c",
      "Lipid profile",
      "Liver function test (LFT)",
      "Kidney function test (KFT)",
      "Thyroid profile (TSH)",
      "Vitamin D and B12",
    ],
  },
  {
    title: "Fever and infection",
    items: [
      "Malaria antigen",
      "Dengue NS1 and antibody",
      "Typhoid (Widal)",
      "CRP",
    ],
  },
  {
    title: "Urine and stool",
    items: ["Urine routine and microscopy", "Urine culture", "Stool routine"],
  },
] as const;

export const FAQS = [
  {
    q: "Is there a dental clinic in Padhan Sahi?",
    a: "Yes. Vedant Multispeciality Clinic, on the first floor at Padhan Sahi, 752050, offers dental treatment including RCT, crown and bridge, scaling, filling, orthodontic treatment and dentures. Call +91 84580 32557 to book.",
  },
  {
    q: "Where can I get an X-ray or ECG near Padhan Sahi?",
    a: "Vedant Multispeciality Clinic at Padhan Sahi, 752050 offers X-ray and ECG on the first floor. Call +91 84580 32557 to confirm timings before you visit.",
  },
  {
    q: "Is there a pathology lab near Padhan Sahi?",
    a: "Yes. The clinic’s Patholab does testing and sample collection on the first floor at Padhan Sahi, 752050. Ask which tests are available and whether you need to fast.",
  },
  {
    q: "Is there a medicine store in the same building as the clinic?",
    a: "Yes. Vedant Medicine Store is on the ground floor of the same building, so you can collect medicines after your visit. Call +91 81143 06672.",
  },
  {
    q: "Where are the clinic and the medicine store?",
    a: "Both are in the same building in Padhan Sahi, PIN 752050. The medicine store is on the ground floor and the multispeciality clinic is on the first floor.",
  },
  {
    q: "Which services does the clinic offer?",
    a: "Pathology testing with sample collection, X-ray, ECG and dental treatment including RCT, crown and bridge, scaling, filling, orthodontic treatment and dentures.",
  },
  {
    q: "How do I book an appointment?",
    a: "Open the booking page, choose a service, date and preferred time, and send your request. We confirm a time by WhatsApp or phone. You can also call +91 84580 32557.",
  },
  {
    q: "Do I need a prescription for a test or X-ray?",
    a: "A doctor’s prescription helps us run the right test, but it is not always required. Call us if you are unsure.",
  },
  {
    q: "Do I need to fast before blood tests?",
    a: "Some tests such as fasting sugar and lipid profile need 8 to 12 hours of fasting. Water is usually fine. Ask us when you book.",
  },
  {
    q: "How long does an ECG take?",
    a: "The recording itself takes only a few minutes. Wear loose clothing that is easy to open at the chest.",
  },
  {
    q: "Is dental scaling painful?",
    a: "Most people feel only mild sensitivity. Tell the dentist if you feel discomfort and they will adjust the treatment.",
  },
  {
    q: "How can I reach the medicine store?",
    a: "Call the Vedant Medicine Store on +91 81143 06672.",
  },
] as const;

export type Testimonial = {
  name: string;
  text: string;
  service?: string;
  sample?: boolean;
};
/** Replace the sample entries with real reviews (with the patient’s permission) and remove `sample: true`. */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya S.",
    service: "Dental treatment",
    sample: true,
    text: "I came in with tooth pain and the root canal was explained clearly before it started. The staff were patient, and I could pick up my medicines downstairs afterwards.",
  },
  {
    name: "Ramesh K.",
    service: "Pathology and ECG",
    sample: true,
    text: "My blood sample and ECG were done in the same building as the medicine store. It saved my father a lot of walking.",
  },
  {
    name: "Anita M.",
    service: "Dental scaling",
    sample: true,
    text: "Booking on WhatsApp was quick and the clinic was clean. The scaling was comfortable and they told me how to look after my gums.",
  },
  {
    name: "Suresh P.",
    service: "ECG",
    sample: true,
    text: "The ECG was done quickly and the staff explained what the report showed. I was in and out in a short time and did not need to go elsewhere.",
  },
];

export type Award = {
  title: string;
  issuer: string;
  year?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  sample?: boolean;
};
/** Replace the sample entries with real registrations and certificates. Put scans in /public/images/awards. */
export const AWARDS: Award[] = [
  {
    title: "Clinical establishment registration",
    issuer: "Issuing authority",
    year: "Year",
    sample: true,
    image: "/images/awards/sample-registration.svg",
    imageAlt: "Sample certificate of registration for a clinical establishment",
    description:
      "Shows the clinic is registered to provide medical services. Replace this with your registration certificate and number.",
  },
  {
    title: "Quality and patient safety training",
    issuer: "Training body",
    year: "Year",
    sample: true,
    image: "/images/awards/sample-quality.svg",
    imageAlt: "Sample certificate of training in quality and patient safety",
    description:
      "Records staff training in hygiene, infection control and safe patient care. Replace this with your real certificate.",
  },
  {
    title: "Radiation safety compliance",
    issuer: "Regulator",
    year: "Year",
    sample: true,
    image: "/images/awards/sample-radiation.svg",
    imageAlt: "Sample certificate of compliance for radiation safety in X-ray",
    description:
      "Covers the safe operation of the X-ray unit. Replace this with your licence or approval for the equipment.",
  },
];

export const visibleTestimonials = TESTIMONIALS.filter(
  (t) => !t.sample || SHOW_SAMPLES,
);
export const visibleAwards = AWARDS.filter((a) => !a.sample || SHOW_SAMPLES);
