import type { HighlightMetric, ProfileData, SocialLinkItem } from "@/types/portfolio";

export const PROFILE: ProfileData = {
  brandName: "NOMAN.",
  monogram: "NA",
  name: "Qazi Noman Alam",
  primaryDesignation: "Data Engineer",
  brandPositioning: "Data Engineer | Data Platform Engineer | AI & Distributed Systems",
  heroTagline: "DATA ENGINEER | CLOUD | DISTRIBUTED SYSTEMS",
  heroHeading: "Engineering Scalable Data Platforms & Intelligent Systems.",
  heroSupportingText:
    "I build reliable data pipelines, distributed processing systems and cloud-native data platforms that turn complex data into dependable engineering solutions.",
  headline:
    "Engineering Scalable Data Platforms, Distributed Systems & Intelligent Applications.",
  summary:
    "Data Engineer with 2.5+ years of experience designing and building scalable ETL/ELT pipelines, batch and real-time ingestion systems, cloud-based data platforms and distributed data processing solutions. Experienced in Python, PySpark, Apache Spark, Databricks, Delta Lake, Kafka, AWS, Azure and Apache Airflow. Focused on building reliable data systems, optimizing workloads, improving pipeline performance and developing production-grade engineering solutions.",
  experienceYears: "2.5+ Years",
  location: "India",
  email: "qazinalam@gmail.com",
  linkedinUrl: "https://linkedin.com/in/qazinalam",
  githubUrl: "https://github.com/qazinalam",
  resumeUrl: "/resume/Qazi-Noman-Alam-Data-Engineer.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://noman-portfolio.vercel.app",
};

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "github",
    label: "GitHub",
    href: PROFILE.githubUrl,
    handle: "github.com/qazinalam",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: PROFILE.linkedinUrl,
    handle: "linkedin.com/in/qazinalam",
  },
  {
    id: "email",
    label: "Email",
    href: `mailto:${PROFILE.email}`,
    handle: PROFILE.email,
  },
];

export const ENGINEERING_HIGHLIGHTS: HighlightMetric[] = [
  {
    id: "experience",
    value: "2.5+",
    label: "Years of Experience",
    context: "Production Data & Platform Engineering",
    source: "Latest Data Engineer Resume",
  },
  {
    id: "pipelines",
    value: "15+",
    label: "Production Pipelines",
    context: "Managed Databricks & orchestrated workflows",
    source: "Okoders Resume Record",
  },
  {
    id: "daily-volume",
    value: "50GB+",
    label: "Daily Data Processed",
    context: "Batch & streaming Medallion lakehouse ingestion",
    source: "Okoders Resume Record",
  },
  {
    id: "sla",
    value: "99%",
    label: "Pipeline SLA",
    context: "Supported production reliability & recovery",
    source: "Okoders Resume Record",
  },
  {
    id: "warehouse",
    value: "2TB+",
    label: "Data Warehouse",
    context: "Curated analytical datasets & warehouse scale",
    source: "Resume Engineering Highlights",
  },
];

export const ABOUT_PILLARS = [
  {
    id: "data-engineering",
    title: "Data Engineering",
    description:
      "Designing production ETL/ELT workflows, batch and real-time ingestion pipelines, Medallion (Bronze/Silver/Gold) lakehouse architectures, SCD Type 2 merging, source-to-target reconciliation, and automated data quality validation.",
    focusTags: ["PySpark", "Delta Lake", "Databricks", "SQL", "SCD Type 2"],
  },
  {
    id: "cloud-distributed",
    title: "Cloud & Distributed Systems",
    description:
      "Operating distributed Apache Spark workloads, Spark Structured Streaming with Kafka, AWS S3 & EMR pipelines, Azure Databricks with Unity Catalog migrations, Airflow orchestration, and Docker/Kubernetes deployments.",
    focusTags: ["Apache Spark", "Kafka", "AWS & Azure", "Airflow", "Docker / K8s"],
  },
  {
    id: "ai-innovation",
    title: "AI & Engineering Innovation",
    description:
      "Applying Python, DuckDB, FastAPI, feature engineering, predictive modeling, embeddings, and vector retrieval systems to build intelligent applications, market intelligence platforms, and platform observability tooling.",
    focusTags: ["Python", "Scikit-learn", "FastAPI", "Embeddings", "Vector DBs"],
  },
] as const;
