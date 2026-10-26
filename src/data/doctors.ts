export type Doctor = {
  slug: string;
  name: string;
  role: string;
  image: string;
  cardImage?: string;
  languages: string[];
  education: string[];
  certifications: string[];
  bio: string;
  experience: { years: string; title: string; org: string; details?: string }[];
  expertise: string[];
  interests: string[];
  memberships: string[];
};

export const doctors: Doctor[] = [
  {
    slug: "mohamed-mhiri",
    name: "Dr. Mohamed Mhiri",
    role: "Co-Founder, Hair Transplant Surgeon",
    image: "/figma/doctor-mhiri.png",
    cardImage: "/figma/doctor-mhiri.png",
    languages: ["English", "German"],
    education: [
      "Hacettepe University Faculty of Medicine – Medical Doctor",
      "Anadolu University – Healthcare Services Management Undergraduate Program",
    ],
    certifications: [
      "Ministry of Health Approved Aesthetic and Cosmetic Applications Certificate",
      "Hair Transplant Practitioner Certificate",
      "Occupational Health Physician Certificate",
    ],
    bio: "Dr. Mohamed Mhiri completed his medical education at Hacettepe University Faculty of Medicine and holds an undergraduate degree in healthcare services management from Anadolu University. With many years of experience in the healthcare sector, he has shaped his career primarily around hair transplantation, aesthetic medicine, and health tourism. He has performed more than 5,000 hair transplant procedures to date, drawing on this extensive clinical experience in his ongoing work. As one of the co-founders of Misk Hair Clinics (since 2018), he continues his work in hair restoration at the clinic.",
    experience: [
      {
        years: "2011",
        title: "Chief Physician, Emergency Department",
        org: "Beykent Poyrazköy State Hospital",
      },
      {
        years: "2011–2013",
        title: "Physician",
        org: "Acıbadem Mobile Health Services",
      },
      {
        years: "2013–2016",
        title: "Physician / Deputy Chief Physician",
        org: "Medicana Health Group",
        details:
          "Director of International Patient Center and Director of International Patients Group. During this period he gained extensive experience in international patient management, operational planning, health tourism, and medical process optimization.",
      },
      {
        years: "2016–Present",
        title: "Co-Founder / Medical Director / Hair Transplant Surgeon / Medical Aesthetics",
        org: "Misk Hair Clinics",
      },
    ],
    expertise: [
      "Sapphire FUE Hair Transplant",
      "Micro motor graft extraction",
      "Donor Area Analysis",
      "Natural Hairline Design",
      "Hair Restoration",
      "Medical Aesthetics",
      "True™ Philosophy methodology",
    ],
    interests: [
      "Donor Area Efficiency",
      "Golden Ratio in Aesthetic Anatomy",
      "Surgical Planning",
      "Current Techniques in Hair Restoration",
    ],
    memberships: [
      "IASHRS / ISHRS Founder",
      "World FUE Institute",
      "FUE EUROPE Hair Transplant Society",
    ],
  },
  {
    slug: "mahdi-souki",
    name: "Dr. Mahdi Souki",
    role: "Co-Founder, Hair Transplant Surgeon",
    image: "/figma/doctor-mahdi.png",
    languages: ["English", "French", "Arabic"],
    education: ["Faculty of Medicine – Medical Doctor"],
    certifications: ["Hair Transplant Practitioner Certificate"],
    bio: "Dr. Mahdi Souki is co-founder of Misk Hair Clinics and a hair transplant surgeon focused on natural hairline design, Sapphire FUE, and DHI. He works alongside the medical team in Sousse to plan graft strategy around each patient's donor capacity and long-term pattern of loss.",
    experience: [
      {
        years: "2018–Present",
        title: "Co-Founder / Hair Transplant Surgeon",
        org: "Misk Hair Clinics",
      },
    ],
    expertise: ["Sapphire FUE", "DHI", "Hairline Design", "Facial Hair Transplant"],
    interests: ["Natural density planning", "International patient care"],
    memberships: ["World FUE Institute"],
  },
  {
    slug: "omar-mechi",
    name: "Dr. Omar Mechi",
    role: "Hair Transplant Surgeon",
    image: "/figma/doctor-omar.png",
    languages: ["English", "Arabic"],
    education: ["Faculty of Medicine – Medical Doctor"],
    certifications: ["Hair Transplant Practitioner Certificate"],
    bio: "Dr. Omar Mechi is a hair transplant surgeon at Misk Hair Clinics. He focuses on Sapphire FUE and DHI procedures, donor management, and post-operative follow-up for international patients.",
    experience: [
      {
        years: "Present",
        title: "Hair Transplant Surgeon",
        org: "Misk Hair Clinics",
      },
    ],
    expertise: ["Sapphire FUE", "DHI", "Crown restoration"],
    interests: ["Graft survival", "Aftercare protocols"],
    memberships: [],
  },
  {
    slug: "ali-othman",
    name: "Dr. Ali Othman",
    role: "Hair Transplant Surgeon",
    image: "/figma/doctor-ali.png",
    languages: ["English", "Arabic", "French"],
    education: ["Faculty of Medicine – Medical Doctor"],
    certifications: ["Hair Transplant Practitioner Certificate"],
    bio: "Dr. Ali Othman performs hair transplant surgery at Misk Hair Clinics, with particular attention to hairline aesthetics, density planning, and comfortable local anaesthesia protocols.",
    experience: [
      {
        years: "Present",
        title: "Hair Transplant Surgeon",
        org: "Misk Hair Clinics",
      },
    ],
    expertise: ["FUE", "Hairline design", "Needle-free anaesthesia"],
    interests: ["Patient comfort", "Natural results"],
    memberships: [],
  },
  {
    slug: "fakhri-dhouibi",
    name: "Dr. Fakhri Dhouibi",
    role: "Hair Transplant Surgeon",
    image: "/figma/doctor-fakhri.png",
    cardImage: "/figma/doctor-fakhri.png",
    languages: ["English", "Arabic", "French"],
    education: ["Faculty of Medicine – Medical Doctor"],
    certifications: ["Hair Transplant Practitioner Certificate"],
    bio: "Dr. Fakhri Dhouibi is a hair transplant surgeon at Misk Hair Clinics. He supports full hairline rebuilds, crown work, and combined facial hair procedures under the clinic's True™ Philosophy.",
    experience: [
      {
        years: "Present",
        title: "Hair Transplant Surgeon",
        org: "Misk Hair Clinics",
      },
    ],
    expertise: ["Sapphire FUE", "Beard transplant", "Crown coverage"],
    interests: ["True™ Philosophy", "Density mapping"],
    memberships: [],
  },
];
