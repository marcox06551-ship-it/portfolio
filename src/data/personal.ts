import { withBase } from "@/lib/paths";

export type NavLink = {
  label: string;
  href: string;
  id: string;
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Qualification", href: "#qualification", id: "qualification" },
  { label: "Contact", href: "#contact", id: "contact" },
];

/**
 * Core site configuration.
 * Email, LinkedIn and GitHub are the verified details. Update the resume
 * and the production URL (canonicalUrl) when they are ready.
 */
export const siteConfig = {
  name: "Anurag Thakur",
  shortName: "AT.",
  role: "AI Engineer & Software Developer",
  badge: "AI Engineer & Data Operations",
  location: "Himachal Pradesh, India",
  availability: "Open to internships, collaborations and learning opportunities",
  canonicalUrl: "https://marcox06551-ship-it.github.io/portfolio/",
  email: "ianuragthakur001@gmail.com",
  linkedin: "https://www.linkedin.com/in/anurag-thakur-87831237a/",
  github: "https://github.com/marcox06551-ship-it",
  resume: {
    href: withBase("/resume/Anurag_Thakur_Resume.pdf"),
    fileName: "Anurag_Thakur_Resume.pdf",
  },
} as const;

export const aboutParagraphs = [
  "I'm an aspiring AI Engineer and Software Developer currently pursuing a Bachelor of Computer Applications at Vallabh Government College.",
  "My interests include AI engineering, software development, cybersecurity and practical automation.",
  "I enjoy turning ideas into useful technical solutions, exploring new technologies and building projects that solve real problems.",
  "Alongside my development work, I'm undertaking Data Annotation training at IIT Mandi iHub and HCi Foundation, developing practical experience with structured data labeling, annotation guidelines and quality assurance.",
];

export const personalFacts = [
  { label: "Name", value: "Anurag Thakur" },
  { label: "Location", value: "Himachal Pradesh, India" },
  { label: "Education", value: "BCA" },
  { label: "Professional interests", value: "AI Engineering, Software Development, Cybersecurity" },
];

export type QualificationEntry = {
  title: string;
  institution: string;
  meta: string;
  points: string[];
};

export const qualifications: QualificationEntry[] = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Vallabh Government College, Mandi",
    meta: "Second Year, Third Semester · Affiliated with Sardar Patel University, Mandi",
    points: [],
  },
  {
    title: "12th — Senior Secondary",
    institution: "HP Board (HPBOSE)",
    meta: "Arts with Computer Science · 78%",
    points: [],
  },
  {
    title: "10th — Matriculation",
    institution: "HP Board (HPBOSE)",
    meta: "80%",
    points: [],
  },
  {
    title: "Data Annotation Certification Course",
    institution: "IIT Mandi iHub and HCi Foundation",
    meta: "December 2026 – Present",
    points: [
      "Structured data labeling.",
      "CVAT and Label Studio.",
      "Annotation guidelines.",
      "Quality assurance validation.",
    ],
  },
];

export type Certification = {
  name: string;
  provider: string;
  date: string;
  /** Path under public/. Replace the image at this path with the real certificate scan. */
  image: string;
  imageAlt: string;
};

export const certifications: Certification[] = [
  {
    name: "Professional Networking for Career Growth",
    provider: "HP LIFE",
    date: "April 2026",
    image: withBase("/images/certificates/hp-life-professional-networking.png"),
    imageAlt: "HP LIFE certificate for Professional Networking for Career Growth",
  },
  {
    name: "Critical Thinking in the AI Era",
    provider: "HP LIFE",
    date: "March 2026",
    image: withBase("/images/certificates/hp-life-critical-thinking-ai-era.png"),
    imageAlt: "HP LIFE certificate for Critical Thinking in the AI Era",
  },
  {
    name: "Tata Cybersecurity Analyst Job Simulation",
    provider: "Forage",
    date: "July 2026",
    image: withBase("/images/certificates/tata-cybersecurity-forage.png"),
    imageAlt: "Forage certificate for the Tata Cybersecurity Analyst Job Simulation",
  },
];
