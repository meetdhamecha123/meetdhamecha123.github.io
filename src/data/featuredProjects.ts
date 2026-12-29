import { caseStudies, type CaseStudy } from "./caseStudies";

const hireSense: CaseStudy = {
  id: "hiresense", kind: "personal", title: "HireSense AI", tagline: "Telegram job discovery & resume matching",
  summary: "A private Telegram bot that finds relevant AI vacancies in busy recruitment groups. A separate LangGraph workflow extracts job requirements and explains how closely a candidate matches.",
  badges: ["Python 3.12", "LangGraph", "OpenAI Responses API", "SQLite"],
  description: "I built HireSense for job seekers who follow several Telegram groups. It surfaces original vacancies and referrals with their application links. An independent batch runner demonstrates how the same kind of unstructured post can become a scored candidate match.",
  status: "Personal project · on-demand chatbot and batch prototype",
  stack: [
    { layer: "Discovery", items: ["Python 3.12", "asyncio", "Telethon", "Telegram Bot API", "HTTPX", "regular expressions"] },
    { layer: "Extraction and matching", items: ["LangGraph", "OpenAI Responses API", "GPT-4o-mini", "Pydantic", "structured outputs"] },
    { layer: "Persistence and testing", items: ["SQLite", "SHA-256 cache versioning", "Pytest", "pytest-asyncio"] },
  ],
  features: [
    { title: "Problem statement", desc: "Vacancies and referrals sit alongside courses, promotions and unrelated roles. A job seeker needs the original description and application link before deciding whether to apply." },
    { title: "Proposed solution", desc: "Let the user search recruitment groups on demand and page through relevant posts. Use a separate candidate profile to explain which requirements match and which skills are missing." },
    { title: "LangGraph workflow", desc: "Screen each message locally, route eligible posts to structured extraction, then compare validated openings against the profile. The batch runner uses sample messages and mock extraction. The extraction service also supports the live OpenAI Responses API." },
    { title: "Key features", desc: "The private chatbot supports /start, /jobs, /more, /older, /model, /reset and /help. Search retains source references and application links, supports historical pagination, and places no geographic restriction on results." },
    { title: "Implementation challenges", desc: "Messages can advertise several openings, omit salary or experience, or repeat a vacancy. Telegram can rate-limit history requests. A changed candidate profile can make a previous score stale." },
    { title: "Engineering solutions", desc: "Validated a list of openings with a 12-field Pydantic schema, preserved missing values, handled Telegram wait responses and versioned cached results against message and profile changes." },
    { title: "Performance and cost optimization", desc: "Keyword screening keeps on-demand discovery local. In the extraction workflow, conditional routing, persistent caching, output-token caps and configurable usage limits control model calls." },
    { title: "Candidate scoring", desc: "The 100-point score allocates 60 points to technical skills, 25 to role relevance and 15 to experience. Configurable thresholds group openings into matched, review and rejected, with a skill-gap breakdown." },
    { title: "Testing strategy", desc: "Mock Telegram and OpenAI clients exercise filtering, structured extraction, scoring, authorization, pagination and error handling without requiring live accounts." },
  ],
  responsibilities: ["Designed both workflows, implemented asynchronous Telegram access and built the SQLite cache and usage records.", "Wrote the extraction prompts, Pydantic schemas, scoring rules and regression tests."],
  results: [
    { label: "Demonstrated search", after: "160 matching posts from 2,971 messages" },
    { label: "OpenAI calls during local discovery", after: "0" },
    { label: "Configured scan limit", after: "Up to 5,000 messages per group" },
    { label: "Recorded test run", after: "46 automated tests passed with mocked integrations" },
  ],
};

const documents: CaseStudy = {
  id: "document-intelligence", kind: "professional", title: "Document Intelligence System", tagline: "Page-cited document search",
  meta: "TeamOpine Solutions", badges: ["FastAPI", "Qdrant", "LangChain", "OCR"],
  summary: "I built document retrieval that lets users open the page behind an answer, including pages read with OCR.",
  description: "The service accepts PDFs, office documents and images. It tracks the source page during indexing so each answer can point back to the material used.",
  status: "Work project. Public demo and test results unavailable.",
  stack: [{ items: ["FastAPI", "LangChain", "Qdrant", "ChromaDB", "pgvector", "Ollama", "Tesseract OCR"] }],
  features: [{ title: "Architecture", desc: "Extract text or run OCR, index chunks with page metadata, retrieve by keyword and vector search, then return references alongside the answer." },
    { title: "Engineering decision", desc: "Preserve document boundaries during retrieval to keep tenants’ material separate. A local inference option supports isolated processing." }],
  responsibilities: ["Built the ingestion and retrieval pipeline and implemented page-level source attribution."],
};

const byId = (id: string) => caseStudies.find(project => project.id === id)!;
export const featuredProjects = [hireSense, byId("aivana"), byId("synapse"), byId("switchboard"), documents];
