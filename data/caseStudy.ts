/**
 * Content for the CommitPilot × DocuMind featured project and its case study
 * page. Everything here is plain data so the home-page teaser and the
 * /case-studies/commitpilot page stay in sync.
 */

export const CASE_STUDY_PATH = "/case-studies/commitpilot";

export const caseStudyLinks = {
  myGithub: "https://github.com/RohabAmir",
  commitPilot: "https://github.com/RohabAmir/commit-pilot",
  documind: "https://github.com/RohabAmir/documind",
  firstPr: "https://github.com/RohabAmir/documind/pull/1",
};

/** The daily-run log shown in the terminal visuals. */
export const terminalLines: { text: string; tone?: "accent" | "ok" | "pr" }[] = [
  { text: "attempt 1/3: planning with haiku", tone: "accent" },
  { text: "plan: Add X-Request-ID middleware (4 files)" },
  { text: "make check ............ passed", tone: "ok" },
  { text: "opened PR #1 → waiting for CI", tone: "pr" },
  { text: "CI: backend ✓  frontend ✓", tone: "ok" },
  { text: "merged PR #1 into documind/main", tone: "ok" },
];

export const headlineStats = [
  { value: "107", label: "Roadmap items" },
  { value: "7", label: "Product phases" },
  { value: "2", label: "Quality gates" },
  { value: "1/day", label: "Tested PRs" },
];

export const techStack = [
  "Claude API",
  "Claude Code",
  "GitHub Actions",
  "FastAPI",
  "PostgreSQL + pgvector",
  "Next.js",
  "TypeScript",
  "RAG",
];

export const tocSections = [
  { id: "idea", label: "The idea" },
  { id: "loop", label: "How it works" },
  { id: "decisions", label: "Engineering decisions" },
  { id: "documind", label: "Meet DocuMind" },
  { id: "value", label: "Business value" },
  { id: "results", label: "Day 1 results" },
  { id: "role", label: "My role" },
];

/* ── 01 · the idea ─────────────────────────────────────────────────────── */

export const ideaPillars = [
  {
    icon: "plug",
    title: "Plug into any repo",
    body: "Point it at a repository through settings alone. No code changes in the target project.",
  },
  {
    icon: "map",
    title: "Roadmap-driven",
    body: "It works through ROADMAP.md in order, splits big items, and ticks them off.",
  },
  {
    icon: "flask",
    title: "Tests are the gate",
    body: "Nothing reaches main unless the project's own tests and CI pass.",
  },
  {
    icon: "receipt",
    title: "Everything is tracked",
    body: "Every change is a PR with a reason, a history log, and a run summary.",
  },
] as const;

/* ── 02 · the loop ─────────────────────────────────────────────────────── */

export type LoopStep = {
  title: string;
  detail: string;
  kind?: "gate" | "done";
};

export const loopSteps: LoopStep[] = [
  { title: "Scheduled trigger", detail: "A GitHub Actions cron wakes it up every day." },
  { title: "Read the repo", detail: "Code, roadmap, project rules and the history of past changes." },
  { title: "Claude implements one item", detail: "The feature and its tests, via Claude Code." },
  { title: "Safety checks", detail: "Allowed paths only, protected folders blocked, file count capped." },
  { title: "Gate 1 · local tests", detail: "Lint, type checks and unit tests must pass.", kind: "gate" },
  { title: "Open a pull request", detail: "Its own branch, labels, and an explanation of what changed and why." },
  { title: "Gate 2 · the repo's CI", detail: "Branch protection requires the project's CI to be green.", kind: "gate" },
  { title: "Auto-merge to main", detail: "Branch deleted, roadmap item ticked off.", kind: "done" },
];

export const failurePaths = [
  {
    tone: "info",
    title: "Output is untrusted",
    body: "The bot can never touch .git/ or its own CI workflows, whatever the model returns.",
    at: "Step 4",
  },
  {
    tone: "warn",
    title: "Tests fail at gate 1?",
    body: "Roll back, send the error back to the model, and retry up to 3 times. The final retry can escalate to a stronger model.",
    at: "Step 5",
  },
  {
    tone: "danger",
    title: "CI red at gate 2?",
    body: "The PR is closed with a comment. Main stays green, and tomorrow starts fresh.",
    at: "Step 7",
  },
] as const;

/* ── 03 · engineering decisions ────────────────────────────────────────── */

