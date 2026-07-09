// Single source of truth for real business content.
// Anything the client still needs to supply is wrapped in {{ }} and flagged with a TODO.

export const business = {
  name: "Anowara Medical Services",
  shortName: "Anowara Medical",
  tagline: "27+ years of trusted, specialist cytology & pathology diagnostics in Dhanmondi.",
  established: 1997,
  type: "Specialized Diagnostic & Pathology Center",
  focus: "Cytology & Histopathology",
  address: {
    line1: "House 22/A, Road No. 2",
    line2: "Dhanmondi R/A",
    city: "Dhaka",
    postCode: "1205",
    country: "Bangladesh",
    full: "House 22/A, Road No. 2, Dhanmondi R/A, Dhaka 1205, Bangladesh",
    // Approximate geo for Dhanmondi Road 2 — TODO: client/admin to confirm exact pin.
    geo: { lat: 23.7412, lng: 90.3745 },
  },
  hours: {
    days: "Saturday – Thursday",
    time: "8:00 AM – 10:00 PM",
    closed: "Friday",
    schedule: [
      { day: "Saturday", hours: "8:00 AM – 10:00 PM" },
      { day: "Sunday", hours: "8:00 AM – 10:00 PM" },
      { day: "Monday", hours: "8:00 AM – 10:00 PM" },
      { day: "Tuesday", hours: "8:00 AM – 10:00 PM" },
      { day: "Wednesday", hours: "8:00 AM – 10:00 PM" },
      { day: "Thursday", hours: "8:00 AM – 10:00 PM" },
      { day: "Friday", hours: "Closed" },
    ],
  },
  contact: {
    phones: ["01971534317", "01971534318", "+88-02-9611801"],
    primaryPhone: "01971534317",
    whatsapp: "8801971534317",
    email: "anowarams@gmail.com",
  },
  consultant: {
    name: "Prof. Dr. Mohammad Golam Mostafa",
    title: "Chief Consultant, Pathology",
    blurb:
      "Prof. Dr. Mohammad Golam Mostafa leads pathology reporting at Anowara Medical Services, bringing decades of specialist experience in cytology and histopathology to every case that passes through our lab.",
    photo: "/images/team/mohammad-golam-mostafa.jpg",
  },
  // TODO: client to provide real names, titles and photos — do not invent.
  directors: [
    {
      name: "{{Executive Director Name}}",
      title: "Executive Director",
      photo: null,
    },
    {
      name: "{{Director Name}}",
      title: "Director",
      photo: null,
    },
  ],
  social: {
    // TODO: client to provide real, current social page URLs.
    facebook: "{{TODO: client Facebook page URL}}",
  },
  // TODO: client to confirm if a report-check portal exists and its URL.
  reportPortalUrl: null as string | null,
  stats: [
    { label: "Years of service", value: 27, suffix: "+" },
    { label: "Core specialties", value: 8, suffix: "+" },
    { label: "Open", value: 6, suffix: " days/week" },
    { label: "Consultant-led", value: 1, suffix: "", display: "Consultant-led" },
  ],
};

export type ServiceCategory = "Cytology" | "Histopathology" | "General";

export interface ServiceDetail {
  slug: string;
  name: string;
  shortName?: string;
  category: ServiceCategory;
  flagship: boolean;
  summary: string;
  whatItIs: string;
  whatToExpect: string[];
  prepNotes: string[];
  turnaround: string;
  icon: string; // lucide-react icon name
}

