import { useState } from "react";
import { ArrowUpRight, Folder, FileText } from "lucide-react";
import { projectGroups, projects } from "../../data/projects";
import { skillFolders } from "../../data/skills";
import { deliveredSites } from "../../data/experience";

const EXT_COLORS = {
  jsx: ["#61DAFB", "#06222c"], js: ["#F7DF1E", "#2b2600"], ts: ["#3178C6", "#fff"], py: ["#3776AB", "#fff"],
  sql: ["#E48E00", "#fff"], md: ["#7A7F87", "#fff"], scss: ["#CD6799", "#fff"], html: ["#E34F26", "#fff"],
  css: ["#264DE4", "#fff"], json: ["#8A8F98", "#fff"], r: ["#276DC3", "#fff"], yml: ["#CB171E", "#fff"],
  aem: ["#EB1000", "#fff"], wp: ["#21759B", "#fff"], fig: ["#A259FF", "#fff"],
};

function Badge({ ext }) {
  const [bg, fg] = EXT_COLORS[ext] || ["#8A8F98", "#fff"];
  return (
    <span className="ext" style={{ background: bg, color: fg }} aria-hidden="true">
      {ext}
    </span>
  );
}

/* ---------- Skills: folders on the left, files on the right ---------- */
export function Skills() {
  const [sel, setSel] = useState(skillFolders[0].id);
  const folder = skillFolders.find((f) => f.id === sel);
  return (
    <div className="finder">
      <nav className="side" aria-label="Skill folders">
        <p className="side-h">Skills</p>
        {skillFolders.map((f) => (
          <button key={f.id} className={`side-i ${sel === f.id ? "on" : ""}`} onClick={() => setSel(f.id)} aria-current={sel === f.id}>
            <Folder size={16} />
            <span>{f.name}</span>
            <i>{f.items.length}</i>
          </button>
        ))}
      </nav>
      <div className="main">
        <h3 className="big">{folder.name}</h3>
        <p className="lead">{folder.blurb}</p>
        <ul className="rows" aria-label={`${folder.name} files`}>
          {folder.items.map((it) => (
            <li key={it.n} className="row">
              <Badge ext={it.ext} />
              <b>{it.n}</b>
              <em>{it.note}</em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Projects ---------- */
const KINDS = [
  { id: "work", label: "Work projects", tag: "Production", desc: "Shipped for real users or clients." },
  { id: "personal", label: "Personal projects", tag: "Personal", desc: "Built on my own, with public code." },
  { id: "academic", label: "Academic projects", tag: "Academic", desc: "Coursework at George Mason, with full reports." },
];
const kindOf = (id) => KINDS.find((k) => k.id === id);
const mix = (list) =>
  KINDS.map((k) => [k, list.filter((p) => p.kind === k.id).length]).filter(([, n]) => n).map(([k, n]) => `${n} ${k.tag.toLowerCase()}`).join(" · ");

export function Projects() {
  const [sel, setSel] = useState("ai");
  const list = projects.filter((p) => p.group === sel);
  return (
    <div className="finder">
      <nav className="side" aria-label="Project folders">
        <p className="side-h">Projects</p>
        {projectGroups.map((g) => (
          <button key={g.id} className={`side-i ${sel === g.id ? "on" : ""}`} onClick={() => setSel(g.id)} aria-current={sel === g.id}>
            <Folder size={16} />
            <span>
              {g.label}
              <em className="mixline">{mix(projects.filter((p) => p.group === g.id))}</em>
            </span>
            <i>{projects.filter((p) => p.group === g.id).length}</i>
          </button>
        ))}
      </nav>
      <div className="main">
        <h3 className="big">{projectGroups.find((g) => g.id === sel).label}</h3>
        <p className="lead">
          {sel === "ai" && "Three agent and RAG systems I built and evaluated end to end. Safety rules live in code, and every claim has a test behind it."}
          {sel === "web" && "Web applications I delivered in production, and what they changed."}
          {sel === "data" && "Data quality work from Kantar, plus coursework projects with full reports."}
        </p>
        {KINDS.filter((k) => list.some((p) => p.kind === k.id)).map((k) => (
          <section key={k.id} className={`kind k-${k.id}`}>
            <div className="kind-bar">
              <span className="kind-pill">{k.tag}</span>
              <h4 className="kind-h">{k.label} <i>{list.filter((p) => p.kind === k.id).length}</i></h4>
              <p className="kind-d">{k.desc}</p>
            </div>
            <div className="cards">
          {list.filter((p) => p.kind === k.id).map((p) => (
            <article key={p.name} className={`pcard k-${p.kind}`}>
              <span className="ptag">{kindOf(p.kind).tag}</span>
              <header>
                <h4>{p.name}</h4>
                <span>{p.tagline}</span>
              </header>
              <p>{p.summary}</p>
              {p.result && <p className="result">{p.result}</p>}
              {p.points.length > 0 && (
                <ul className="bullets small">
                  {p.points.map((t) => (<li key={t}>{t}</li>))}
                </ul>
              )}
              {p.sites && (
                <div className="sites compact">
                  {deliveredSites.map((s) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="site">
                      <span><b>{s.name}</b><em>{s.kind}</em></span>
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              )}
              <div className="chips">
                {p.stack.map((t) => (<span key={t} className="chip">{t}</span>))}
              </div>
              <div className="links">
                {p.links.map((l) => (
                  <a key={l.href} className="btn small" href={l.href} target="_blank" rel="noopener noreferrer">
                    {l.label.includes("PDF") ? <FileText size={14} /> : null}
                    {l.label} <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </article>
          ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
