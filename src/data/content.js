// Portfolio content aligned with Suraj Singh's current resume.

export const profile = {
  name: 'Suraj Singh',
  firstName: 'Suraj',
  lastName: 'Singh',
  role: 'Data Engineer',
  specialization: 'Data Engineering & AI',
  location: 'Bangalore, India',
  stack: [
    'Python',
    'PySpark',
    'Azure',
    'Databricks',
    'Microsoft Fabric',
    'Snowflake',
    'Hugging Face',
    'AI / LLMs',
  ],
  summary:
    'Data Engineer with 1+ year of experience building Python and PySpark pipelines, batch and incremental loading workflows, cloud integrations, and lakehouse solutions across Microsoft Fabric, Azure, Snowflake, and GCP. Experienced in data validation, dimensional modeling, monitoring, REST API integrations, and document processing for analytics and AI applications.',
  intro:
    'I build cloud-native data and AI systems that move from raw signals to reliable decisions, across lakehouses, computer vision, and language-powered analytics.',
  stats: [
    { value: '1.5+', label: 'Years across data engineering & AI/ML' },
    { value: '7', label: 'Certifications & badges' },
    { value: '9', label: 'Featured projects' },
    { value: '9.5', label: 'CGPA / 10' },
  ],
  contacts: {
    email: 'surajsinghshan53@gmail.com',
    phone: '+91-6005240994',
    linkedin: 'https://linkedin.com/in/surajsingh53',
    github: 'https://github.com/SurajSingh53',
  },
}

