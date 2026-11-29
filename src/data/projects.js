import { BASE } from "./profile";

export const projectGroups = [
  { id: "ai", label: "AI Systems" },
  { id: "web", label: "Web Applications Delivered" },
  { id: "data", label: "Data & ML" },
];

export const projects = [
  // ---- AI systems ----
  {
    group: "ai",
    name: "AI-assisted data modeling workflow",
    kind: "work",
    tagline: "GMU research assistantship",
    summary:
      "Designed a workflow on GPT and the Lucidchart MCP with human-in-the-loop validation of relational schema designs, documented for a 60-student graduate database course.",
    stack: ["GPT", "Lucidchart MCP", "ERD/EERD", "Human-in-the-loop"],
    result: "Benchmarked against reference solutions built with the professor",
    points: ["Iterated through error analysis to pick the best-fit workflow."],
    links: [],
  },
  {
    group: "ai",
    name: "QueryLens",
    kind: "personal",
    tagline: "Agentic data analytics assistant",
    summary:
      "Ask a business question in plain English. A ReAct agent explores the schema, writes the SQL, fixes its own errors, and shows the query behind every answer.",
    stack: ["LangChain", "LangGraph", "SQLite", "Streamlit"],
    result: "10/10 execution accuracy on 1.5M rows",
    points: [
      "Read-only database and a SELECT-only guard: safety lives in code, not in the prompt.",
      "Caught a flaw in my own evaluation (timestamp vs calendar-day logic) instead of tuning the agent to it.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/mohansilambarasu/data-analytics-agent" }],
  },
  {
    group: "ai",
    name: "Multimodal AI Shopping Assistant",
    kind: "personal",
    tagline: "Search by text or photo, orders need a human",
    summary:
      "An agent that discovers, compares and orders products from text or images. The model can only propose an order; a human-approved function is the only code path that places one.",
    stack: ["LangGraph", "gpt-oss", "Qwen vision", "Streamlit"],
    result: "10/10 automated evals including safety checks",
    points: [
      "Confirmations and prices come from the database, never the model.",
      "Evaluated against a SQL oracle, with invariants: orders table unchanged, no shipping claims.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/mohansilambarasu/product-shopping-agent" }],
  },
  {
    group: "ai",
    name: "NLP Research Assistant",
    kind: "personal",
    tagline: "Evaluation-driven RAG over 12 NLP papers",
    summary:
      "Grounded answers with code-generated citations, built as an engineering study: diagnose, run ablations, scale the corpus, then harden the pipeline.",
    stack: ["Docling", "BGE", "Qdrant", "Jina reranker", "Groq"],
    result: "86.4% Hit@1 and 100% Recall@5 on a 22-question stress set",
    points: [
      "Showed ranking, not retrieval, was the bottleneck (97.7% Recall@10), then fixed chunk crowding with candidate diversification.",
      "Idempotent indexing, retry and fallback on the reranker, and per-stage latency timing.",
    ],
    links: [{ label: "GitHub", href: "https://github.com/mohansilambarasu/nlp-research-assistant" }],
  },

  // ---- Web applications delivered (professional) ----
  {
    group: "web",
    name: "Pharma and healthcare brand websites",
    kind: "work",
    tagline: "12+ production sites on Adobe Experience Manager",
    summary:
      "Led a front-end team that delivered consumer, campaign and healthcare-professional sites for a US pharmaceutical client, in English and Japanese, from one reusable component kit.",
    stack: ["AEM", "JavaScript", "SCSS", "Jira", "Lighthouse"],
    result: "Each site shipped 30% faster; 40% less build effort per page",
    points: [
      "SCSS design tokens and reusable components let the client team update content themselves.",
      "Code splitting, lazy loading with Intersection Observer, memoization, audited with Core Web Vitals.",
      "Screen reader testing and BrowserStack checks for accessibility and cross-browser quality.",
    ],
    sites: true,
    links: [],
  },
  {
    group: "web",
    name: "Real-time tank and chiller dashboards",
    kind: "work",
    tagline: "IoT monitoring for a 30-to-40-farm dairy platform",
    summary:
      "React and TypeScript dashboards with custom charts and CSS-animated status indicators, fed by WebSockets and REST, plus a scheduled alert system with validated forms.",
    stack: ["React", "TypeScript", "WebSockets", "REST", "Jest", "GitLab CI/CD"],
    result: "Under 2.5s load; alerts cut manual monitoring effort by 30%",
    points: [
      "Strict TypeScript, ESLint, unit tests and BrowserStack checks enforced in CI.",
      "Chiller bug tickets ran about 20% lower than the tank dashboard.",
    ],
    links: [],
  },
  {
    group: "web",
    name: "Menu Admin SDK",
    kind: "personal",
    tagline: "Embeddable frontend SDK",
    summary:
      "An embeddable frontend SDK built with React and TypeScript, using Shadow DOM so its styles stay isolated from the page that hosts it.",
    stack: ["React", "TypeScript", "Shadow DOM", "Vite"],
    points: [],
    links: [{ label: "GitHub", href: "https://github.com/mohansilambarasu/menu-admin-sdk" }],
  },

  // ---- Data & ML ----
  {
    group: "data",
    name: "Live KPI dashboard QA and Python tooling",
    kind: "work",
    tagline: "Beverage client, 200+ brands (Kantar)",
    summary:
      "SQL Server checks, KPI reconciliation and a config-driven Python tool behind a live client dashboard, shipped with zero post-release data errors.",
    stack: ["SQL Server", "Python", "JSON", "Azure DevOps"],
    result: "0 post-release errors; 25% development time saved",
    points: [],
    links: [],
  },
  {
    group: "data",
    name: "FinMMEval",
    kind: "academic",
    tagline: "Multilingual financial text classification",
    summary:
      "Classifies short financial texts into six categories in English, Greek and Spanish without translating. Led the team and built the NLP pipeline.",
    stack: ["SBERT", "FinBERT", "XGBoost", "PyTorch", "scikit-learn"],
    result: "F1-macro 0.70 to 0.83 on small, imbalanced data",
    points: [],
    links: [{ label: "Report (PDF)", href: `${BASE}AIT_626_Final_Project.pdf` }],
  },
  {
    group: "data",
    name: "Pavement degradation analytics",
    kind: "academic",
    tagline: "Spark and Databricks over 15M+ records",
    summary:
      "Joined four federal datasets in PySpark and trained gradient-boosted trees to find what drives pavement cracking. Traffic load came out as the top predictor.",
    stack: ["PySpark", "Databricks", "Spark MLlib"],
    result: "15M+ raw records into a 41K-row model set",
    points: [],
    links: [{ label: "Report (PDF)", href: `${BASE}AIT_614_Final_Project.pdf` }],
  },
  {
    group: "data",
    name: "NASA exoplanet analytics",
    kind: "academic",
    tagline: "36,000+ records on AWS",
    summary:
      "Trends in how exoplanets were discovered, with Python, R and MySQL on AWS RDS and Glue DataBrew.",
    stack: ["Python", "R", "MySQL", "AWS"],
    result: "91 planets in the habitable temperature range",
    points: [],
    links: [{ label: "Report (PDF)", href: `${BASE}AIT_580_Final_Project.pdf` }],
  },
  {
    group: "data",
    name: "Netflix content analysis",
    kind: "academic",
    tagline: "Topic modeling and visualization",
    summary:
      "How Netflix's catalog changed over time, with LDA topic modeling and Tableau charts.",
    stack: ["Python", "NLP", "LDA", "Tableau"],
    result: "Movies about 68% of the catalog",
    points: [],
    links: [{ label: "Report (PDF)", href: `${BASE}AIT_664_Final_Project.pdf` }],
  },
];
