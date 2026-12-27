"use client";

import { projects } from "@/data/portfolio";
import { Marquee, ViewAll } from "./Marquee";

function Card({ p, clone }: { p: (typeof projects)[number]; clone?: boolean }) {
  return (
    <article className="card project-card">
      <h3 className="project-title">
        {p.logo && <img src={p.logo} alt="" className="project-logo" />}
        {p.name}
        {p.year && <span className="project-year">{p.year}</span>}
      </h3>
      <div className="preview">
        {p.image ? (
          <img src={p.image} alt={`Tampilan ${p.name}`} />
        ) : (
          <strong>{p.name}</strong>
        )}
      </div>
      <p className="muted">{p.description}</p>
      {p.stack.length > 0 && <p>{p.stack.join(", ")}</p>}
      <div className="project-links">
        {p.demo && (
          <a href={p.demo} target="_blank" tabIndex={clone ? -1 : undefined} rel="noopener noreferrer" className="btn solid">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <ellipse cx="12" cy="12" rx="4" ry="10" />
              <path d="M2 12h20" />
            </svg>
            Visit Website
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" tabIndex={clone ? -1 : undefined} rel="noopener noreferrer" className="btn">
            <i className="devicon-github-original" aria-hidden="true" />
            GitHub Repo
          </a>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div>
      <Marquee count={projects.length} render={(i, clone) => <Card p={projects[i]} clone={clone} />} />
      <ViewAll title="Semua project">
        <div className="project-grid">
          {projects.map((p) => <Card key={p.name} p={p} />)}
        </div>
      </ViewAll>
    </div>
  );
}