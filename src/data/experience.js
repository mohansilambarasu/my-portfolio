// Bullets are taken verbatim from experience-bullets.md (the finalized resume wording).

export const experience = [
  {
    id: "kantar",
    folder: "01 Kantar",
    role: "Senior Analyst, Data Strategy and Engineering",
    company: "Kantar",
    period: "May 2021 to Feb 2022",
    location: "Bengaluru, India",
    kind: "Data & analytics",
    summary:
      "Made a global spirits client's live dashboard trustworthy: 200+ brands, 150+ markets, zero post-release data errors.",
    impact: [
      { v: "150+", l: "markets reconciled against KPI definitions" },
      { v: "200+", l: "brands in one live client dashboard" },
      { v: "0", l: "post-release data errors" },
      { v: "25%", l: "development time saved by a Python tool" },
      { v: "20+", l: "defects root-caused per quarter" },
    ],
    bullets: [
      "Automated SQL Server data profiling and KPI reconciliation across 150+ markets, root-causing 20+ defects per quarter and escalating exceptions to R&D to hold variance under a 1-point threshold against a 1.5 tolerance.",
      "Owned end-to-end data governance and QA for a global spirits leader's live dashboard spanning 200+ brands, running regression tests and release validation through test, UAT, and production with zero post-release data errors.",
      "Engineered a config-driven Python tool for data transformation and validation across 200 to 300 market-specific JSON files in live production, saving 25% of development time.",
      "Translated client requirements into KPI metrics and specs, coordinating development, QA, and design teams through Azure DevOps, and analyzed monthly Google Analytics traffic for 30+ brand sites to identify top-performing markets.",
    ],
    tags: [
      "SQL Server",
      "Python",
      "JSON",
      "KPI reconciliation",
      "Data quality",
      "Azure DevOps",
      "Google Analytics",
    ],
    moments: [
      {
        t: "Trust the data before anyone sees it",
        d: "Each reporting cycle I ran SQL Server checks for column names, nulls and bad formats, then tested the dashboard by hand: add up one market's raw data, compare it to the KPI on screen, and trace back through every stage when they disagreed.",
      },
      {
        t: "The 200+ brand renames",
        d: "The plan I was handed was to open each market's JSON file and find-and-replace by hand. I built a config-driven Python tool that transforms and validates 200 to 300 files in one pass, saving about 25% of development time. The next rename became a config edit.",
      },
      {
        t: "Reporting that led to decisions",
        d: "Every month I pulled Google Analytics for 30+ brand sites and told my manager which markets and pages performed best.",
      },
      {
        t: "What stuck",
        d: "Check data at every handoff, and the second time you do something by hand, write the script.",
      },
    ],
  },
  {
    id: "solvative",
    folder: "02 Solvative",
    role: "Frontend Developer",
    company: "Solvative",
    period: "April 2022 to July 2024",
    location: "Ahmedabad, India",
    kind: "Frontend & software engineering",
    summary:
      "Led front-end delivery of 12+ production web applications and built real-time dashboards for a 30-to-40-farm IoT platform.",
    impact: [
      { v: "12+", l: "production web applications led" },
      { v: "30%", l: "faster delivery per site (tracked in Jira)" },
      { v: "40%", l: "less build effort per new page" },
      { v: "25%", l: "fewer post-merge defects" },
      { v: "<2.5s", l: "load time on real-time dashboards" },
      { v: "30%", l: "less manual monitoring with alerts" },
    ],
    bullets: [
      "Led a front-end team delivering 12+ production web applications on Adobe Experience Manager, a content management system, for a US-based pharmaceutical and healthcare client, including multilingual English and Japanese sites, shipping each site 30% faster as tracked in Jira.",
      "Mentored an eight-developer team through peer code review and architecture training, cutting post-merge defects by 25% and ramping new developers to full productivity in two weeks.",
      "Architected a component-first front end on Adobe Experience Manager with SCSS design tokens and reusable components, cutting build effort per new page by 40% and enabling the client team to update content.",
      "Optimized page performance across the AEM sites with code splitting, lazy loading through the Intersection Observer API, and memoization, audited with Lighthouse, Chrome DevTools, and Core Web Vitals.",
      "Built real-time tank and chiller dashboards for a US-based dairy equipment leader's IoT platform serving 30 to 40 farms, with custom charts and CSS-animated status indicators over WebSockets and REST APIs, keeping load under 2.5 seconds.",
      "Delivered a scheduled alert system on MVC architecture with validated React forms, cutting manual monitoring effort by 30%.",
      "Enforced WCAG accessibility and release quality with screen reader testing, ESLint, strict TypeScript, React unit tests, and BrowserStack checks in GitLab CI/CD, with chiller bug tickets running about 20% lower than the tank dashboard.",
      "Engineered reusable MongoDB alert schemas and Node.js CRUD endpoints behind the alert and dashboard views, reused by the backend team for chiller monitoring.",
    ],
    tags: [
      "React",
      "TypeScript",
      "JavaScript",
      "WebSockets",
      "REST",
      "Adobe Experience Manager",
      "SCSS",
      "Jest",
      "GitLab CI/CD",
      "WCAG",
      "Lighthouse",
    ],
    moments: [
      {
        t: "A component kit instead of one-off pages",
        d: "The pharma client's authors needed to keep editing 12+ sites in English and Japanese. SCSS design tokens and reusable components on Adobe Experience Manager cut build effort per page by 40% and let each site ship 30% faster.",
      },
      {
        t: "A moving target",
        d: "Projects changed every month. Building each component once meant the next site started from a shelf, not a blank file.",
      },
      {
        t: "Real-time dashboards for 30 to 40 farms",
        d: "Live tank and chiller readings arrive over WebSockets with REST for everything else, loading in under 2.5 seconds. A scheduled alert system with validated forms cut manual monitoring by 30%. The chiller dashboard reused the tank dashboard's architecture and had about 20% fewer bug tickets.",
      },
      {
        t: "Leading a team of eight",
        d: "I worked with three or four developers at a time: broke designs into components, delegated, ran code reviews and architecture training, and fixed problems alongside them. Post-merge defects dropped 25% and new developers were productive in two weeks.",
      },
    ],
  },
  {
    id: "ra",
    folder: "03 Research Assistant",
    role: "Research Assistant",
    company: "George Mason University",
    period: "July 2026 to present",
    location: "Fairfax, VA",
    kind: "AI-assisted data modeling",
    summary:
      "Designing an AI-assisted data modeling workflow with a human in the loop for a 60-student graduate database course.",
    impact: [
      { v: "60", l: "students in the course it supports" },
      { v: "HITL", l: "human-validated schema designs" },
    ],
    bullets: [
      "Designed an AI-assisted data modeling workflow on GPT and the Lucidchart MCP, with human-in-the-loop validation of relational schema designs, documented for students in a 60-student graduate database course.",
      "Benchmarked AI data-modeling tools against reference solutions developed with the professor and her ER notation, iterating through error analysis to select the best-fit workflow.",
      "Rebuilding the PLAIT lab website in WordPress, restructuring multiple page templates with responsive, accessible design while preserving the legacy site structure.",
    ],
    tags: ["GPT", "Lucidchart MCP", "Data modeling", "ERD/EER", "WordPress"],
  },
];

// Live production sites delivered at Solvative (public URLs).
export const deliveredSites = [
  { name: "Botox Cosmetic", kind: "Consumer site", url: "https://www.botoxcosmetic.com/" },
  { name: "Juvederm", kind: "Consumer site", url: "https://www.juvederm.com/" },
  { name: "Natrelle", kind: "Consumer site", url: "https://www.natrelle.com/" },
  { name: "My Kybella", kind: "Consumer site", url: "https://www.mykybella.com/" },
  { name: "The Look of 3", kind: "Campaign site", url: "https://www.thelookof3.com/" },
  { name: "Botox HCP", kind: "Healthcare-professional site", url: "https://www.botoxcosmetichcp.com/" },
  { name: "Juvederm HCP", kind: "Healthcare-professional site", url: "https://hcp.juvederm.com/" },
  { name: "HCP My Kybella", kind: "Healthcare-professional site", url: "https://hcp.mykybella.com/" },
];
