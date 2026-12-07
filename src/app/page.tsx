import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { GitHubSection } from "@/components/sections/GitHubSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { Education } from "@/components/sections/Education";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomeStructuredData } from "@/lib/structuredData";
import { PROFILE } from "@/data/profile";

export const metadata: Metadata = {
  title: `${PROFILE.name} | Data Engineer | Data Platform & AI`,
  description:
    "Portfolio of Qazi Noman Alam, a Data Engineer specializing in PySpark, Databricks, Delta Lake, Kafka, AWS, Azure, data platforms, and AI-powered engineering solutions.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const structuredData = buildHomeStructuredData();

  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <Highlights />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <GitHubSection />
      <ResumeSection />
      <Education />
      <Certifications />
      <Contact />
    </>
  );
}
