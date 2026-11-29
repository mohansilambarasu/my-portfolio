import { ArrowUpRight } from "lucide-react";
import { AppIcon } from "../desktop/Icons";
import { experience, deliveredSites } from "../../data/experience";
import { profile, resumes } from "../../data/profile";

/* ---------- Welcome ---------- */
export function Intro({ open }) {
  return (
    <div className="pad intro">
      <p className="kicker">Hey there!</p>
      <h3 className="big">I'm Mohan, a software engineer who ships production systems.</h3>
      <p>
        A good application still fails if the data behind it is wrong or nobody can use the
        interface. I've worked on both sides of that gap in production, and now I build LLM agents
        and RAG systems the same way: rules in code, every claim backed by an evaluation.
      </p>
      <div className="stats">
        {[
          ["3+", "years shipping production systems"],
          ["12+", "web applications led"],
          ["200+", "brands in a live data dashboard"],
          ["3", "AI systems with evals"],
        ].map(([v, l]) => (
          <div key={l} className="stat">
            <b>{v}</b>
            <span>{l}</span>
          </div>
        ))}
      </div>
      <div className="btns">
        <button className="btn primary" onClick={() => open("experience")}>See my work</button>
        <button className="btn" onClick={() => open("projects")}>Projects</button>
        <button className="btn" onClick={() => open("contact")}>Contact</button>
      </div>
    </div>
  );
}

/* ---------- Experience folder ---------- */
export function ExperienceFolder({ open }) {
  return (
    <div className="pad">
      <p className="lead">
        Three roles across frontend engineering, data quality and AI-assisted data modeling. Open a
        folder for what I did, and what it changed.
      </p>
      <div className="folders">
        {experience.map((e) => (
          <button key={e.id} className="folder-item" onDoubleClick={() => open(`exp-${e.id}`)} onClick={(ev) => ev.detail === 1 && matchMedia("(pointer: coarse)").matches && open(`exp-${e.id}`)} onKeyDown={(ev) => ev.key === "Enter" && open(`exp-${e.id}`)}>
            <AppIcon id="experience" size={72} />
            <span className="fname">{e.folder}</span>
            <span className="fsub">{e.role}</span>
            <span className="fsub">{e.period}</span>
          </button>
        ))}
      </div>
      <p className="hint">Double-click (or tap) a folder to open it.</p>
    </div>
  );
}

/* ---------- One experience folder ---------- */
export function ExperienceDetail({ id }) {
  const e = experience.find((x) => x.id === id);
  return (
    <div className="pad detail">
      <div className="d-head">
        <h3 className="big">{e.role}</h3>
        <p className="d-meta">
          {e.company} · {e.period} · {e.location}
        </p>
        <p className="lead">{e.summary}</p>
      </div>

      <h4 className="sec">Impact</h4>
      <div className="impact">
        {e.impact.map((m) => (
          <div key={m.l} className="tile">
            <b>{m.v}</b>
            <span>{m.l}</span>
          </div>
        ))}
      </div>

      <h4 className="sec">What I did</h4>
      <ul className="bullets">
        {e.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>

      {e.id === "solvative" && (
        <>
          <h4 className="sec">Web applications delivered (live)</h4>
          <div className="sites">
            {deliveredSites.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="site">
                <span>
                  <b>{s.name}</b>
                  <em>{s.kind}</em>
                </span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </>
      )}

      <div className="chips">
        {e.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>

      {e.moments && (
        <>
          <h4 className="sec">Key moments</h4>
          <ul className="moments">
            {e.moments.map((m) => (
              <li key={m.t}>
                <b>{m.t}</b>
                <span>{m.d}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

/* ---------- About ---------- */
export function About({ open }) {
  return (
    <div className="pad about">
      <h3 className="big">Hey there! I'm a software engineer with 3+ years shipping production systems.</h3>
      <p className="lead">
        From real-time frontend applications to data-quality workflows, and now LLM agents and RAG
        systems. M.S. Applied Information Technology, George Mason University, 4.0 GPA.
      </p>

      <blockquote className="belief">
        <b>Something I believe:</b> a good software application still fails if the data behind it is
        wrong or nobody can use the interface. I've worked on both sides of that gap in production.
      </blockquote>

      <div className="cols">
        <section>
          <h4 className="sec">Frontend, at Solvative</h4>
          <ul className="bullets">
            <li>Architected a component-first front end that cut build effort per page by 40%.</li>
            <li>Led a team that shipped 12+ production web applications, each 30% faster.</li>
            <li>Built real-time WebSocket dashboards for a 30-to-40-farm IoT platform that load in under 2.5 seconds.</li>
            <li>Profiled with Lighthouse and Chrome DevTools, optimized with code splitting and lazy loading, and enforced strict TypeScript, unit tests and accessibility checks in CI.</li>
          </ul>
        </section>
        <section>
          <h4 className="sec">Data, at Kantar</h4>
          <ul className="bullets">
            <li>Translated a global spirits client's requirements into KPI specs.</li>
            <li>Wrote the SQL checks and Python tooling behind their live dashboard (200+ brands) and shipped it with zero post-release data errors.</li>
            <li>Learned to start from the business problem, not the technology.</li>
          </ul>
        </section>
      </div>

      <h4 className="sec">Beyond writing code</h4>
      <p>
        I make architectural decisions, evaluate trade-offs, mentor developers and take ownership of
        delivery.
      </p>

      <h4 className="sec">Now: AI engineering</h4>
      <p>
        I build agentic systems like production software: safety rules enforced in code, not
        prompts, and every claim backed by an evaluation.
      </p>

      <div className="btns">
        <button className="btn primary" onClick={() => open("projects")}>See the AI projects</button>
        <button className="btn" onClick={() => open("contact")}>Get in touch</button>
      </div>
    </div>
  );
}

/* ---------- Resume ---------- */
export function Resume() {
  return (
    <div className="pad">
      <p className="lead">Same person, three focuses. Pick the one that fits the role.</p>
      <ul className="files">
        {resumes.map((r) => (
          <li key={r.file}>
            <a href={r.href} target="_blank" rel="noopener noreferrer" className="file">
              <span className="pdf" aria-hidden="true"><i>PDF</i></span>
              <span className="txt">
                <b>{r.label} resume</b>
                <em>{r.note}</em>
              </span>
              <ArrowUpRight size={16} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Contact ---------- */
export function Contact() {
  const copy = () => navigator.clipboard?.writeText(profile.email);
  return (
    <div className="pad contact">
      <p className="lead">
        {profile.openTo} {profile.auth}
      </p>
      <dl className="mail">
        <div><dt>To</dt><dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>
        <div><dt>GitHub</dt><dd><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/mohansilambarasu</a></dd></div>
        <div><dt>LinkedIn</dt><dd><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/mohan-silambarasu-elangkumaran</a></dd></div>
        <div><dt>Based in</dt><dd>{profile.location}, open to relocation</dd></div>
      </dl>
      <div className="btns">
        <a className="btn primary" href={`mailto:${profile.email}`}>Send an email</a>
        <button className="btn" onClick={copy}>Copy address</button>
      </div>
    </div>
  );
}
