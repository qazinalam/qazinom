export type {
  Project,
  ProjectArchitectureSpec,
  ProjectCategory,
  ProjectImplementationStep,
  ProjectOutcomesSpec,
  ProjectSource,
  ProjectStatus,
  VerificationStatus,
} from "@/types/project";

export interface SocialLinkItem {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  handle: string;
}

export interface ProfileData {
  brandName: string;
  monogram: string;
  name: string;
  primaryDesignation: string;
  brandPositioning: string;
  heroTagline: string;
  heroHeading: string;
  heroSupportingText: string;
  headline: string;
  summary: string;
  experienceYears: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumeUrl: string;
  siteUrl: string;
}

export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  source: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  designation: string;
  period: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  source: "Latest Data Engineer Resume";
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
  source: string;
}

export interface EducationEntry {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
}