export const skills = [
  {
    title: 'Core Data Engineering',
    items: ['Python', 'SQL', 'Apache Spark', 'ETL / ELT', 'SSIS', 'Batch Processing', 'Incremental Loading', 'CDC', 'Monitoring'],
  },
  {
    title: 'Streaming & Orchestration',
    items: [
      'Apache Kafka',
      'Spark Structured Streaming',
      'Apache Airflow',
      'dbt',
    ],
  },
  {
    title: 'Data Platforms & Modeling',
    items: [
      'Microsoft Fabric',
      'OneLake',
      'Snowflake',
      'Databricks',
      'Delta Lake',
      'Lakehouse Architecture',
      'Dimensional Modeling',
      'Star Schema',
      'Data Marts',
    ],
  },
  {
    title: 'Cloud & Engineering',
    items: ['Azure', 'GCP', 'AWS', 'Git', 'Docker', 'Linux', 'CI/CD', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'Databases & Analytics',
    items: [
      'PostgreSQL',
      'MySQL',
      'SQL Server',
      'SSMS',
      'MongoDB',
      'Power BI',
      'Tableau',
      'SSRS',
    ],
  },
  {
    title: 'AI & Machine Learning',
    items: ['Presidio', 'LLMs', 'RAG', 'Semantic Search', 'Vector Databases', 'Sentence Transformers', 'Hugging Face'],
  },
]

export const experience = [
  {
    role: 'Data Engineer',
    progression: 'Promoted from Junior Data Engineer',
    company: 'Endava',
    logoUrl: '/logos/endava.png',
    location: 'Bangalore, India',
    period: 'Feb 2025 — Present',
    current: true,
    points: [
      'Built a Flask service on Google Cloud Run with PyMuPDF, OCRmyPDF, Tesseract, and Gemini to extract 4 fiscal indicators from NGO reports: year, revenue, expenses, and operating surplus.',
      'Evaluated an AI guardrail framework with 50 test prompts; authored 25 credential-spill cases and 30,000 safe prompts for regression coverage across PII/PHI, injection, toxicity, secrets, and data leakage.',
      'Implemented a local Python RAG pipeline with Ollama, PostgreSQL/pgvector, and Podman; measured ~8 minutes to process a 1 MB PDF and 10–15 minutes per query.',
      'Contributed image annotation and model evaluation to a pharmacy CV system flagging 3 pill issues: broken, wrong, and mixed pills; researched model licensing for commercial deployment.',
    ],
  },
  {
    role: 'Machine Learning Engineer Intern',
    company: 'Ignitus',
    logoUrl: '/logos/ignitus.png',
    location: 'Remote',
    period: 'Sep 2023 — Mar 2024',
    current: false,
    points: [
      'Built a Python text-generation system using Markov Models and Hidden Markov Models, trained on more than 100,000 Reddit posts.',
      'Developed an NLP sentiment-analysis pipeline processing more than 1,000 URLs per run and generating sentiment features and polarity scores for downstream analysis.',
      'Created reproducible machine-learning workflows for text datasets, covering data ingestion, feature engineering, model evaluation, and experiment tracking.',
    ],
  },
]

export const projects = [
  {
    title: 'Pharmacy Pill Inspection & Analytics',
    kind: 'vision',
    repoUrl: null,
    logos: [
      { src: '/logos/microsoft.svg', label: 'Microsoft Azure' },
      { src: '/logos/databricks.svg', label: 'Databricks' },
      { src: '/logos/huggingface.svg', label: 'Hugging Face' },
    ],
    summary:
      'Production computer-vision pipeline for Walgreens, receiving pill-bottle images from multiple micro-fulfillment centers and flagging broken, incorrect, or mixed pills.',
    detail:
      'Built on Azure and Databricks with Hugging Face computer-vision models tuned using Optuna. Inspection results were stored in tables and surfaced through dashboards for operational analysis.',
    tags: ['Azure', 'Databricks', 'Hugging Face', 'Computer Vision', 'Optuna', 'Dashboards'],
    accent: 'from-rose-500/30 to-amber-500/20',
    template: false,
  },
  {
    title: 'Convex Insurance Analytics Platform',
    kind: 'cortex',
    repoUrl: null,
    logos: [{ src: '/logos/snowflake.svg', label: 'Snowflake' }],
    summary:
      'Snowflake-based analytics platform for Convex, bringing insurance data, analysis, dashboards, and business insights into a shared environment.',
    detail:
      'Used Snowflake Warehouse and Cortex AI to support natural-language questions over data, with Snowflake Streamlit apps providing an interactive interface for analysis and insights.',
    tags: ['Snowflake Warehouse', 'Cortex AI', 'Streamlit', 'Natural Language Analytics'],
    accent: 'from-cyan-500/30 to-blue-500/20',
    template: false,
  },
  {
    title: 'King’s College London Course Assistant',
    kind: 'chatbot',
    repoUrl: null,
    logos: [{ src: '/logos/microsoft.svg', label: 'Microsoft Power Platform' }],
    summary:
      'Chatbot for King’s College London that helps users find course information, fee structures, and answers to common queries.',
    detail:
      'Connected the assistant to existing systems using Power Apps, Dataverse, and Power Automate to provide a seamless route from user questions to relevant information.',
    tags: ['Power Apps', 'Dataverse', 'Power Automate', 'Chatbot'],
    accent: 'from-red-500/25 to-orange-400/20',
    template: false,
  },
  {
    title: 'Manufacturing Analytics Platform',
    kind: 'lakehouse',
    repoUrl: null,
    logos: [
      { src: '/logos/microsoft.svg', label: 'Microsoft Fabric' },
      { src: '/logos/snowflake.svg', label: 'Snowflake' },
    ],
    summary:
      'Lakehouse analytics platform using Microsoft Fabric OneLake, Snowflake, and Delta Lake to organize raw manufacturing data into analytics-ready Bronze, Silver, and Gold layers.',
    detail:
      'Built batch and incremental PySpark & Spark SQL ETL pipelines with partitioning, schema evolution, and data-quality checks, modeling Star-Schema Gold marts consumed by Power BI.',
    tags: ['PySpark', 'Microsoft Fabric', 'Delta Lake', 'Snowflake', 'Power BI'],
    accent: 'from-indigo-500/30 to-sky-500/20',
    template: false,
  },
  {
    title: 'Document RAG Assistant',
    kind: 'rag',
    repoUrl: 'https://github.com/SurajSingh53/alex',
    logos: [
      { src: '/logos/python.svg', label: 'Python' },
      { src: '/logos/huggingface.svg', label: 'Hugging Face' },
    ],
    summary:
      'Document question-answering application that ingests unstructured documents, creates semantic embeddings, and retrieves relevant passages for context-aware responses.',
    detail:
      'Implemented chunking, embedding generation, Chroma vector search, and source-grounded response generation to improve retrieval quality and reduce unsupported answers.',
    tags: ['Python', 'NLP', 'Sentence Transformers', 'Chroma'],
    accent: 'from-violet-500/30 to-fuchsia-500/20',
    template: false,
  },
  {
    title: 'Real-Time Market Data Pipeline',
    kind: 'streaming',
    repoUrl: 'https://github.com/SurajSingh53/end-to-end-pipeline',
    logos: [
      { src: '/logos/apachekafka.svg', label: 'Apache Kafka' },
      { src: '/logos/apacheairflow.svg', label: 'Apache Airflow' },
      { src: '/logos/snowflake.svg', label: 'Snowflake' },
    ],
    summary:
      'Streaming pipeline using Apache Kafka and Spark Structured Streaming to process market-data events and load transformed data into Snowflake.',
    detail:
      'Orchestrated batch and streaming workflows with Apache Airflow and built modular dbt transformations with data-quality tests for analytics-ready datasets.',
    tags: ['Kafka', 'Structured Streaming', 'Airflow', 'Snowflake', 'dbt'],
    accent: 'from-sky-500/30 to-emerald-500/20',
    template: false,
  },
  {
    title: 'Streaming Fraud Detection Engine',
    kind: 'fraud',
    repoUrl: 'https://github.com/SurajSingh53',
    logos: [
      { src: '/logos/apachekafka.svg', label: 'Apache Kafka' },
      { src: '/logos/databricks.svg', label: 'Databricks' },
    ],
    year: '2025',
    summary:
      'Sub-second anomaly-scoring service on high-velocity transaction streams, flagging suspicious activity before settlement.',
    detail:
      'Kafka ingestion into Spark Structured Streaming with stateful windowing and feature enrichment, writing scored events to Delta Lake on Databricks with alerting hooks.',
    tags: ['Kafka', 'Spark Streaming', 'Delta Lake', 'Databricks'],
    accent: 'from-rose-500/30 to-orange-500/20',
    template: true,
  },
  {
    title: 'Serverless Lakehouse on Azure',
    kind: 'serverless',
    repoUrl: 'https://github.com/SurajSingh53',
    logos: [{ src: '/logos/microsoft.svg', label: 'Microsoft Azure & Fabric' }],
    year: '2024',
    summary:
      'Cost-efficient, fully serverless Lakehouse blueprint automating ingestion, transformation, and governance across domains.',
    detail:
      'Azure Data Factory orchestration into Microsoft Fabric with Delta Lake medallion layers, dbt transformations, and column-level lineage for auditable analytics.',
    tags: ['Azure Data Factory', 'Microsoft Fabric', 'Delta Lake', 'dbt'],
    accent: 'from-cyan-500/30 to-blue-500/20',
    template: true,
  },
  {
    title: 'Retail Demand Forecasting Warehouse',
    kind: 'warehouse',
    repoUrl: 'https://github.com/SurajSingh53',
    logos: [
      { src: '/logos/snowflake.svg', label: 'Snowflake' },
      { src: '/logos/apacheairflow.svg', label: 'Apache Airflow' },
    ],
    year: '2024',
    summary:
      'Analytics warehouse powering SKU-level demand forecasts and inventory insights for merchandising teams.',
    detail:
      'Airflow-scheduled ELT into Snowflake with dbt-tested star-schema marts, feeding forecasting models and executive Power BI dashboards.',
    tags: ['Snowflake', 'dbt', 'Airflow', 'Power BI'],
    accent: 'from-emerald-500/30 to-teal-500/20',
    template: true,
  },
]

// All certifications link to your LinkedIn certifications section by default.
// Replace individual `verifyUrl` values with the exact Credly / vendor
// credential URLs whenever you have them.
const LINKEDIN_CERTS = 'https://www.linkedin.com/in/surajsingh53/details/certifications/'

export const certifications = [
  {
    name: 'Fabric Data Engineer Associate',
    code: 'DP-700',
    issuer: 'Microsoft',
    logo: '/logos/microsoft.svg',
    verifyUrl: 'https://learn.microsoft.com/en-in/users/surajsingh-5840/credentials/89026df373673c1',
  },
  {
    name: 'Fabric Analytics Engineer Associate',
    code: 'DP-600',
    issuer: 'Microsoft',
    logo: '/logos/microsoft.svg',
    verifyUrl: 'https://learn.microsoft.com/en-in/users/SurajSingh-5840/credentials/1B1C0CF712D31EE2',
  },
  {
    name: 'SnowPro Core Certified',
    code: 'Snowflake',
    issuer: 'Snowflake',
    logo: '/logos/snowflake.svg',
    verifyUrl: 'https://achieve.snowflake.com/6c366bd9-1f25-474e-b4b0-506f23af4f10',
  },
  {
    name: 'Data Engineer Associate',
    code: 'Databricks',
    issuer: 'Databricks',
    logo: '/logos/databricks.svg',
    verifyUrl: 'https://credentials.databricks.com/61f20d9d-556c-4431-9543-cbd47def800e',
  },
  {
    name: 'Cloud Practitioner',
    code: 'AWS',
    issuer: 'Amazon Web Services',
    logo: '/logos/aws.svg',
    verifyUrl: 'https://www.credly.com/badges/258dd3be-8470-4383-a136-d30d6129dced',
  },
  {
    name: 'Hands-On Essentials Workshops and Badges',
    code: 'Snowflake',
    issuer: 'Snowflake',
    logo: '/logos/snowflake.svg',
    verifyUrl: LINKEDIN_CERTS,
    additional: true,
  },
  {
    name: 'Associate Data Practitioner',
    code: 'Google Cloud',
    issuer: 'Google Cloud',
    logo: '/logos/googlecloud.svg',
    verifyUrl: LINKEDIN_CERTS,
  },
]

export const education = [
  {
    level: 'B.Tech',
    institution: 'Walchand Institute of Technology',
    program: 'Computer Science and Engineering (AI & ML)',
    period: '2021 — 2025',
    score: 'CGPA 9.5 / 10',
  },
  {
    level: 'Class XII',
    institution: 'Kendriya Vidyalaya (KVS)',
    program: 'PCMB',
    period: null,
    score: '94%',
  },
  {
    level: 'Class X',
    institution: 'Kendriya Vidyalaya (KVS)',
    program: null,
    period: null,
    score: '94%',
  },
]

export const achievements = [
  {
    title: 'Codex Hackathon APAC & MENA Runner-up',
    detail: 'AI-powered staffing solution; runner-up among 126 teams.',
  },
  {
    title: 'Scopus-Indexed Publication',
    detail: 'ML-Based Legal Document Translation and Simplification',
  },
  {
    title: 'Smart India Hackathon Finalist',
    detail: 'AI-Based Power System Vulnerability Detection',
  },
]
