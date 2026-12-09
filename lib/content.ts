import { SHOW_SAMPLES } from "./samples";

export const SERVICES = [
  {
    id: "dental",
    title: "Dental care",
    short: "From scaling to dentures",
    text: "Routine and restorative dental care, from scaling and fillings to RCT, crowns, braces and dentures.",
    href: "/services#dental",
  },
  {
    id: "x-ray",
    title: "X-ray",
    short: "Imaging on site",
    text: "Chest, bone, joint and dental X-rays without travelling to a separate centre.",
    href: "/diagnostics",
  },
  {
    id: "ecg",
    title: "ECG",
    short: "Heart rhythm recording",
    text: "A quick, painless recording of your heart’s electrical activity, useful for chest discomfort, palpitations and pre-operative checks.",
    href: "/diagnostics",
  },
  {
    id: "pathology",
    title: "Patholab",
    short: "Testing and home sample collection",
    text: "Blood, urine and other routine tests, with sample collection at the clinic or at home. Call to book a home visit.",
    href: "/tests",
  },
  {
    id: "orthopedics",
    title: "Orthopedics",
    short: "Bones, joints and muscles",
    text: "Assessment and care for bone, joint and muscle pain, injuries and mobility problems.",
    href: "/services#orthopedics",
  },
  {
    id: "general-medicine",
    title: "General medicine",
    short: "Everyday health concerns",
    text: "Consultation for fever, infections, blood pressure, diabetes and other everyday health problems.",
    href: "/services#general-medicine",
  },
  {
    id: "physiotherapy",
    title: "Physiotherapy",
    short: "Movement and recovery",
    text: "Exercise-based treatment to relieve pain, restore movement and recover after injury or surgery.",
    href: "/services#physiotherapy",
  },
  {
    id: "gastroenterology",
    title: "Gastroenterology",
    short: "Stomach, gut and liver",
    text: "Care for stomach, gut and liver problems such as acidity, indigestion and abdominal pain.",
    href: "/services#gastroenterology",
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
    title: "Blood Tests",
    items: [
      "CBC (Complete Blood Count)",
      "ESR",
      "Blood Grouping",
      "Scrub Typhus",
      "MP (Malaria Parasite)",
      "Widal Test",
      "Dengue Test",
    ],
  },
  {
    title: "Liver Function Tests",
    items: [
      "LFT (Liver Function Test)",
      "Bilirubin (Total & Direct)",
      "SGOT (AST)",
      "SGPT (ALT)",
      "ALP",
      "GGT",
      "Albumin",
      "Total Protein",
    ],
  },
  {
    title: "Infectious Diseases",
    items: ["HIV", "HCV", "HBsAg"],
  },
  {
    title: "Kidney Function Tests",
    items: [
      "RFT (Renal Function Test)",
      "Urea",
      "Creatinine",
      "Uric Acid",
      "Urea + Creatinine",
    ],
  },
  {
    title: "Diabetes Tests",
    items: [
      "FBS (Fasting Blood Sugar)",
      "PPBS (Post Prandial Blood Sugar)",
      "HbA1c",
    ],
  },
  {
    title: "Electrolytes & Minerals",
    items: ["Electrolytes (Na+, K+, Cl-)", "Calcium", "Phosphorus", "Iron"],
  },
  {
    title: "Cardiac & Inflammation Markers",
    items: ["CRP", "ASO Titre", "Rheumatoid Factor (RF)", "Anti-CCP"],
  },
  {
    title: "Thyroid Profile",
    items: ["T3, T4, TSH", "FT3, FT4, TSH", "TSH"],
  },
  {
    title: "Lipid Profile",
    items: ["Lipid Profile", "Cholesterol", "Triglycerides", "HDL Cholesterol"],
  },
  {
    title: "Vitamins",
    items: ["Vitamin D", "Vitamin B12"],
  },
  {
    title: "Urine Tests",
    items: ["Urine Routine Examination", "Urine ACR", "Urine Microalbumin"],
  },
  {
    title: "Immunology & Special Tests",
    items: ["HLA-B27", "IgE", "Amylase", "Lipase", "Beta HCG"],
  },
  {
    title: "Coagulation Profile",
    items: ["PT (INR)", "APTT", "BT/CT"],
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
    a: "The clinic offers General Medicine and consultation, Dental Care (RCT, crowns, bridges, scaling, fillings, orthodontic treatment and dentures), Pathology testing with home sample collection, X-ray, ECG, Orthopedics, Physiotherapy, and Gastroenterology services for stomach, gut and liver-related conditions.",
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
    name: "Ashok Kumar Dwibedi",
    service: "General Consultation",
    sample: false,
    text: "I had a wonderful experience at Vedanta Multi-Speciality Clinic. The doctor and staff are very polite, friendly and supportive. The clinic is clean, hygienic, and well maintained. The doctor explains everything properly and provides good care and treatment. The staff are also very helpful and cooperative. Overall, I am very satisfied with the service. Highly recommend to everyone. Thanks, Vedanta Multi-Speciality Clinic for excellent service. ❤️",
  },
  {
    name: "Jyotirmaya Pattnaik",
    service: "Orthopedic Consultation",
    sample: false,
    text: "I recently visited Vedanta Multi-Speciality Clinic for an orthopedic consultation, and it was a very positive experience. The doctor was patient, listened attentively to my concerns, and explained the diagnosis and treatment plan clearly. The clinic staff was polite, and the appointment was well-managed without long waiting times. Highly recommend this clinic for orthopedic care.",
  },
  {
    name: "Hemananda Choudhuri",
    service: "General Consultation",
    sample: false,
    text: "Clinic is very good and staffs are cooperative. Doctor listens to your concerns patiently.",
  },
  {
    name: "Rupashree Sahoo",
    service: "General Consultation",
    sample: false,
    text: "I had a great experience at Vedanta Multispeciality Clinic. The doctors are incredibly knowledgeable and attentive. The staff was friendly and the facility was very hygienic. Highly recommended.",
  },
  {
    name: "Manas Panda",
    service: "Orthopedic Care",
    sample: false,
    text: "I visited this clinic for my mother’s spondylitis treatment, and our overall experience was very good. The doctor listened patiently to her problems, explained the condition clearly, and suggested a practical treatment plan. The staff was ...",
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