export const services: ServiceDetail[] = [
  {
    slug: "ct-guided-fnac",
    name: "CT-Guided FNAC",
    category: "Cytology",
    flagship: true,
    summary: "Precise sampling of deep-seated masses using CT imaging guidance.",
    whatItIs:
      "CT-guided Fine Needle Aspiration Cytology uses real-time CT scan imaging to guide a fine needle precisely to deep or hard-to-reach masses — commonly in the lungs, abdomen, or retroperitoneum — so a cytology sample can be collected safely and accurately.",
    whatToExpect: [
      "A radiologist uses CT imaging to locate the target area and plan the safest needle path.",
      "A fine needle is gently guided in under local anaesthesia to collect cell samples.",
      "The procedure is typically done as a day case with a short monitoring period afterward.",
      "Collected samples are sent to our cytology lab for expert reporting.",
    ],
    prepNotes: [
      "Bring any prior imaging (CT/USG/X-ray) and referral notes.",
      "Inform our team of any blood-thinning medication or bleeding disorders.",
      "Fasting instructions, if required, will be confirmed at the time of booking.",
    ],
    turnaround: "Reports are generally ready within a few working days; exact timing depends on case complexity.",
    icon: "ScanLine",
  },
  {
    slug: "usg-guided-fnac",
    name: "Ultrasonogram-Guided FNAC",
    category: "Cytology",
    flagship: true,
    summary: "Real-time ultrasound guidance for accurate, minimally invasive sampling.",
    whatItIs:
      "Ultrasonogram-guided FNAC uses live ultrasound imaging to visualize a lump or lesion — such as in the thyroid, breast, or lymph nodes — while a fine needle collects a small cell sample for cytological examination.",
    whatToExpect: [
      "An ultrasound probe locates and confirms the exact position of the lesion.",
      "A fine needle is guided into the area under continuous ultrasound view.",
      "The sample is smeared onto slides and prepared for the pathology team.",
      "Most patients resume normal activity the same day.",
    ],
    prepNotes: [
      "No special fasting is usually required — please confirm at booking.",
      "Wear comfortable clothing that allows easy access to the area being examined.",
      "Bring your referring doctor's note and any previous scan reports.",
    ],
    turnaround: "Reports are generally ready within a few working days; exact timing depends on case complexity.",
    icon: "Radar",
  },
  {
    slug: "fnac",
    name: "FNAC (Fine Needle Aspiration Cytology)",
    shortName: "FNAC",
    category: "Cytology",
    flagship: false,
    summary: "Quick, minimally invasive sampling of palpable lumps and nodules.",
    whatItIs:
      "Fine Needle Aspiration Cytology is a simple, minimally invasive procedure used to sample palpable lumps — such as swellings in the neck, breast, or skin — for cytological evaluation, without the need for surgery.",
    whatToExpect: [
      "The consultant palpates and localizes the lump by hand.",
      "A fine needle is inserted to withdraw a small sample of cells.",
      "The procedure takes only a few minutes and is generally well tolerated.",
    ],
    prepNotes: ["No special preparation is usually needed.", "Bring your referral note, if any."],
    turnaround: "Reports are generally ready within a few working days.",
    icon: "Syringe",
  },
  {
    slug: "pap-cytology",
    name: "Pap Smear / Pap Cytology",
    shortName: "Pap Cytology",
    category: "Cytology",
    flagship: true,
    summary: "Routine cervical cytology screening in a private, respectful setting.",
    whatItIs:
      "A Pap smear is a routine screening test that examines cells collected from the cervix, helping detect early cellular changes as part of women's preventive health care.",
    whatToExpect: [
      "A brief, private examination during which a small cervical sample is collected.",
      "Samples are processed and reviewed under the microscope by our cytology team.",
      "The test is quick and performed with care and privacy by trained staff.",
    ],
    prepNotes: [
      "Best scheduled when you are not menstruating.",
      "Avoid vaginal creams or douching for 48 hours before the test, unless advised otherwise.",
    ],
    turnaround: "Reports are generally ready within a few working days.",
    icon: "HeartPulse",
  },
  {
    slug: "exfoliative-cytology",
    name: "Exfoliative Cytology",
    category: "Cytology",
    flagship: false,
    summary: "Examination of naturally shed cells from body fluids and surfaces.",
    whatItIs:
      "Exfoliative cytology examines cells that are naturally shed from body surfaces or fluids — such as sputum, urine, or body cavity fluids — to help evaluate a range of conditions.",
    whatToExpect: [
      "Sample collection depends on the source requested by your doctor.",
      "Samples are processed, stained, and examined by our pathology team.",
    ],
    prepNotes: ["Collection instructions vary by sample type and will be explained at booking."],
    turnaround: "Reports are generally ready within a few working days.",
    icon: "Microscope",
  },
  {
    slug: "histopathology",
    name: "Histopathology",
    category: "Histopathology",
    flagship: true,
    summary: "Detailed tissue-level diagnosis by our specialist pathology team.",
    whatItIs:
      "Histopathology is the microscopic examination of tissue samples — from biopsies or surgical specimens — to arrive at a detailed, definitive diagnosis. It is a cornerstone of accurate treatment planning.",
    whatToExpect: [
      "Tissue specimens are received, processed, and embedded following standard laboratory protocols.",
      "Thin sections are cut, stained, and examined under the microscope by our pathologist.",
      "A detailed written report is prepared, and special stains are used where needed.",
    ],
    prepNotes: [
      "No preparation is needed from the patient — the specimen is usually provided by your surgeon or clinician.",
      "Please include complete clinical history with the specimen for the most accurate reporting.",
    ],
    turnaround: "Standard histopathology reporting typically takes a few working days; complex cases may need longer.",
    icon: "FileSearch",
  },
  {
    slug: "frozen-section",
    name: "Frozen Section",
    category: "Histopathology",
    flagship: true,
    summary: "Rapid intra-operative diagnosis to guide the surgical team in real time.",
    whatItIs:
      "Frozen section is a rapid tissue diagnosis technique performed while a patient is still in the operating theatre, giving the surgical team fast, actionable pathology feedback that can help guide the extent of surgery.",
    whatToExpect: [
      "The tissue sample is sent directly from the operating theatre.",
      "It is rapidly frozen, sectioned, stained, and examined within minutes.",
      "The pathologist communicates findings directly to the surgical team to guide immediate decisions.",
      "A final, fully processed report follows through standard histopathology afterward.",
    ],
    prepNotes: ["This is an intra-operative procedure coordinated directly with the operating hospital/theatre team."],
    turnaround: "Preliminary findings are typically available within minutes, during the operation itself.",
    icon: "Timer",
  },
  {
    slug: "general-diagnostics",
    name: "General Diagnostic & Pathology Lab Services",
    shortName: "General Diagnostics",
    category: "General",
    flagship: false,
    summary: "Routine laboratory investigations alongside our specialist cytology services.",
    whatItIs:
      "Alongside our specialist cytology and histopathology work, we offer general diagnostic and pathology laboratory services to support routine health checks and clinical monitoring.",
    whatToExpect: [
      "Sample collection by trained laboratory staff in a clean, comfortable setting.",
      "Processing in our lab with results reviewed before release.",
    ],
    prepNotes: ["Specific preparation (such as fasting) depends on the test ordered by your doctor."],
    turnaround: "Most routine results are available within the same day or next working day.",
    icon: "TestTube",
  },
];

