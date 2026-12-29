import { ArrowUpRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { featuredProjects } from "@/data/featuredProjects";
import { caseStudies, type CaseStudy } from "@/data/caseStudies";
import { additionalProjects } from "@/data/additionalProjects";
import WorkflowDiagram from "./WorkflowDiagram";

const projectKinds = { personal: "Personal project", client: "Client project · Sattvam Soft", professional: "Professional project" };

function ProjectCard({ project }: { project: CaseStudy }) {
  return <article id={project.id} className="project-card">
    <p className="font-mono text-xs text-primary">{projectKinds[project.kind]}{project.meta && " · " + project.meta}</p>
    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.title}</h3>
    <p className="mt-1 text-sm font-medium">{project.tagline}</p>
    <p className="mt-3 leading-relaxed text-muted-foreground">{project.summary || project.description}</p>
    {project.id === "hiresense" && <p className="mt-4 border-l-2 border-primary pl-3 text-sm"><strong>160 relevant posts</strong> from 2,971 Telegram messages in a demonstrated search.</p>}
    <ul aria-label="Key technologies" className="mt-4 flex flex-wrap gap-2">{project.badges?.map(tag => <li className="tech-badge" key={tag}>{tag}</li>)}</ul>
    <details className="mt-4 border-t border-border pt-3">
      <summary className="text-sm font-semibold text-primary">Case study<span className="sr-only"> for {project.title}</span></summary>
      <CaseStudyBody project={project} />
    </details>
    <ProjectLinks project={project} />
  </article>;
}

function CaseStudyBody({ project }: { project: CaseStudy }) {
  return <div className="case-body">
        <div><h4>Project overview</h4><p>{project.description}</p></div>
        {project.status && <p>{project.status}</p>}
        {project.id === "hiresense" && <WorkflowDiagram />}
        {project.features.map(f => <div key={f.title}><h4>{f.title}</h4>{f.desc && <p>{f.desc}</p>}{f.points && <ul>{f.points.map(pt => <li key={pt}>{pt}</li>)}</ul>}</div>)}
        {project.stack && <div><h4>Technology stack</h4>{project.stack.map(row => <p key={row.items[0]}>{row.layer && <strong>{row.layer} · </strong>}{row.items.join(", ")}</p>)}</div>}
        {project.responsibilities && <div><h4>My contributions</h4><ul>{project.responsibilities.map(line => <li key={line}>{line}</li>)}</ul></div>}
        {project.results && <div><h4>Measurable results</h4><dl>{project.results.map(r => <div className="mb-2" key={r.label}><dt className="font-medium">{r.label}</dt><dd>{r.before && r.before + " → "}{r.after}</dd></div>)}</dl>{project.resultsNote && <p>{project.resultsNote}</p>}</div>}
      </div>;
}

function ProjectLinks({ project }: { project: CaseStudy }) {
  if (!project.links?.length) return null;
  return <div className="mt-4 flex flex-wrap gap-4">{project.links.map(link =>
    <a key={link.href} className="profile-link text-sm" href={link.href}>{link.label}<ArrowUpRight size={14}/></a>)}</div>;
}

export default function ProjectsSection() {
  return <section id="projects" className="portfolio-section"><h2>Featured projects</h2>
    <div className="grid items-start gap-4 md:grid-cols-2">{featuredProjects.map(p => <ProjectCard key={p.id} project={p} />)}</div>
  </section>;
}

function ProjectRow({ id, title, label, children }: { id?: string; title: string; label: string; children: ReactNode }) {
  return (
    <details id={id} className="group/row">
      <summary className="flex items-center gap-4 py-3.5 text-left [&::-webkit-details-marker]:hidden">
        <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <span className="font-semibold group-hover/row:text-primary group-open/row:text-primary">{title}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{label}</span>
        </span>
        <Plus size={16} aria-hidden="true" className="shrink-0 text-muted-foreground transition-transform group-open/row:rotate-45" />
      </summary>
      <div className="max-w-prose pb-6 text-sm leading-relaxed">{children}</div>
    </details>
  );
}

export function AdditionalProjects() {
  const otherStudies = caseStudies.filter(p => !featuredProjects.includes(p));
  const otherProjects = additionalProjects.filter(p => !featuredProjects.some(feature => feature.title === p.title));
  return (
    <section id="additional-projects" aria-labelledby="additional-heading" className="portfolio-section">
      <h2 id="additional-heading">Additional projects</h2>
      <div className="divide-y divide-border border-y border-border">
        {otherStudies.map(project => (
          <ProjectRow key={project.id} id={project.id} title={project.title} label={projectKinds[project.kind]}>
            <p className="font-medium">{project.tagline}</p>
            <CaseStudyBody project={project} />
            <ProjectLinks project={project} />
          </ProjectRow>
        ))}
        {otherProjects.map(project => (
          <ProjectRow key={project.title} title={project.title} label={project.stack.slice(0, 2).join(" · ")}>
            <p>{project.desc}</p>
            <p className="mt-3 text-xs text-muted-foreground">{project.stack.join(" · ")}</p>
          </ProjectRow>
        ))}
      </div>
    </section>
  );
}
