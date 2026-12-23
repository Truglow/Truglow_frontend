export interface DoctorProfile {
  slug: string
  name: string
  shortCtaName: string
  image: string
  qualifications: string
  specialization: string
  categoryLabel: string
  experience: string
  languages?: string
  consultsAt?: string
  expertise: string[]
  description: string
  education?: string[]
}

export interface ConcernRecommendation {
  concern: string
  doctorSlugs: string[]
}

export const doctors: DoctorProfile[] = [
  {
    slug: "dr-vijay-bhattipolu",
    name: "Dr. Vijay Bhattipolu",
    shortCtaName: "Dr. Vijay",
    image: "/doctor-vijay.webp",
    qualifications: "MBBS, DNB (General Surgery), MCh (Plastic & Cosmetic Surgery)",
    specialization: "Plastic & Cosmetic Surgeon",
    categoryLabel: "Plastic & Cosmetic Surgery",
    experience: "Fellowship in Aesthetic Surgery (Vienna, Austria)",
    expertise: [
      "Advanced Hair Restoration Treatments",
      "Cosmetic Facial Surgery & Rhinoplasty",
      "Cosmetic Eyelid Surgery",
      "Chin Correction Surgery",
      "Cosmetic Breast Surgery & Tummy Tuck",
      "Personalized Anti-Ageing Treatments",
    ],
    description:
      "Dr. Vijay Bhattipolu is a highly accomplished plastic and cosmetic surgeon with advanced training from Madras Medical College and a prestigious Fellowship in Aesthetic Surgery from Vienna, Austria. With expertise spanning facial aesthetics, body contouring, and reconstructive procedures, Dr. Vijay combines surgical precision with an artistic approach to deliver natural-looking, transformative results that enhance patient confidence and well-being.",
    education: [
      "MBBS, DNB (General Surgery)",
      "MCh Plastic & Cosmetic Surgery (Madras Medical College)",
      "FAS (Fellowship in Aesthetic Surgery) Vienna, Austria",
    ],
  },
  {
    slug: "dr-vyshali-reddy",
    name: "Dr. Vyshali Reddy",
    shortCtaName: "Dr. Vyshali",
    image: "/doctor-vyshali.webp",
    qualifications: "MD DVL",
    specialization: "Consultant Dermatologist",
    categoryLabel: "Clinical & Aesthetic Dermatology",
    experience: "Expert in Clinical & Aesthetic Dermatology",
    expertise: [
      "Clinical Dermatology & Skin Care",
      "Aesthetic Dermatology Treatments",
      "Laser Skin Procedures",
      "Anti-Ageing & Rejuvenation Therapies",
      "Skin Disease Diagnosis & Management",
    ],
    description:
      "Dr. Vyshali Reddy is a dedicated consultant dermatologist with expertise in both clinical and aesthetic dermatology. With her MD DVL qualification, she brings comprehensive knowledge of skin health, offering personalized treatment plans that address a wide range of dermatological concerns with precision and care.",
  },
  {
    slug: "dr-pranay-reddy",
    name: "Dr. Pranay Reddy",
    shortCtaName: "Dr. Pranay",
    image: "/doctor-pranay.webp",
    qualifications: "MBBS, MD (Dermatology, Venereology and Leprosy)",
    specialization: "Dermatologist & Hair Transplant Surgeon",
    categoryLabel: "Dermatology & Hair Restoration",
    experience: "Specialized Training from K S Hegde Medical Academy, Mangalore",
    languages: "English, Telugu, Hindi, Kannada",
    expertise: [
      "Advanced Hair Restoration & PRP Treatments",
      "Skin Biopsy & Electrocautery Procedures",
      "Radiofrequency & Laser Treatments",
      "Pattern Hair Loss & Facial Hypermelanosis",
      "Clinical Dermatology & Patient Care",
    ],
    description:
      "Dr. Pranay Reddy is a highly skilled dermatologist with exceptional clinical knowledge and expertise in advanced dermatological procedures. Fluent in English, Telugu, Hindi, and Kannada, he is committed to providing optimal patient care through continuous professional development and staying updated with recent advances in dermatology.",
  },
  {
    slug: "dr-anusha-vadlapatla",
    name: "Dr. Anusha Vadlapatla",
    shortCtaName: "Dr. Anusha",
    image: "/doctor-anusha.webp",
    qualifications: "MDS (Oral & Maxillofacial Surgery)",
    specialization: "Maxillofacial Surgeon",
    categoryLabel: "Oral & Maxillofacial Surgery",
    experience: "Specialist in Facial Surgery & Reconstruction",
    expertise: [
      "Oral & Maxillofacial Surgery",
      "Facial Trauma & Reconstruction",
      "Jaw Correction Surgery",
      "Dental Implant Surgery",
      "TMJ Disorder Management",
      "Hair Transplant Surgeon",
      "Botox & Fillers",
      "Skin Resurfacing Procedures",
      "Rhinoplasty",
      "Dermal Fillers",
    ],
    description:
      "Dr. Anusha Vadlapatla is a skilled maxillofacial surgeon with an MDS in Oral & Maxillofacial Surgery. She specializes in complex facial surgical procedures, combining clinical precision with a patient-centered approach to deliver outstanding results in facial reconstruction and aesthetic enhancement.",
  },
]

const DOCTORS_PAGE_SLUGS = [
  "dr-vijay-bhattipolu",
  "dr-pranay-reddy",
  "dr-vyshali-reddy",
  "dr-anusha-vadlapatla",
] as const

export const doctorsOrderedForDirectory: DoctorProfile[] = DOCTORS_PAGE_SLUGS.map(
  (slug) => doctors.find((doctor) => doctor.slug === slug)!
)

export const concernRecommendations: ConcernRecommendation[] = [
  {
    concern: "Hair fall & thinning",
    doctorSlugs: ["dr-pranay-reddy"],
  },
  {
    concern: "Hair transplant",
    doctorSlugs: ["dr-pranay-reddy", "dr-vijay-bhattipolu"],
  },
  {
    concern: "Acne, scars & skin conditions",
    doctorSlugs: ["dr-vyshali-reddy", "dr-pranay-reddy"],
  },
  {
    concern: "Pigmentation & dull skin",
    doctorSlugs: ["dr-vyshali-reddy", "dr-pranay-reddy"],
  },
  {
    concern: "Laser treatments",
    doctorSlugs: ["dr-vyshali-reddy", "dr-pranay-reddy"],
  },
  {
    concern: "Botox, fillers & anti-ageing",
    doctorSlugs: [
      "dr-vyshali-reddy",
      "dr-vijay-bhattipolu",
      "dr-anusha-vadlapatla",
    ],
  },
  {
    concern: "Nose, eyelid, chin & body surgery",
    doctorSlugs: ["dr-vijay-bhattipolu"],
  },
  {
    concern: "Jaw, facial injury, TMJ & implants",
    doctorSlugs: ["dr-anusha-vadlapatla"],
  },
]
