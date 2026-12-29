import profile from "@/data/profile.json";

export default function ExperienceSection() {
  return <section className="portfolio-section" id="experience">
    <h2>Professional experience</h2>
    <div className="divide-y divide-border">{profile.jobs.map(job =>
      <article className="grid gap-3 py-5 first:pt-0 md:grid-cols-[15rem_1fr]" key={job.company}>
        <div><p className="text-sm font-mono text-primary">{job.company}</p>
          <h3 className="mt-1 text-xl font-semibold">{job.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{job.dates}</p></div>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-primary">{job.bullets.map(line => <li key={line}>{line}</li>)}</ul>
      </article>)}</div>
  </section>;
}
