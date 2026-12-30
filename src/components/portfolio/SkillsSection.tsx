import profile from "@/data/profile.json";

export default function SkillsSection() {
  return <section id="skills" className="portfolio-section"><h2>Core technical skills</h2>
    <dl className="grid gap-5 sm:grid-cols-2">{Object.entries(profile.skills).map(([group, skills]) =>
      <div key={group}><dt className="mb-1 font-semibold">{group}</dt><dd className="text-sm leading-relaxed text-muted-foreground">{skills}</dd></div>)}</dl>
    <div className="mt-6"><h3 className="mb-1 font-semibold">Additional tools and technologies</h3>
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">I used React for the dashboards in KathaToon AI, Pixtura and Synapse. Pandas, NumPy and scikit-learn support my churn prediction and demand forecasting work, and PyTorch and OpenCV run the video upscaling pipeline. I’ve also used FFmpeg, Power BI, DAX, Selenium, BeautifulSoup and n8n for media, reporting and automation.</p></div>
  </section>;
}
