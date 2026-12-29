import { ArrowDown } from "lucide-react";

const paths = [
  { title: "On-demand Telegram search", steps: ["Private chat command or search intent", "Telethon reads group history", "Local keywords screen vacancies and referrals", "Bot returns paginated posts with source links"] },
  { title: "Sample batch runner", steps: ["Sample messages and SQLite cache check", "Keyword node skips irrelevant messages", "Extraction node validates job fields with Pydantic (mock in runner)", "Matching node scores candidate fit", "Store results and write JSON report"] },
];

export default function WorkflowDiagram() {
  return <figure className="my-5 rounded-lg border border-border bg-background p-4">
    <figcaption className="mb-4 font-semibold">System architecture</figcaption>
    <div className="grid gap-5 sm:grid-cols-2">{paths.map(path => <div key={path.title}>
      <p className="mb-3 font-mono text-xs text-primary">{path.title}</p>
      <ol>{path.steps.map((step, index) => <li key={step}>
        {index > 0 && <ArrowDown aria-hidden="true" size={16} className="mx-auto my-1 text-primary" />}
        <div className="rounded-md border border-border bg-card p-2 text-center text-sm">{step}</div>
      </li>)}</ol></div>)}</div>
  </figure>;
}