export const flagshipServices = services.filter((s) => s.flagship);

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const serviceCategories: ServiceCategory[] = ["Cytology", "Histopathology", "General"];

export const howItWorks = [
  {
    step: "1",
    title: "Request an appointment or walk in",
    description: "Call, message us on WhatsApp, or fill in our appointment form — or simply walk in during opening hours.",
    icon: "CalendarCheck",
  },
  {
    step: "2",
    title: "Sample collection & testing",
    description: "Our team collects your sample with care, and our specialist consultant leads the diagnostic process.",
    icon: "FlaskConical",
  },
  {
    step: "3",
    title: "Collect or check your report",
    description: "Pick up your report at the center, or reach out by phone once it's ready.",
    icon: "FileCheck2",
  },
];

export const valueProps = [
  {
    title: "Specialist pathologist-led",
    description: "Every case benefits from the direct oversight of our Chief Consultant, Prof. Dr. Mohammad Golam Mostafa.",
    icon: "UserRoundCheck",
  },
  {
    title: "Established since 1997",
    description: "Over 27 years of continuous service to patients and referring doctors across Dhaka.",
    icon: "ShieldCheck",
  },
  {
    title: "Advanced FNAC & frozen section capability",
    description: "CT- and ultrasound-guided FNAC plus rapid intra-operative frozen section reporting.",
    icon: "Activity",
  },
  {
    title: "Central Dhanmondi location",
    description: "Easy to reach, open six days a week from morning to late evening.",
    icon: "MapPin",
  },
];

export function buildWhatsAppLink(prefilledText?: string) {
  const base = `https://wa.me/${business.contact.whatsapp}`;
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
}

export function buildTelLink(phone: string = business.contact.primaryPhone) {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}
