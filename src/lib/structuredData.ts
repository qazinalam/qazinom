import { PROFILE } from "@/data/profile";
import { EXPERIENCE_LIST } from "@/data/experience";
import { EDUCATION_LIST } from "@/data/education";
import { CERTIFICATIONS_LIST } from "@/data/certifications";
import type { Project } from "@/types/project";

export function buildHomeStructuredData() {
  const baseUrl = PROFILE.siteUrl.replace(/\/$/, "");
  const currentOrg = EXPERIENCE_LIST[0]?.company ?? "Cogrion";
  const education = EDUCATION_LIST[0];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: `${PROFILE.name} — Portfolio`,
        description:
          "Portfolio of Qazi Noman Alam, a Data Engineer specializing in PySpark, Databricks, Delta Lake, Kafka, AWS, Azure, data platforms, and AI-powered engineering solutions.",
        inLanguage: "en-US",
      },
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: PROFILE.name,
        jobTitle: PROFILE.primaryDesignation,
        description: PROFILE.summary,
        url: baseUrl,
        sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
        worksFor: {
          "@type": "Organization",
          name: currentOrg,
        },
        ...(education
          ? {
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: education.institution,
              },
            }
          : {}),
        knowsAbout: [
          "Data Engineering",
          "PySpark",
          "Apache Spark",
          "Databricks",
          "Delta Lake",
          "Apache Kafka",
          "Apache Airflow",
          "AWS",
          "Azure Databricks",
          "Snowflake",
          "Distributed Systems",
        ],
        hasCredential: CERTIFICATIONS_LIST.map((cert) => ({
          "@type": "EducationalOccupationalCredential",
          name: cert.title,
          recognizedBy: {
            "@type": "Organization",
            name: cert.issuer,
          },
        })),
      },
      {
        "@type": "ProfilePage",
        "@id": `${baseUrl}/#profilepage`,
        url: baseUrl,
        name: `${PROFILE.name} | Data Engineer | Data Platform & AI`,
        mainEntity: {
          "@id": `${baseUrl}/#person`,
        },
      },
    ],
  };
}

export function buildProjectStructuredData(project: Project) {
  const baseUrl = PROFILE.siteUrl.replace(/\/$/, "");
  const pageUrl = `${baseUrl}/projects/${project.slug}`;

  if (project.githubUrl) {
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareSourceCode",
      name: project.title,
      description: project.shortDescription,
      url: pageUrl,
      codeRepository: project.githubUrl,
      programmingLanguage: project.technologies,
      author: {
        "@type": "Person",
        name: PROFILE.name,
        url: baseUrl,
      },
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.shortDescription,
    url: pageUrl,
    keywords: [project.category, ...project.technologies].join(", "),
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: baseUrl,
    },
  };
}
