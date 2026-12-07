export type ProjectStatus = "Published" | "Draft" | "In Development";

export type ProjectSource = "Resume" | "Previous Project History" | "GitHub";

export type VerificationStatus = "Verified";

export type ProjectCategory =
  | "Data Engineering"
  | "Data Platform"
  | "Streaming & CDC"
  | "AI & Machine Learning"
  | "Observability"
  | "Query Engines";

export interface ProjectArchitectureSpec {
  title: string;
  summary: string;
  dataFlow: string[];
  mermaidDiagram: string;
  isConceptual?: boolean;
}

export interface ProjectImplementationStep {
  title: string;
  details: string;
  codeSnippet?: {
    language: string;
    label: string;
    code: string;
  };
}

export interface ProjectOutcomesSpec {
  verified: boolean;
  note: string;
  items: string[];
}

export interface InteractivePipelineStage {
  id: string;
  label: string;
  role: string;
  tooltip: string;
  description: string;
  input: string;
  output: string;
}

export interface InteractivePipelineSpec {
  title: string;
  isIllustrative: boolean;
  stages: InteractivePipelineStage[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  category: ProjectCategory;
  additionalCategories?: ProjectCategory[];
  projectType:
    | "Resume-Backed Professional Work"
    | "Resume-Backed Personal / Applied ML"
    | "Previous Technical Work";
  technologies: string[];
  features: string[];
  status: ProjectStatus;
  source: ProjectSource;
  verificationStatus: VerificationStatus;
  featured: boolean;
  problem?: string;
  objectives?: string[];
  architecture?: ProjectArchitectureSpec;
  implementation?: ProjectImplementationStep[];
  challenges?: string[];
  solutions?: string[];
  outcomes?: ProjectOutcomesSpec;
  lessonsLearned?: string[];
  interactivePipeline?: InteractivePipelineSpec;
  githubUrl: string | null;
  demoUrl: string | null;
  relatedProjects: string[];
}
