import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getRelatedProjects,
  PROJECTS,
} from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { ProjectDetail } from "@/components/projects/ProjectDetail";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildProjectStructuredData } from "@/lib/structuredData";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalPath = `/projects/${project.slug}`;
  const fullUrl = `${PROFILE.siteUrl.replace(/\/$/, "")}${canonicalPath}`;

  return {
    title: project.title,
    description: project.shortDescription,
    keywords: [project.title, project.category, ...project.technologies],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${project.title} — Case Study | ${PROFILE.name}`,
      description: project.shortDescription,
      url: fullUrl,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${PROFILE.name}`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(project);
  const structuredData = buildProjectStructuredData(project);

  return (
    <>
      <JsonLd data={structuredData} />
      <ProjectDetail project={project} relatedProjects={relatedProjects} />
    </>
  );
}
