// Single source of truth for the portfolio. Wording follows the finalized resumes.

export const BASE = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export const profile = {
  name: "Mohan Silambarasu Elangkumaran",
  short: "Mohan",
  headline:
    "Software Engineer | 3+ Years Shipping Production Systems | Building LLM Agents & RAG Systems | Python · LangGraph | M.S. Information Technology ’26",
  email: "mohansilambarasu.e@gmail.com",
  github: "https://github.com/mohansilambarasu",
  linkedin: "https://linkedin.com/in/mohan-silambarasu-elangkumaran",
  location: "Fairfax, Virginia",
  timezone: "America/New_York",
  openTo: "Full-time and contract roles across the U.S.",
  auth: "Currently authorized to work in the U.S.",
};

export const resumes = [
  {
    label: "AI Engineer",
    file: "Mohan_Silambarasu_Elangkumaran_AI_Resume.pdf",
    note: "Agents, RAG, LLM evaluation",
  },
  {
    label: "Frontend Engineer",
    file: "Mohan_Silambarasu_Elangkumaran_Frontend_Resume.pdf",
    note: "React, TypeScript, AEM",
  },
  {
    label: "Data Analytics",
    file: "Mohan_Silambarasu_Elangkumaran_Data_Resume.pdf",
    note: "SQL, Python, data quality",
  },
].map((r) => ({ ...r, href: `${BASE}${r.file}` }));
