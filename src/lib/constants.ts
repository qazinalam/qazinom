import type { ProjectCategory } from "@/types/project";

export const NAV_SECTIONS = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/#about" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export const PROJECT_FILTER_CATEGORIES: Array<"All Projects" | ProjectCategory> = [
  "All Projects",
  "Data Engineering",
  "Data Platform",
  "Streaming & CDC",
  "AI & Machine Learning",
  "Observability",
  "Query Engines",
];
