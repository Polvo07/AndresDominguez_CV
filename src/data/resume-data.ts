import type { ResumeData } from "@/lib/types";
import avatar from "./avatar.jpg";

export const RESUME_DATA: ResumeData = {
  name: "Andrés Felipe Domínguez Pallares",
  location: "Bogotá, Colombia, UTC-5",
  locationLink: "https://www.google.com/maps/place/Bogotá",
  about: "Software Development, Data Analysis, and Cybersecurity.",
  summary:
    "Multimedia Engineering student in my 10th semester, graduating in February 2027. Technology intern at Fundación La Mecedora de Darwin. I build reproducible data pipelines, attack detection tools, and websites, and I measure every result against verifiable data. Speaker at the 9th Leadership Camp for International Education in Toronto.",
  avatar,
  // Change this to the final address once the site is deployed (Vercel or custom domain).
  siteUrl: "https://andres-dominguez-cv.vercel.app",
  contact: {
    email: "andresfdominguezp@outlook.com",
    // Left empty on purpose: a public page exposes the number to scrapers. Add it if you want it shown.
    tel: "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/Polvo07",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/andres-dominguez-4877a51b8/",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "Universidad Simón Bolívar",
      degree: "Bachelor's degree in Multimedia Engineering, 10th semester",
      start: "2021",
      end: "2027",
    },
  ],
  work: [
    {
      company: "Fundación La Mecedora de Darwin",
      link: "https://lamecedoradedarwin.com",
      badges: ["Remote", "WordPress", "Figma", "Security"],
      title: "Technology Intern",
      start: "2026",
      end: null,
      description:
        "Professional internship at a science outreach foundation, covering its website and information security.",
      highlights: [
        "Redesign the foundation's website on WordPress, hosted on Hostinger, from Figma wireframes based on the brand manual, with donation, merchandise payment, and team profile sections",
        "Delivered documentation of the previous website's diagnosis and the architecture proposal for the new site",
        "Advise the foundation on information security and implement the agreed controls",
      ],
    },
    {
      company: "Leadership Camp for International Education",
      link: "https://www.utoronto.ca",
      badges: ["Toronto", "Bilingual"],
      title: "Speaker, 9th edition",
      start: "2026",
      end: "2026",
      description:
        "Presented a bilingual talk on collaboration with Universidad Simón Bolívar at the University of Toronto. Organized by Alianza Colombo Búlgara (CACE) and Vital Dignity Academy.",
    },
  ],
  certifications: [
    {
      name: "Network Security Foundation",
      issuer: "Palo Alto Networks",
      date: "2026",
      detail: "Digital badge: network and cloud security, SecOps, SASE",
    },
    {
      name: "Professional Ethics Course, 48 hours",
      issuer: "Colombian National Council of Engineering (COPNIA)",
      date: "Aug 2026",
    },
    {
      name: "Advanced Program in Good Practices in International Education, 40 hours",
      issuer: "Doctrina Qualitas and Vital Dignity Academy",
      date: "Aug 2026",
      detail: "2 ECTS credits. Registration DQ-2026108202616",
    },
    {
      name: "English C1",
      issuer: "EF SET",
      date: "2026",
    },
    {
      name: "English Course, six levels, 720 hours",
      issuer: "Universidad del Atlántico (CLE)",
      date: "Nov 2025",
    },
  ],
  skills: [
    "Python",
    "SQL",
    "Java",
    "C#",
    "JavaScript",
    "PHP",
    "Dart (Flutter)",
    "Power BI (DAX)",
    "Dimensional Modeling",
    "MySQL",
    "React",
    "HTML/CSS",
    "WordPress",
    "Git/GitHub",
    "Linux",
    "Figma",
    "Adobe XD",
    "Photoshop",
    "Unity",
    "Vuforia",
    "Vulnerability Management",
    "Network & Cloud Security",
    "SecOps",
    "Spanish (native)",
    "English C1",
  ],
  preview: {
    role: "Multimedia Engineering Student",
    tagline: "Software, data and cybersecurity, measured against real data.",
  },
  projects: [
    {
      title: "Colombian Public Spending on Technology",
      techStack: ["Python", "pandas", "Power BI", "SECOP II API"],
      description:
        "Pipeline over 3.5M public contracts with 35 offline tests and a Power BI report validated against Python. 49.3% of COP 25.8T in technology is awarded by direct contracting",
      link: "https://github.com/Polvo07/secop-ti-analytics",
    },
    {
      title: "Web Server Attack Detection",
      techStack: ["Python", "Linux"],
      description:
        "Detects brute force, scanning, SQL injection, and anomalous volume. 90.9% precision and 83.3% recall on 18,491 labeled requests",
      link: "https://github.com/Polvo07/deteccion-logs",
    },
    {
      title: "CVSS vs. Real-World Exploitation",
      techStack: ["Python", "NVD", "EPSS", "CISA KEV"],
      description:
        "166,776 vulnerabilities merged across three datasets. Only 1.57% of critical-rated ones are exploited; 59.9% of exploited ones are not critical",
      link: "https://github.com/Polvo07/cvss-vs-realidad",
    },
    {
      title: "Audacia AR",
      techStack: ["Unity", "C#", "Vuforia"],
      description:
        "Capstone Android app that recognizes five physical machines with Vuforia Model Targets and plays a narration over each",
      link: "https://github.com/Polvo07/Proyect-AudaciaAR",
    },
    {
      title: "2D CatQuest",
      techStack: ["Unity", "C#"],
      description:
        "2D platformer with enemy patrols, projectiles, and ground-checked jumping",
      link: "https://github.com/Polvo07/2D_CatQuest",
    },
    {
      title: "CatWiki",
      techStack: ["HTML", "CSS", "JavaScript"],
      description:
        "Wikipedia-style reference site in plain HTML and CSS, live on GitHub Pages",
      link: "https://polvo07.github.io/CatWiki/",
    },
  ],
};

export const SECTION_TITLES = {
  summary: "About",
  work: "Experience",
  education: "Education",
  certifications: "Certifications",
  skills: "Skills",
  projects: "Projects",
} satisfies Partial<Record<keyof ResumeData, string>>;