export const decisions = [
  {
    icon: "shield",
    title: "Guardrails first",
    body: "Model output is treated as untrusted input: paths are checked, protected folders blocked, and each change is capped in size.",
    why: "An agent with write access is only as safe as the boundary around it.",
  },
  {
    icon: "key",
    title: "Least privilege",
    body: "A fine-grained token scoped to one repository, with only Contents and Pull requests permissions.",
    why: "If something goes wrong, the blast radius is one repo, not an organisation.",
  },
  {
    icon: "route",
    title: "Cost-aware routing",
    body: "The cheapest model does the daily work. A stronger model only steps in when the cheap one fails.",
    why: "Most roadmap items are small; paying for the strongest model every day is waste.",
  },
  {
    icon: "cpu",
    title: "Two engines",
    body: "Claude API with structured JSON output, or the Claude Code CLI on a subscription, behind one shared pipeline.",
    why: "The engine is swappable; the guardrails and gates never change.",
  },
  {
    icon: "brain",
    title: "Memory without a DB",
    body: "A versioned history file in the repo stops the agent from repeating itself.",
    why: "State lives next to the code, reviewed and versioned like everything else.",
  },
  {
    icon: "chart",
    title: "Observable",
    body: "Every run logs tokens, cost, retries and the outcome in the Actions run summary.",
    why: "You can't trust what you can't see. Every decision leaves a trace.",
  },
] as const;

/* ── 04 · DocuMind architecture ────────────────────────────────────────── */

export const architectureLayers = [
  {
    layer: "Frontend",
    nodes: [
      { title: "Next.js + TypeScript", detail: "dashboard · chat · uploads" },
      { title: "Typed API client", detail: "one place for all calls" },
    ],
  },
  {
    layer: "API",
    nodes: [{ title: "FastAPI · /api/v1", detail: "auth · tenants · API keys · rate limits" }],
  },
  {
    layer: "Services",
    nodes: [
      { title: "Ingestion", detail: "parse · chunk" },
      { title: "Retrieval", detail: "vector + keyword" },
      { title: "AI answers", detail: "RAG + citations", highlight: true },
    ],
  },
  {
    layer: "Data + AI",
    nodes: [
      { title: "PostgreSQL + pgvector", detail: "per-tenant isolation" },
      { title: "LLM provider layer", detail: "Claude · embeddings", highlight: true },
    ],
  },
];

export const ragPipeline = [
  { title: "Upload", detail: "PDF · DOCX" },
  { title: "Chunk", detail: "with overlap" },
  { title: "Embed", detail: "pgvector" },
  { title: "Retrieve", detail: "hybrid search" },
  { title: "Answer", detail: "with sources" },
];

/* ── 05 · business value ───────────────────────────────────────────────── */

export const useCases = [
  {
    icon: "users",
    team: "HR & People",
    body: "Instant answers from policies and handbooks.",
    query: "How many leave days carry over?",
  },
  {
    icon: "scale",
    team: "Legal & Compliance",
    body: "Find clauses across contracts, with the exact source.",
    query: "Which contracts auto-renew?",
  },
  {
    icon: "headset",
    team: "Customer Support",
    body: "Agents answer from the knowledge base, not memory.",
    query: "How do I reset 2FA for a client?",
  },
  {
    icon: "briefcase",
    team: "Sales & Ops",
    body: "Reuse proposals, SOPs and past answers in seconds.",
    query: "Our SLA terms for enterprise?",
  },
] as const;

export const valueProps = [
  { title: "Less searching", body: "Answers instead of folders" },
  { title: "Trust", body: "Every answer cites its source" },
  { title: "SaaS-ready", body: "Tenants · API keys · usage plans" },
];

/* ── 06 · results ──────────────────────────────────────────────────────── */

export const firstPrFiles = [
  { change: "+", path: "backend/app/core/request_id.py" },
  { change: "+", path: "backend/tests/test_request_id.py", note: "4 tests" },
  { change: "~", path: "backend/app/main.py" },
  { change: "✓", path: "ROADMAP.md", note: "item ticked" },
];

export const roadmapPhases = [
  { phase: "Foundation", progress: 100 },
  { phase: "Backend core", progress: 5 },
  { phase: "Auth & multi-tenancy", progress: 0 },
  { phase: "Retrieval (RAG)", progress: 0 },
  { phase: "AI answers + chat", progress: 0 },
  { phase: "Product UI", progress: 0 },
  { phase: "SaaS: plans, billing", progress: 0 },
  { phase: "Production readiness", progress: 0 },
];

/* ── 07 · role ─────────────────────────────────────────────────────────── */

export const roleSplit = [
  {
    who: "Me",
    verb: "designs the system",
    items: ["Product & idea", "Architecture", "The 107-item roadmap", "Weekly review of the agent's work"],
  },
  {
    who: "CommitPilot",
    verb: "ships it",
    items: ["Picks the next roadmap item", "Writes the feature + tests", "Retries on failure", "Opens a documented PR"],
  },
  {
    who: "CI",
    verb: "keeps it honest",
    items: ["Lint & type checks", "Unit tests", "Branch protection", "Merge only on green"],
  },
];
