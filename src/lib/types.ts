import type { StaticImageData } from "next/image";

export type SocialIcon = "github" | "linkedin";

export interface SocialLink {
  name: string;
  url: string;
  icon: SocialIcon;
}

export interface WorkEntry {
  company: string;
  link: string;
  badges: string[];
  title: string;
  start: string;
  end: string | null;
  description: string;
  highlights?: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  start: string;
  end: string | null;
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  date: string;
  detail?: string;
}

export interface Project {
  title: string;
  techStack: string[];
  description: string;
  link?: string;
}

export interface PreviewCard {
  /** Small line above the name on the link preview image. */
  role: string;
  /** One short sentence under the name. */
  tagline: string;
}

export interface ResumeData {
  name: string;
  location: string;
  locationLink: string;
  about: string;
  summary: string;
  avatar: StaticImageData;
  siteUrl: string;
  personalWebsiteUrl?: string;
  contact: {
    email: string;
    tel: string;
    social: SocialLink[];
  };
  education: EducationEntry[];
  work: WorkEntry[];
  certifications: CertificationEntry[];
  skills: string[];
  projects: Project[];
  preview?: PreviewCard;
}
