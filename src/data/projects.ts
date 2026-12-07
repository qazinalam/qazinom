import type { Project } from "@/types/project";

export const PROJECTS: Project[] = [
  // =========================================================================
  // RESUME-BACKED PROJECTS (VERIFIED)
  // =========================================================================
  {
    id: "proj-01",
    slug: "data-quality-engine",
    title: "Data Quality Engine",
    shortDescription:
      "Metadata-driven data-quality framework automating validation rules, scoring, and audit logging across large datasets and Delta tables.",
    overview:
      "A metadata-driven data-quality framework built to standardize automated validation across large analytical datasets and Delta Lake tables. Rule definitions, thresholds, and severities are externalized from pipeline code so engineering teams can enforce completeness, uniqueness, freshness, regex, and custom SQL checks consistently.",
    category: "Data Engineering",
    additionalCategories: ["Data Platform", "Observability"],
    projectType: "Resume-Backed Professional Work",
    technologies: [
      "PySpark",
      "Delta Lake",
      "Great Expectations",
      "Apache Airflow",
      "Docker",
      "Kubernetes",
      "AWS ECR",
    ],
    features: [
      "Metadata-driven validation rule configuration across tables and columns",
      "Completeness validation, uniqueness checks, and freshness checks",
      "Regex pattern validation and custom SQL quality rules",
      "Configurable pass/warn/fail thresholds and severity levels",
      "Automated quality scoring with rule-level and table-level metrics",
      "Delta Lake audit log persistence orchestrated via Airflow on Kubernetes",
    ],
    status: "Published",
    source: "Resume",
    verificationStatus: "Verified",
    featured: true,
    problem:
      "Ad-hoc validation scripts embedded inside individual ETL notebooks were difficult to maintain, lacked consistent severity thresholds, and provided no centralized audit trail of rule-level or table-level data quality over time.",
    objectives: [
      "Decouple validation rules and thresholds from pipeline transformation logic using metadata configuration.",
      "Support core dimensions (completeness, uniqueness, freshness, regex) alongside custom SQL assertions.",
      "Persist structured rule-level and table-level quality metrics to Delta Lake for auditability.",
      "Package execution in Docker containers pushed to AWS ECR and orchestrated via Airflow and Kubernetes.",
    ],
    architecture: {
      title: "Metadata-Driven Validation & Audit Architecture",
      summary:
        "Airflow triggers containerized PySpark and Great Expectations validation jobs on Kubernetes, writing rule-level scores and audit records into Delta Lake.",
      dataFlow: [
        "Target Delta tables and metadata rule specifications",
        "Containerized PySpark + Great Expectations rule evaluator (Kubernetes / AWS ECR)",
        "Threshold, severity, and quality-score aggregation",
        "Rule-level & table-level metrics persisted to Delta Lake audit tables",
        "Airflow orchestration status and downstream pipeline gating",
      ],
      mermaidDiagram: `flowchart LR
  A["Delta Tables & Rule Metadata"] --> B["PySpark + Great Expectations"]
  B --> C["Completeness / Uniqueness / Freshness / SQL Rules"]
  C --> D["Severity & Threshold Gate"]
  D --> E["Quality Scoring & Audit Logs (Delta Lake)"]
  F["Airflow + Kubernetes + AWS ECR"] -. Orchestrates .-> B`,
    },
    implementation: [
      {
        title: "Declarative Rule & Threshold Evaluation",
        details:
          "Combined PySpark checks and Great Expectations suites driven by configurable rule metadata specifying column targets, regex patterns, freshness windows, custom SQL expressions, and warning vs. critical severity gates.",
      },
      {
        title: "Delta Lake Metrics & Audit Persistence",
        details:
          "Captured both granular rule-level pass/fail counts and rolled-up table-level quality scores into Delta Lake tables to support historical trend inspection and compliance auditing.",
      },
      {
        title: "Containerized Orchestration",
        details:
          "Packaged validation runners as Docker images stored in AWS ECR, scheduled and monitored through Apache Airflow DAGs executing on Kubernetes.",
      },
    ],
    challenges: [
      "Evaluating diverse validation rules (statistical expectations, regex, and arbitrary SQL) over large Delta tables without duplicating full-table scans.",
      "Distinguishing non-blocking data warnings from critical contract violations that must halt downstream loading.",
    ],
    solutions: [
      "Grouped column-level completeness, regex, and uniqueness checks into batched PySpark passes before running custom SQL assertions.",
      "Introduced explicit severity tiers and configurable percentage thresholds so pipelines can alert on warnings while failing cleanly on critical breaches.",
    ],
    outcomes: {
      verified: false,
      note: "Specific internal cluster timing or defect-reduction percentages are not publicly disclosed; architectural deliverables below reflect documented resume capabilities.",
      items: [
        "Standardized validation across Delta tables with automated rule-level and table-level quality scoring.",
        "Established repeatable containerized deployment via Docker, AWS ECR, Kubernetes, and Apache Airflow.",
      ],
    },
    lessonsLearned: [
      "Separating severity levels (warn vs. block) early prevents alert fatigue during initial onboarding of legacy datasets.",
      "Persisting rule-level audit records in Delta Lake makes root-cause analysis across pipeline runs significantly faster.",
    ],
    interactivePipeline: {
      title: "Data Quality Engine Execution Pipeline",
      isIllustrative: false,
      stages: [
        {
          id: "source-tables",
          label: "Source Datasets",
          role: "Input Tables & Rules",
          tooltip: "Delta tables paired with declarative validation rule metadata",
          description:
            "Reads target Delta Lake tables alongside externalized metadata specifying column constraints, regex rules, freshness limits, and custom SQL checks.",
          input: "Delta Lake tables + rule metadata",
          output: "Validated execution plan",
        },
        {
          id: "rule-engine",
          label: "PySpark + GE Engine",
          role: "Distributed Validation",
          tooltip: "Containerized PySpark & Great Expectations evaluation on Kubernetes",
          description:
            "Evaluates completeness, uniqueness, freshness, regex, and custom SQL rules inside Docker containers pushed to AWS ECR.",
          input: "Spark DataFrames & rule specs",
          output: "Rule-level pass/fail results",
        },
        {
          id: "scoring-gate",
          label: "Scoring & Severity",
          role: "Threshold Gate",
          tooltip: "Computes automated quality scores and applies warn/fail thresholds",
          description:
            "Aggregates rule outcomes against configurable thresholds and severity levels to produce table-level quality scores.",
          input: "Rule evaluation counts",
          output: "Quality scores & gate status",
        },
        {
          id: "delta-audit",
          label: "Delta Audit & Airflow",
          role: "Metrics & Orchestration",
          tooltip: "Persists audit logs to Delta Lake under Airflow scheduling",
          description:
            "Writes rule-level and table-level quality metrics to Delta Lake audit tables while reporting DAG status to Apache Airflow.",
          input: "Quality scores & audit records",
          output: "Auditable Delta metrics tables",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "incremental-data-lake-pipeline",
      "log-processing-monitoring-system",
      "engineering-observability-platform",
    ],
  },
  {
    id: "proj-02",
    slug: "incremental-data-lake-pipeline",
    title: "Incremental Data Lake Pipeline",
    shortDescription:
      "Production-oriented incremental Medallion lakehouse pipeline with Delta MERGE, SCD Type 2, ACID tables, and compaction.",
    overview:
      "A production-oriented incremental data lake pipeline designed on Databricks and Delta Lake to ingest structured and semi-structured datasets from cloud object storage (AWS S3 / Azure Data Lake), enforce schema and quality checks, and maintain ACID-compliant historical tables via SCD Type 2.",
    category: "Data Engineering",
    additionalCategories: ["Data Platform"],
    projectType: "Resume-Backed Professional Work",
    technologies: [
      "Databricks",
      "Delta Lake",
      "PySpark",
      "AWS S3",
      "Azure Data Lake",
    ],
    features: [
      "Incremental ingestion across structured and semi-structured cloud datasets",
      "Delta Lake MERGE operations and Slowly Changing Dimension (SCD Type 2) tracking",
      "ACID-compliant tables maintaining historical data consistency",
      "Partition pruning, Delta compaction, schema validation, and data-quality checks",
      "Analytics-ready curated tables for downstream BI and reporting",
    ],
    status: "Published",
    source: "Resume",
    verificationStatus: "Verified",
    featured: true,
    problem:
      "Full-refresh batch loads waste compute as dataset sizes grow and overwrite historical attribute changes needed for point-in-time analytical reporting.",
    objectives: [
      "Process only incremental records from AWS S3 and Azure Data Lake into Databricks Delta tables.",
      "Preserve full historical attribute state using SCD Type 2 and atomic Delta Lake MERGE statements.",
      "Maintain read performance and storage hygiene through partition pruning and Delta compaction.",
    ],
    architecture: {
      title: "Incremental Medallion Lakehouse Flow",
      summary:
        "Structured and semi-structured cloud files flow through schema validation and incremental PySpark transformations into ACID Delta Lake tables with SCD Type 2 and compaction.",
      dataFlow: [
        "AWS S3 / Azure Data Lake raw structured & semi-structured drops",
        "Incremental PySpark reader + schema validation",
        "Delta Lake MERGE & SCD Type 2 historical tracking",
        "Partition pruning & Delta compaction (OPTIMIZE / VACUUM)",
        "Analytics-ready Silver & Gold Delta tables",
      ],
      mermaidDiagram: `flowchart LR
  A["AWS S3 / Azure Data Lake"] --> B["PySpark Incremental Ingestion"]
  B --> C["Schema Validation & Quality Checks"]
  C --> D["Delta Lake MERGE & SCD Type 2"]
  D --> E["Partition Pruning & Compaction"]
  E --> F["Analytics-Ready Delta Tables"]`,
    },
    implementation: [
      {
        title: "Delta Lake MERGE & SCD Type 2",
        details:
          "Implemented idempotent PySpark Delta MERGE workflows that expire superseded dimension records and insert new effective-dated rows atomically under Delta ACID transactions.",
      },
      {
        title: "Storage Layout & Compaction",
        details:
          "Applied partition pruning aligned with common query predicates and scheduled Delta compaction to eliminate small-file overhead from frequent incremental writes.",
      },
    ],
    challenges: [
      "Preventing small-file accumulation caused by frequent incremental micro-batches.",
      "Handling schema drift in semi-structured upstream payloads without corrupting downstream analytical tables.",
    ],
    solutions: [
      "Paired partition-aligned writes with regular Delta compaction and cleanup cycles.",
      "Enforced explicit schema validation and data-quality gates prior to Delta MERGE execution.",
    ],
    outcomes: {
      verified: false,
      note: "Project-specific internal throughput figures are not publicly disclosed outside verified resume highlights.",
      items: [
        "Delivered ACID-compliant incremental lakehouse tables supporting accurate historical reporting via SCD Type 2.",
      ],
    },
    lessonsLearned: [
      "Choosing partition columns based on actual downstream query filters is essential to avoid over-partitioning small files.",
    ],
    interactivePipeline: {
      title: "Incremental Data Lake Pipeline Flow",
      isIllustrative: false,
      stages: [
        {
          id: "cloud-landing",
          label: "Source Systems (S3 / ADLS)",
          role: "Raw Landing Zone",
          tooltip: "Structured and semi-structured files in AWS S3 or Azure Data Lake",
          description:
            "Receives incremental structured and semi-structured payloads into cloud object storage.",
          input: "Incremental file drops",
          output: "Raw cloud storage batches",
        },
        {
          id: "ingestion-validation",
          label: "Ingestion & Schema Check",
          role: "PySpark Reader",
          tooltip: "Incremental extraction with schema validation and quality checks",
          description:
            "Reads incremental deltas in Databricks PySpark while validating schema contracts and basic quality constraints.",
          input: "Raw cloud batches",
          output: "Validated Spark DataFrames",
        },
        {
          id: "delta-merge",
          label: "Delta MERGE & SCD Type 2",
          role: "ACID Transformation",
          tooltip: "Atomic Delta Lake MERGE maintaining SCD Type 2 history",
          description:
            "Applies ACID-compliant Delta Lake MERGE operations to update current records and close historical SCD Type 2 versions.",
          input: "Validated incremental DataFrames",
          output: "Versioned Delta Lake tables",
        },
        {
          id: "compaction-analytics",
          label: "Delta Lake Analytics",
          role: "Compacted & Pruned Tables",
          tooltip: "Partition pruning and compaction preparing analytics-ready tables",
          description:
            "Runs partition pruning and Delta compaction so downstream analytics and BI queries scan optimal file layouts.",
          input: "Versioned Delta tables",
          output: "Analytics-ready curated tables",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "data-quality-engine",
      "log-processing-monitoring-system",
      "streaming-cdc-framework",
    ],
  },
  {
    id: "proj-03",
    slug: "log-processing-monitoring-system",
    title: "Log Processing & Monitoring System",
    shortDescription:
      "Scalable Big Data ETL system for ingesting, parsing, deduplicating, and aggregating high-volume application logs.",
    overview:
      "A scalable Big Data ETL platform built with PySpark, AWS EMR, AWS S3, Databricks, and Apache Airflow to transform raw high-volume application logs into cleansed, deduplicated, analytics-ready datasets with automated retry recovery and monitoring alerts.",
    category: "Data Engineering",
    additionalCategories: ["Observability", "Data Platform"],
    projectType: "Resume-Backed Professional Work",
    technologies: [
      "PySpark",
      "AWS EMR",
      "Apache Airflow",
      "AWS S3",
      "Databricks",
    ],
    features: [
      "High-volume application log ingestion from AWS S3",
      "PySpark log parsing, cleansing, deduplication, and multi-level aggregation",
      "Spark partitioning, caching, and query optimization",
      "Airflow DAG orchestration with retry policies, failure recovery, and alerting",
    ],
    status: "Published",
    source: "Resume",
    verificationStatus: "Verified",
    featured: true,
    problem:
      "Raw application logs arrive at high volume with inconsistent formatting, duplicate events, and noisy payloads that cannot be queried efficiently without structured ETL processing.",
    objectives: [
      "Ingest raw logs from AWS S3 and parse them reliably into structured analytical schemas.",
      "Eliminate duplicate log records and compute operational aggregations efficiently in PySpark.",
      "Orchestrate runs via Apache Airflow with automated retries, recovery, and monitoring alerts.",
    ],
    architecture: {
      title: "Distributed Log ETL & Orchestration Pipeline",
      summary:
        "AWS S3 log landings are processed by partitioned PySpark jobs on AWS EMR / Databricks and orchestrated by Apache Airflow with alerting.",
      dataFlow: [
        "Raw Application Logs in AWS S3",
        "PySpark Parsing & Schema Normalization (AWS EMR / Databricks)",
        "Cleansing, Deduplication & Partitioned Aggregations",
        "Analytics-Ready Curated Datasets",
        "Apache Airflow Orchestration, Retries & Monitoring Alerts",
      ],
      mermaidDiagram: `flowchart LR
  A["Raw App Logs (AWS S3)"] --> B["PySpark on AWS EMR / Databricks"]
  B --> C["Parsing, Cleansing & Deduplication"]
  C --> D["Partitioning, Caching & Aggregations"]
  D --> E["Analytics-Ready Datasets"]
  F["Apache Airflow DAGs"] -. Retries & Alerts .-> B`,
    },
    implementation: [
      {
        title: "PySpark Parsing & Optimization",
        details:
          "Implemented structured log extraction, malformed-line quarantine/cleansing, and event deduplication using Spark partitioning and strategic caching for repeated aggregation stages.",
      },
      {
        title: "Airflow Orchestration & Alerting",
        details:
          "Configured Apache Airflow DAG dependencies with bounded retry intervals, idempotent partition re-runs for failure recovery, and operational monitoring alerts.",
      },
    ],
    challenges: [
      "Handling skewed log bursts across specific time windows or services during Spark shuffles.",
      "Ensuring re-runs after transient cluster failures remain idempotent without duplicating aggregated metrics.",
    ],
    solutions: [
      "Tuned Spark partitioning and intermediate caching across heavy aggregation stages.",
      "Designed partition-scoped outputs orchestrated via Airflow retry and recovery workflows.",
    ],
    outcomes: {
      verified: false,
      note: "Exact daily log event counts and cluster timings are internal and not publicly disclosed.",
      items: [
        "Transformed raw S3 application logs into reliable, deduplicated, analytics-ready datasets.",
      ],
    },
    lessonsLearned: [
      "Idempotent partition overwrites simplify Airflow failure recovery dramatically compared to append-only batch writes.",
    ],
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "data-quality-engine",
      "incremental-data-lake-pipeline",
      "engineering-observability-platform",
    ],
  },
  {
    id: "proj-04",
    slug: "predictive-analytics-machine-learning",
    title: "Predictive Analytics & Machine Learning",
    shortDescription:
      "Structured ML workflow covering exploratory analysis, feature engineering, classification/regression, tuning, and evaluation.",
    overview:
      "An end-to-end predictive analytics and machine learning workflow implemented in Python to clean tabular datasets, uncover statistical relationships through EDA, engineer predictive features, and benchmark tuned classification and regression models.",
    category: "AI & Machine Learning",
    projectType: "Resume-Backed Personal / Applied ML",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
    ],
    features: [
      "Exploratory Data Analysis (EDA) and statistical visualization",
      "Data cleaning, preprocessing, and feature engineering",
      "Feature selection, cross-validation, and hyperparameter tuning",
      "Classification evaluation (Accuracy, Precision, Recall, F1-score) and regression evaluation (RMSE, R²)",
    ],
    status: "Published",
    source: "Resume",
    verificationStatus: "Verified",
    featured: false,
    problem:
      "Raw analytical datasets frequently suffer from missing values, collinearity, and unscaled features that degrade model generalization when passed directly to ML estimators.",
    objectives: [
      "Establish a reproducible EDA and preprocessing workflow using Pandas, NumPy, Matplotlib, and Seaborn.",
      "Prevent overfitting using cross-validation and systematic hyperparameter tuning in Scikit-learn.",
      "Evaluate models consistently across classification and regression metrics.",
    ],
    architecture: {
      title: "Supervised ML Training & Evaluation Pipeline",
      summary:
        "Tabular datasets progress through EDA, preprocessing, feature selection, cross-validated hyperparameter tuning, and metric evaluation.",
      dataFlow: [
        "Raw Tabular Datasets",
        "EDA & Visualization (Pandas, Matplotlib, Seaborn)",
        "Cleaning, Encoding & Feature Engineering",
        "Cross-Validation & Hyperparameter Tuning (Scikit-learn)",
        "Model Evaluation (Accuracy, Precision, Recall, F1, RMSE, R²)",
      ],
      mermaidDiagram: `flowchart LR
  A["Raw Datasets"] --> B["EDA & Preprocessing (Pandas / NumPy)"]
  B --> C["Feature Engineering & Selection"]
  C --> D["Cross-Validation & Tuning (Scikit-learn)"]
  D --> E["Evaluation: F1 / Precision / Recall / RMSE / R²"]`,
    },
    implementation: [
      {
        title: "Preprocessing & Feature Engineering",
        details:
          "Built repeatable Pandas and NumPy transformations for missing-value imputation, encoding, scaling, and statistical feature selection.",
      },
      {
        title: "Cross-Validated Model Selection",
        details:
          "Trained classification and regression baselines in Scikit-learn with cross-validation and hyperparameter tuning evaluated via Accuracy, Precision, Recall, F1-score, RMSE, and R².",
      },
    ],
    challenges: [
      "Avoiding target leakage between training and validation folds during preprocessing and feature selection.",
    ],
    solutions: [
      "Isolated scaling and feature transformations within cross-validation splits prior to final metric evaluation.",
    ],
    outcomes: {
      verified: false,
      note: "Dataset-specific benchmark scores are omitted here unless tied to a single published repository artifact.",
      items: [
        "Established a clean, reusable Python/Scikit-learn evaluation workflow across classification and regression tasks.",
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "ai-stock-price-prediction",
      "vector-adapter-factory-hybrid-search",
    ],
  },
  {
    id: "proj-05",
    slug: "ai-stock-price-prediction",
    title: "AI Stock Price Prediction & Market Intelligence",
    shortDescription:
      "India-focused market-data and intelligence platform combining Medallion Architecture, DuckDB, financial news mapping, and ML.",
    overview:
      "An India-focused market-data ingestion and intelligence platform combining Bronze/Silver/Gold Medallion data layering with DuckDB analytics, financial-news processing, article-level company mapping, and reusable ML components for multi-horizon prediction preparation.",
    category: "AI & Machine Learning",
    additionalCategories: ["Data Engineering", "Data Platform"],
    projectType: "Resume-Backed Personal / Applied ML",
    technologies: [
      "Python",
      "SQL",
      "DuckDB",
      "APIs",
      "Machine Learning",
      "Data Processing",
    ],
    features: [
      "India-focused market-data ingestion pipeline",
      "Bronze / Silver / Gold Medallion Architecture",
      "Data validation and advanced feature engineering",
      "Multi-horizon prediction preparation and reusable ML processing components",
      "Financial-news processing with article-level company mapping",
    ],
    status: "Published",
    source: "Resume",
    verificationStatus: "Verified",
    featured: true,
    problem:
      "Market pricing data and financial news signals typically live in disconnected scripts, making it difficult to align historical equity series with company-level news context and multi-horizon ML features.",
    objectives: [
      "Structure market-data and news ingestion under a clean Bronze/Silver/Gold Medallion architecture.",
      "Use SQL and DuckDB for fast local analytical feature transformations.",
      "Map financial-news articles to specific companies and prepare multi-horizon ML datasets.",
    ],
    architecture: {
      title: "Medallion Market Intelligence & ML Pipeline",
      summary:
        "Market and financial-news APIs feed Bronze raw storage, Silver validated & company-mapped tables, and Gold feature tables queried via DuckDB for ML.",
      dataFlow: [
        "Market Data & Financial News APIs",
        "Bronze Layer: Raw Ingestion",
        "Silver Layer: Data Validation & Article-Level Company Mapping",
        "Gold Layer: Multi-Horizon Feature Engineering (DuckDB + SQL)",
        "Reusable ML Forecasting & Intelligence Components",
      ],
      mermaidDiagram: `flowchart LR
  A["Market & News APIs"] --> B["Bronze: Raw Ingestion"]
  B --> C["Silver: Validation & Company Mapping"]
  C --> D["Gold: Feature Engineering (DuckDB + SQL)"]
  D --> E["Multi-Horizon ML Components"]`,
    },
    implementation: [
      {
        title: "Medallion Layering with DuckDB & SQL",
        details:
          "Separated raw API ingestion (Bronze), cleansed/validated market and article-mapped records (Silver), and analytical feature tables (Gold) backed by SQL and DuckDB.",
      },
      {
        title: "Financial News & Multi-Horizon Preparation",
        details:
          "Implemented financial-news processing with article-level company mapping alongside reusable Python ML preprocessing components.",
      },
    ],
    challenges: [
      "Aligning asynchronous financial news publication timestamps with market trading sessions without look-ahead leakage.",
      "Mapping unstructured article mentions accurately to Indian listed company identifiers.",
    ],
    solutions: [
      "Structured Silver validation and article-level company mapping before computing Gold multi-horizon features.",
    ],
    outcomes: {
      verified: false,
      note: "Exploratory forecasting project; live trading accuracy or financial returns are not claimed.",
      items: [
        "Published repository structure integrating Medallion market data, DuckDB feature engineering, and financial-news mapping.",
      ],
    },
    interactivePipeline: {
      title: "Indian Market Intelligence & Medallion Flow",
      isIllustrative: false,
      stages: [
        {
          id: "market-ingest",
          label: "Market & News APIs",
          role: "Bronze Ingestion",
          tooltip: "Ingests Indian market pricing and financial-news feeds",
          description:
            "Collects Indian market-data feeds and financial news articles into the Bronze raw layer.",
          input: "Market & financial news APIs",
          output: "Bronze raw datasets",
        },
        {
          id: "silver-mapping",
          label: "Validation & Mapping",
          role: "Silver Layer",
          tooltip: "Validates market series and maps news articles to companies",
          description:
            "Applies data validation and article-level company mapping to connect news context with equity tickers.",
          input: "Bronze raw datasets",
          output: "Silver company-mapped tables",
        },
        {
          id: "gold-duckdb",
          label: "Feature Engineering",
          role: "Gold Layer (DuckDB + SQL)",
          tooltip: "Computes multi-horizon ML features using SQL and DuckDB",
          description:
            "Transforms validated Silver records into multi-horizon predictive features using SQL and DuckDB.",
          input: "Silver validated tables",
          output: "Gold ML feature tables",
        },
        {
          id: "ml-components",
          label: "ML Prediction Prep",
          role: "Reusable ML Components",
          tooltip: "Feeds reusable ML preprocessing and modeling workflows",
          description:
            "Exposes reusable Python ML processing components for multi-horizon market forecasting experiments.",
          input: "Gold feature datasets",
          output: "Multi-horizon prediction outputs",
        },
      ],
    },
    githubUrl: "https://github.com/qazinalam/AI_Stock_Price_Prediction",
    demoUrl: null,
    relatedProjects: [
      "predictive-analytics-machine-learning",
      "incremental-data-lake-pipeline",
      "vector-adapter-factory-hybrid-search",
    ],
  },

  // =========================================================================
  // ADDITIONAL PROJECTS FROM PREVIOUS TECHNICAL WORK
  // =========================================================================
  {
    id: "proj-06",
    slug: "metacode-framework",
    title: "MetaCode Framework",
    shortDescription:
      "YAML-driven ETL code generation framework supporting multi-source connectors, CDC, SCD Type 1 & Type 2, and incremental processing.",
    overview:
      "Metadata-driven ETL code generation framework designed to compile declarative YAML specifications via Jinja templates into PySpark pipelines supporting CDC, SCD Type 1 and Type 2, incremental loads, and pluggable connectors.",
    category: "Data Engineering",
    additionalCategories: ["Data Platform"],
    projectType: "Previous Technical Work",
    technologies: [
      "Python",
      "PySpark",
      "YAML",
      "Jinja",
      "Delta Lake",
      "Snowflake",
      "BigQuery",
      "MySQL",
      "DynamoDB",
    ],
    features: [
      "YAML-driven ETL code generation using Python and Jinja templates",
      "Connector support covering CSV, Parquet, Delta, MySQL, Snowflake, BigQuery, and DynamoDB",
      "CDC, SCD Type 1 & SCD Type 2, and incremental processing patterns",
      "Extensible connector architecture",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    problem:
      "Repeatedly writing PySpark ingestion boilerplate for incremental loads, SCD Type 1/2 merges, and multiple storage connectors slows down pipeline delivery and introduces inconsistent conventions.",
    objectives: [
      "Express ingestion sources, targets, and merge strategies declaratively in YAML.",
      "Render deterministic PySpark ETL code from Jinja templates.",
      "Support modular connectors across files (CSV, Parquet, Delta) and databases/warehouses (MySQL, Snowflake, BigQuery, DynamoDB).",
    ],
    architecture: {
      title: "Conceptual YAML-to-Code ETL Architecture",
      summary:
        "YAML pipeline definitions are combined with Jinja templates to emit PySpark ETL jobs targeting multi-source connectors and Delta/warehouse sinks.",
      isConceptual: true,
      dataFlow: [
        "YAML Pipeline Specification",
        "Python Metadata Parser & Jinja Template Engine",
        "Generated PySpark ETL Pipeline",
        "Connectors: CSV, Parquet, Delta, MySQL, Snowflake, BigQuery, DynamoDB",
        "Target Execution: CDC, SCD Type 1/2 & Incremental Processing",
      ],
      mermaidDiagram: `flowchart LR
  A["YAML Pipeline Spec"] --> B["Python + Jinja Code Generator"]
  B --> C["Generated PySpark Pipeline"]
  C --> D["Multi-Source Connectors (Delta / Snowflake / BigQuery / MySQL / DynamoDB)"]
  D --> E["CDC / SCD Type 1 & 2 / Incremental Target"]`,
    },
    implementation: [
      {
        title: "Template-Based Code Generation",
        details:
          "Structured Jinja templates in Python to emit PySpark ETL modules from YAML specifications without hardcoding repetitive boilerplate.",
        codeSnippet: {
          language: "yaml",
          label: "Illustrative Pipeline Spec Structure (Editable Placeholder)",
          code: `pipeline:
  name: customer_incremental_load
  mode: scd_type_2
  source:
    connector: mysql
  target:
    connector: delta
    merge_keys: ["customer_id"]`,
        },
      },
    ],
    outcomes: {
      verified: false,
      note: "Summary of declarative code-generation architecture capabilities; internal deployment telemetry is not publicly disclosed.",
      items: [
        "Enables standardized YAML-to-PySpark ETL pipeline generation across multi-source connectors and SCD Type 1/2 merge patterns.",
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "streaming-cdc-framework",
      "incremental-data-lake-pipeline",
      "data-quality-engine",
    ],
  },
  {
    id: "proj-07",
    slug: "workload-analyzer",
    title: "Workload Analyzer",
    shortDescription:
      "FastAPI-based workload analysis service providing structured APIs for query and execution insights.",
    overview:
      "API-driven workload analysis service built with Python and FastAPI to accept workload payloads and return structured query and execution insights.",
    category: "Data Platform",
    additionalCategories: ["Observability"],
    projectType: "Previous Technical Work",
    technologies: ["Python", "FastAPI"],
    features: [
      "Workload analysis REST endpoints built with FastAPI",
      "Structured request and response processing",
      "Query and execution insight reporting",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    problem:
      "Platform operators need programmatic APIs to inspect analytical query workloads and execution patterns consistently.",
    objectives: [
      "Expose typed FastAPI endpoints for workload analysis and structured reporting.",
    ],
    outcomes: {
      verified: false,
      note: "Service summary reflecting FastAPI-based workload analysis APIs; internal latency figures are not publicly disclosed.",
      items: [
        "Provides structured REST endpoints for analytical workload inspection and execution insight reporting.",
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "trino-query-history",
      "engineering-observability-platform",
    ],
  },
  {
    id: "proj-08",
    slug: "streaming-cdc-framework",
    title: "Streaming CDC Framework",
    shortDescription:
      "Real-time Change Data Capture streaming pipeline using Kafka, Debezium, Spark Structured Streaming, and Delta Lake.",
    overview:
      "Streaming Change Data Capture (CDC) architecture combining Debezium log capture, Apache Kafka event distribution, Spark Structured Streaming event normalization, and Delta Lake ingestion to evolve batch workflows toward streaming.",
    category: "Streaming & CDC",
    additionalCategories: ["Data Engineering", "Data Platform"],
    projectType: "Previous Technical Work",
    technologies: [
      "Apache Kafka",
      "Debezium",
      "Spark Structured Streaming",
      "Delta Lake",
      "Python",
    ],
    features: [
      "Log-based CDC capture via Debezium",
      "Kafka-based event distribution and buffering",
      "Event normalization in Spark Structured Streaming",
      "Delta Lake streaming ingestion supporting batch-to-streaming evolution",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    problem:
      "Periodic batch database polling adds read overhead to transactional sources and delays downstream analytical visibility.",
    objectives: [
      "Capture database row-level changes via Debezium and stream events through Apache Kafka.",
      "Normalize CDC envelopes in Spark Structured Streaming and persist changes into Delta Lake.",
    ],
    architecture: {
      title: "Conceptual Streaming CDC Data Flow",
      summary:
        "Source database transaction logs flow through Debezium and Kafka into Spark Structured Streaming for Delta Lake ingestion.",
      isConceptual: true,
      dataFlow: [
        "Source Databases",
        "Debezium CDC Capture",
        "Apache Kafka Event Topics",
        "Spark Structured Streaming Normalization",
        "Delta Lake Target Tables",
      ],
      mermaidDiagram: `flowchart LR
  A["Source Databases"] --> B["Debezium CDC Capture"]
  B --> C["Apache Kafka"]
  C --> D["Spark Structured Streaming"]
  D --> E["Delta Lake"]`,
    },
    outcomes: {
      verified: false,
      note: "Streaming CDC reference architecture; internal throughput and latency SLAs are not publicly disclosed.",
      items: [
        "Documented streaming CDC architecture pattern from previous engineering work.",
      ],
    },
    interactivePipeline: {
      title: "Streaming CDC Pipeline Flow",
      isIllustrative: true,
      stages: [
        {
          id: "source-db",
          label: "Source Database",
          role: "OLTP Transaction Log",
          tooltip: "Database transaction log (WAL / binlog) emitting row changes",
          description:
            "Emits row-level inserts, updates, and deletes from transactional source databases without polling queries.",
          input: "OLTP database commits",
          output: "Transaction log stream",
        },
        {
          id: "debezium-capture",
          label: "Debezium",
          role: "CDC Capture",
          tooltip: "Captures row-level change events into structured CDC envelopes",
          description:
            "Reads source transaction logs and emits standardized CDC change envelopes.",
          input: "Transaction log stream",
          output: "CDC event payloads",
        },
        {
          id: "kafka-bus",
          label: "Apache Kafka",
          role: "Event Distribution",
          tooltip: "Durable partitioned event topics buffering CDC records",
          description:
            "Buffers and distributes CDC change events across partitioned Kafka topics for decoupled downstream consumption.",
          input: "CDC event payloads",
          output: "Partitioned Kafka topics",
        },
        {
          id: "spark-streaming",
          label: "Spark Streaming",
          role: "Normalization & Ingestion",
          tooltip: "Spark Structured Streaming normalizing and writing into Delta Lake",
          description:
            "Consumes Kafka topics in Spark Structured Streaming, normalizes CDC records, and writes incremental changes into Delta Lake.",
          input: "Kafka CDC streams",
          output: "Delta Lake tables",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "metacode-framework",
      "incremental-data-lake-pipeline",
      "engineering-observability-platform",
    ],
  },
  {
    id: "proj-09",
    slug: "voice-to-text-ai-search-assistant",
    title: "Voice-to-Text AI Search Assistant",
    shortDescription:
      "AI-assisted search workflow supporting voice-to-text input and information retrieval.",
    overview:
      "Voice-to-Text AI Search Assistant supporting spoken query input, search workflow orchestration, and AI-assisted information retrieval.",
    category: "AI & Machine Learning",
    projectType: "Previous Technical Work",
    technologies: [],
    features: [
      "Voice-to-text query processing",
      "Search assistant workflow orchestration",
      "AI-assisted information retrieval",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    outcomes: {
      verified: false,
      note: "Workflow overview summarizing spoken-query search capabilities without inventing external benchmarks.",
      items: [
        "Enables voice-to-text query intake and AI-assisted retrieval workflows.",
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "vector-adapter-factory-hybrid-search",
      "ai-stock-price-prediction",
    ],
  },
  {
    id: "proj-10",
    slug: "vector-adapter-factory-hybrid-search",
    title: "Vector Adapter Factory & Hybrid Search",
    shortDescription:
      "Unified vector database adapter abstraction and hybrid retrieval layer across pgvector, Qdrant, Milvus, Pinecone, Chroma, and Weaviate.",
    overview:
      "Retrieval infrastructure layer designed to decouple embedding generation and hybrid search workflows from individual vector store SDKs via a unified adapter factory supporting PostgreSQL pgvector, Qdrant, Milvus, Pinecone, Chroma, and Weaviate.",
    category: "AI & Machine Learning",
    additionalCategories: ["Data Platform"],
    projectType: "Previous Technical Work",
    technologies: [
      "Python",
      "Embeddings",
      "PostgreSQL pgvector",
      "Qdrant",
      "Milvus",
      "Pinecone",
      "Chroma",
      "Weaviate",
    ],
    features: [
      "Embedding provider integration",
      "Vector adapter abstraction across 6 vector backends (pgvector, Qdrant, Milvus, Pinecone, Chroma, Weaviate)",
      "Hybrid search and retrieval workflows",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    problem:
      "Switching or benchmarking across multiple vector databases typically requires rewriting client code, filter logic, and upsert flows for each provider SDK.",
    objectives: [
      "Standardize vector upsert and search contracts behind a single adapter factory.",
      "Support hybrid retrieval workflows alongside swappable vector backends.",
    ],
    architecture: {
      title: "Conceptual Vector Adapter & Hybrid Retrieval Flow",
      summary:
        "Data sources pass through embedding providers into a unified vector adapter factory supporting six vector stores for hybrid retrieval.",
      isConceptual: true,
      dataFlow: [
        "Data Sources",
        "Embedding Provider",
        "Vector Adapter Factory (pgvector / Qdrant / Milvus / Pinecone / Chroma / Weaviate)",
        "Hybrid Search & Retrieval",
      ],
      mermaidDiagram: `flowchart LR
  A["Data Sources"] --> B["Embedding Provider"]
  B --> C["Vector Adapter Factory"]
  C --> D["pgvector · Qdrant · Milvus · Pinecone · Chroma · Weaviate"]
  D --> E["Hybrid Search & Retrieval"]`,
    },
    outcomes: {
      verified: false,
      note: "Abstraction architecture overview across six vector backends; comparative latency benchmarks are omitted.",
      items: [
        "Unified retrieval abstraction covering six vector database backends.",
      ],
    },
    interactivePipeline: {
      title: "AI Hybrid Search & Vector Adapter Flow",
      isIllustrative: true,
      stages: [
        {
          id: "user-query",
          label: "User Query",
          role: "Input Request",
          tooltip: "Natural-language search query submitted by a user or service",
          description:
            "Accepts user queries and prepares text for dense embedding generation alongside lexical search.",
          input: "Natural-language query",
          output: "Normalized search query",
        },
        {
          id: "embedding-provider",
          label: "Embedding Model",
          role: "Vector Encoding",
          tooltip: "Generates dense vector representations via embedding provider integration",
          description:
            "Encodes query text into dense embedding vectors using configured embedding providers.",
          input: "Normalized query text",
          output: "Dense query vector",
        },
        {
          id: "vector-adapter",
          label: "Vector Adapter Factory",
          role: "Backend Abstraction",
          tooltip: "Dispatches across pgvector, Qdrant, Milvus, Pinecone, Chroma, or Weaviate",
          description:
            "Routes vector similarity search through a unified adapter contract across pgvector, Qdrant, Milvus, Pinecone, Chroma, and Weaviate.",
          input: "Dense vector + filters",
          output: "Vector similarity hits",
        },
        {
          id: "hybrid-response",
          label: "Hybrid Retrieval",
          role: "Ranked Response",
          tooltip: "Combines retrieval signals to return relevant context",
          description:
            "Merges retrieval signals into ranked results for downstream AI search responses.",
          input: "Candidate document hits",
          output: "Ranked retrieval response",
        },
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "voice-to-text-ai-search-assistant",
      "ai-stock-price-prediction",
    ],
  },
  {
    id: "proj-11",
    slug: "engineering-observability-platform",
    title: "Engineering Observability Platform",
    shortDescription:
      "Platform observability tables tracking query history, workflow runs, workflow task attempts, and audit events in Delta.",
    overview:
      "Platform observability design centered on Delta-based system tables capturing query history, workflow runs, workflow task attempts, and audit events for unified engineering visibility.",
    category: "Observability",
    additionalCategories: ["Data Platform", "Data Engineering"],
    projectType: "Previous Technical Work",
    technologies: ["Delta Lake"],
    features: [
      "Query history tracking",
      "Workflow runs and workflow task attempts telemetry",
      "Audit event capture",
      "Delta-based system tables for platform observability",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    objectives: [
      "Consolidate query history, workflow run/task attempts, and audit events into queryable Delta-based system tables.",
    ],
    architecture: {
      title: "Conceptual Delta System Tables Observability Flow",
      summary:
        "Operational signals from queries, workflows, task attempts, and audit events land in Delta-based system tables.",
      isConceptual: true,
      dataFlow: [
        "Query History, Workflow Runs, Task Attempts & Audit Events",
        "Delta-Based System Tables",
        "Platform Observability Views",
      ],
      mermaidDiagram: `flowchart LR
  A["Query History & Audit Events"] --> C["Delta-Based System Tables"]
  B["Workflow Runs & Task Attempts"] --> C
  C --> D["Platform Observability"]`,
    },
    outcomes: {
      verified: false,
      note: "Observability system-table data model summary; internal operational telemetry metrics are not publicly disclosed.",
      items: [
        "Unified observability data model across query history, workflow attempts, and audit events.",
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "trino-query-history",
      "workload-analyzer",
      "data-quality-engine",
    ],
  },
  {
    id: "proj-12",
    slug: "trino-query-history",
    title: "Trino Query History",
    shortDescription:
      "Trino query history collection, execution insights, and platform observability telemetry.",
    overview:
      "Telemetry and observability pipeline for collecting Trino query history, extracting execution insights, and supporting platform monitoring across analytical workloads.",
    category: "Observability",
    additionalCategories: ["Query Engines", "Data Platform"],
    projectType: "Previous Technical Work",
    technologies: ["Trino"],
    features: [
      "Query history collection",
      "Query execution insights",
      "Monitoring and observability",
    ],
    status: "Published",
    source: "Previous Project History",
    verificationStatus: "Verified",
    featured: false,
    outcomes: {
      verified: false,
      note: "Telemetry collection overview for Trino query execution monitoring; internal query volume metrics are omitted.",
      items: [
        "Captures Trino query execution history and observability signals across analytical workloads.",
      ],
    },
    githubUrl: null,
    demoUrl: null,
    relatedProjects: [
      "engineering-observability-platform",
      "workload-analyzer",
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: Project): Project[] {
  return project.relatedProjects
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is Project => Boolean(item));
}

export function getFeaturedVerifiedProjects(): Project[] {
  return PROJECTS.filter(
    (project) =>
      project.featured && project.verificationStatus === "Verified"
  );
}
