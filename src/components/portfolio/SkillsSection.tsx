import profile from "@/data/profile.json";

export default function SkillsSection() {
  return <section id="skills" className="portfolio-section"><h2>Core technical skills</h2>
    <dl className="grid gap-5 sm:grid-cols-2">{Object.entries(profile.skills).map(([group, skills]) =>
      <div key={group}><dt className="mb-1 font-semibold">{group}</dt><dd className="text-sm leading-relaxed text-muted-foreground">{skills}</dd></div>)}</dl>
    <div className="mt-6"><h3 className="mb-1 font-semibold">Additional tools and technologies</h3>
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">Analytics and automation projects use Pandas, NumPy, scikit-learn, Power BI, DAX, Selenium, BeautifulSoup and n8n. I’ve also used React, TypeScript, FFmpeg, PyTorch, OpenCV and Google Cloud Storage for interfaces and media pipelines.</p></div>
  </section>;
}
