/**
 * Case studies.
 *
 * Every figure on this page is taken from the public README of the linked
 * repository. Nothing here is a client engagement: all three are personal
 * projects / prototypes and are labelled as such in the UI.
 */

export type ArchNode = { title: string; detail?: string; accent?: boolean };
export type ArchStage = { label: string; nodes: ArchNode[] };

export type Metric = { value: string; label: string; note?: string };
export type Bar = { label: string; value: number; display: string; highlight?: boolean };

export type Project = {
  slug: string;
  index: string;
  title: string;
  codename: string;
  category: string;
  status: string[];
  summary: string;
  cardPoints: string[];
  problem: string;
  whyItMatters: string[];
  solution: string;
  solutionPoints: { title: string; body: string }[];
  architecture: { caption: string; stages: ArchStage[] };
  stack: { group: string; items: string[] }[];
  implementation: { title: string; body: string }[];
  evidence: { intro: string; metrics: Metric[] };
  chart?: { title: string; caption: string; unit: string; min: number; bars: Bar[] };
  sample: { title: string; caption: string; language: string; content: string };
  decisions: { decision: string; why: string }[];
  limitations: string[];
  disclaimer: string;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    slug: "fmcg-retailer-intelligence",
    index: "01",
    title: "FMCG Retailer Intelligence Platform",
    codename: "Sales Growth Copilot",
    category: "Enterprise AI application · Agentic workflow",
    status: ["Personal project", "Working prototype", "Synthetic data"],
    summary:
      "A mobile-first intelligence platform for FMCG field sales: every retailer is scored, every recommendation explains itself, and an AI coach answers questions from real, territory-scoped data — with citations.",
    cardPoints: [
      "Explainable retailer scoring & next-best-action engine",
      "LangGraph coach over 11 read-only, scoped tools",
      "Audited order path with idempotent submission",
    ],
    problem:
      "A field salesperson covers hundreds of retail outlets against daily and monthly targets, often with paper beat plans and memory. Who to visit next is decided by habit, store knowledge leaves with the person, push lists ignore each retailer's buying pattern, and nobody records whether a suggestion was accepted — so the organisation can't tell whether any of it works.",
    whyItMatters: [
      "Visits are the scarcest resource in field sales; spending them on the wrong outlets directly costs revenue.",
      "Retailer knowledge that lives in people's heads is lost on every reassignment.",
      "Generic recommendations get ignored. Without a feedback loop there is no way to improve them or to justify further investment.",
    ],
    solution:
      "Raw sales data becomes ranked, explainable actions. Deterministic engines do the scoring and recommending; the LLM is confined to explaining results that tools have already computed, so numbers never come from the model.",
    solutionPoints: [
      {
        title: "Retailer intelligence",
        body: "Every outlet gets a transparent 0–100 potential score from seven weighted, individually stored factors, plus a briefing that separates observed facts from inferences.",
      },
      {
        title: "Recommendation engine",
        body: "Six explainable generators — replenishment, cross-sell, category gap, upsell, bundle, new product — each with a fact-filled reason, stored evidence and a data-support confidence. Out-of-stock items are filtered at read time.",
      },
      {
        title: "Next best action",
        body: "A versioned weighted model ranks one primary action per retailer using opportunity, potential, urgency, target gap, travel efficiency and overdue follow-ups — and says why in plain language.",
      },
      {
        title: "AI sales coach",
        body: "A LangGraph agent classifies intent, runs read-only territory-scoped tools and streams which tools ran and what they returned. Synthesis uses an optional LLM, with deterministic templates as fallback.",
      },
      {
        title: "Closed measurement loop",
        body: "Every recommendation event (viewed, accepted, rejected, modified) is recorded. Acceptance analytics and an A/B assignment framework report descriptive comparisons — no causal or ROI claims.",
      },
    ],
    architecture: {
      caption:
        "Request path from the mobile web client to PostgreSQL. The agent layer reads only through scoped services; the LLM call is optional and never touches the database.",
      stages: [
        {
          label: "Client",
          nodes: [
            { title: "Next.js 15 frontend", detail: "Mobile-first · 12 routes" },
            { title: "Coach chat", detail: "SSE stream reader" },
          ],
        },
        {
          label: "API",
          nodes: [
            { title: "FastAPI /api/v1", detail: "JWT · RBAC · rate limit" },
            { title: "Territory scoping", detail: "Centralised data scope" },
          ],
        },
        {
          label: "Intelligence",
          nodes: [
            { title: "Retailer score", detail: "retailer-score-v1" },
            { title: "Recommendations", detail: "reco-baseline-v1" },
            { title: "Next best action", detail: "nba-v1" },
          ],
        },
        {
          label: "Agent",
          nodes: [
            { title: "LangGraph coach", detail: "classify → tools → synthesize", accent: true },
            { title: "Tool gateway", detail: "11 read-only tools", accent: true },
            { title: "LLM synthesis", detail: "Optional · template fallback" },
          ],
        },
        {
          label: "Data & Ops",
          nodes: [
            { title: "PostgreSQL 16", detail: "Ledger · audit · AI log" },
            { title: "Prometheus + Grafana", detail: "HTTP & business metrics" },
          ],
        },
      ],
    },
    stack: [
      { group: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS"] },
      { group: "Backend", items: ["Python 3.12", "FastAPI", "SQLAlchemy 2", "Alembic", "Pydantic v2"] },
      { group: "AI / Agents", items: ["LangGraph", "Tool gateway", "DeepSeek (optional)", "SSE streaming"] },
      { group: "Data", items: ["PostgreSQL 16", "Unified transactions ledger"] },
      { group: "Ops", items: ["Docker Compose", "GitHub Actions CI", "Prometheus", "Grafana"] },
    ],
    implementation: [
      {
        title: "Numbers never come from the model",
        body: "The coach's only data path is a gateway of read-only tools that return SQL or deterministic results with the user's scope injected. The LLM prompt only explains those results, and every interaction — query, tool calls, model, latency, tokens — is logged against a daily token budget.",
      },
      {
        title: "A money path that can't double-apply",
        body: "Orders move draft → review → explicit confirm → submit. Out-of-stock lines are rejected when set, prices are snapshotted from the active price list, and an idempotency key makes retries on flaky mobile networks safe.",
      },
      {
        title: "One function owns data access",
        body: "Territory scoping (salesperson → own retailers, manager → team, distributor → served retailers) lives in a single dependency, so a new endpoint can't forget the filter.",
      },
      {
        title: "Explainable first, ML later",
        body: "Scoring, co-occurrence cross-sell and median purchase cycles are deliberately transparent. A gradient-boosted model is deferred until it can beat this measurable baseline.",
      },
    ],
    evidence: {
      intro: "Verification recorded in the repository — not business outcomes.",
      metrics: [
        { value: "54", label: "Backend tests passing", note: "pytest, in-memory SQLite" },
        { value: "127", label: "Live API sweep checks", note: "Against the running Docker stack" },
        { value: "11", label: "Read-only agent tools", note: "Territory-scoped" },
        { value: "0", label: "Frontend type errors", note: "Production build, 12 routes" },
      ],
    },
    sample: {
      title: "Next-best-action scoring (versioned in code)",
      caption: "The ranking is a transparent weighted formula, so every recommendation can be explained to the salesperson.",
      language: "text",
      content: `score = 0.35·Opportunity + 0.15·Potential + 0.15·Urgency
      + 0.15·TargetGap   + 0.10·Efficiency + 0.10·Timeliness

Opportunity = open recommendation value × 90-day conversion rate
Efficiency  = haversine detour estimate from territory centroid
Timeliness  = an overdue follow-up exists`,
    },
    decisions: [
      { decision: "LLM as a synthesis layer only", why: "Structurally limits hallucination; a deterministic fallback keeps the product usable with no API key." },
      { decision: "Unified transactions ledger", why: "Every engine reads from one source of truth, so numbers agree across screens." },
      { decision: "Synthetic, seeded dataset", why: "Reproducible demos and tests with zero real-data privacy exposure." },
    ],
    limitations: [
      "Travel efficiency uses haversine estimates — no map routing yet.",
      "No offline / PWA support; frontend has no unit or E2E suite yet.",
      "Local Docker deployment only; no production IaC.",
    ],
    disclaimer:
      "Independent proposed solution built on fictional, synthetically generated data. Not affiliated with, commissioned by or deployed at any FMCG company.",
    links: [{ label: "View repository", href: "https://github.com/govindaraj-mn/hul-sales-improvement-app" }],
  },
  {
    slug: "incident-intelligence",
    index: "02",
    title: "AI Incident Response Intelligence",
    codename: "Incident-RAG",
    category: "Retrieval-augmented generation · AIOps",
    status: ["Personal project", "Research prototype", "Public benchmark data"],
    summary:
      "Grounded root-cause analysis for Kubernetes incidents. Hybrid retrieval finds the evidence — logs, events, alerts — and a constrained LLM produces a cited diagnosis, or says there isn't enough evidence.",
    cardPoints: [
      "Dense + BM25 + RRF fusion + MMR re-ranking",
      "Cited ROOT CAUSE / EVIDENCE / CONFIDENCE output",
      "Leak-aware evaluation and failure analysis",
    ],
    problem:
      "When an alert fires — \"orders 5xx spiked to 8% right after a rollout\" — an on-call engineer has to dig through pod logs, Kubernetes events and metrics to find a cause. A chatbot that answers confidently without evidence is worse than useless during an incident.",
    whyItMatters: [
      "Time to diagnosis drives the length and cost of an outage.",
      "An ungrounded answer sends responders down the wrong path at the worst moment.",
      "Most RAG demos measure whether the answer sounds plausible; reliability depends on whether retrieval found the right evidence.",
    ],
    solution:
      "A retrieval pipeline built up in measured steps — dense baseline, BM25, reciprocal-rank fusion, then MMR diversity — feeding a generation prompt that forces structure, citations and an explicit \"insufficient evidence\" fallback.",
    solutionPoints: [
      {
        title: "Hybrid retrieval",
        body: "Dense (all-MiniLM-L6-v2 on FAISS) and BM25 each return a top-100 over evidence documents, fused with RRF (K=60), shortlisted to 30 and re-ranked with MMR (λ=0.9) to a diverse top-5.",
      },
      {
        title: "Grounded generation",
        body: "The prompt requires ROOT CAUSE, EVIDENCE, CONFIDENCE and LIMITATIONS sections with numbered citations. Two backends: local Ollama (qwen3:8b) and Gemini Flash.",
      },
      {
        title: "Leak-aware evaluation",
        body: "Queries use only the alert title and summary — never descriptions that give away the answer — and are scored on Scenario Recall@5 and required-keyword coverage.",
      },
      {
        title: "Failure analysis",
        body: "Each miss is replayed through the pipeline to locate where it fails — recall or ranking — so improvements target the real bottleneck.",
      },
    ],
    architecture: {
      caption:
        "Offline indexing on the left; at query time two retrievers are fused, diversified and passed to a grounded generator.",
      stages: [
        {
          label: "Ingest",
          nodes: [
            { title: "SRE corpus", detail: "319 incident scenarios" },
            { title: "Normalise", detail: "Alerts · scenarios · evidence" },
            { title: "Chunk", detail: "500 words / 100 overlap" },
          ],
        },
        {
          label: "Index",
          nodes: [
            { title: "Embeddings", detail: "all-MiniLM-L6-v2" },
            { title: "FAISS IndexFlatIP", detail: "4,521 chunks" },
            { title: "BM25", detail: "Lexical index" },
          ],
        },
        {
          label: "Retrieve",
          nodes: [
            { title: "Dense top-100", detail: "Evidence-only" },
            { title: "BM25 top-100", detail: "Evidence-only" },
            { title: "RRF fusion", detail: "K = 60 → shortlist 30", accent: true },
          ],
        },
        {
          label: "Re-rank",
          nodes: [{ title: "MMR", detail: "λ = 0.9 → top-5 evidence", accent: true }],
        },
        {
          label: "Generate",
          nodes: [
            { title: "Grounded prompt", detail: "Gemini Flash / Ollama" },
            { title: "Cited diagnosis", detail: "Root cause · evidence · confidence · limits" },
          ],
        },
      ],
    },
    stack: [
      { group: "Retrieval", items: ["FAISS", "BM25", "Sentence-Transformers", "RRF", "MMR"] },
      { group: "Generation", items: ["Gemini Flash", "Ollama · qwen3:8b", "Structured prompting"] },
      { group: "Serving", items: ["Python", "FastAPI /query", "pytest"] },
      { group: "Evaluation", items: ["Recall@5", "Keyword coverage", "Failure replay"] },
    ],
    implementation: [
      {
        title: "Each retrieval step is its own module with its own eval",
        body: "Dense, BM25, hybrid RRF and hybrid + MMR are separate modules, so every change is measured against the previous one rather than judged by eye.",
      },
      {
        title: "Diagnosing the misses",
        body: "Of the 83 misses, 98% were ranking failures, not recall failures: the right evidence was in both top-100 lists but sat at fused rank 6–30 behind a same-family confuser. That rules out \"retrieve more\" and points at discrimination within a family.",
      },
      {
        title: "Negative results kept",
        body: "An off-the-shelf MS-MARCO cross-encoder scored lower (0.68) than RRF + MMR, and committing to a single scenario collapsed to 0.51. Both are documented instead of hidden.",
      },
      {
        title: "Generation measured across a sample",
        body: "A generation eval records structure, citations, keyword coverage, abstention and latency per incident, alongside whether retrieval hit — separating retrieval failures from generation failures.",
      },
    ],
    evidence: {
      intro: "Benchmarks reported in the repository on 319 incidents (generation eval: n = 30, seed 0).",
      metrics: [
        { value: "0.74", label: "Scenario Recall@5", note: "236 / 319, hybrid + MMR" },
        { value: "1.00", label: "Output structure", note: "All 4 required sections" },
        { value: "0.87", label: "Citation rate", note: "Generation eval" },
        { value: "98%", label: "Misses due to ranking", note: "Not recall — from failure replay" },
      ],
    },
    chart: {
      title: "Retrieval variants — Scenario Recall@5",
      caption: "319 incidents, evidence-only retrieval. Source: repository benchmark table.",
      unit: "",
      min: 0.45,
      bars: [
        { label: "Hybrid RRF + MMR λ=0.9", value: 0.7398, display: "0.740", highlight: true },
        { label: "Hybrid + MMR λ=0.5", value: 0.7304, display: "0.730" },
        { label: "Cross-encoder + MMR", value: 0.6834, display: "0.683" },
        { label: "Chunk-level RRF, no MMR", value: 0.6614, display: "0.661" },
        { label: "Scenario-aggregated", value: 0.652, display: "0.652" },
        { label: "Single-scenario commit", value: 0.511, display: "0.511" },
      ],
    },
    sample: {
      title: "Worked example from the repository",
      caption: "Leak-free query → hybrid + MMR top-5 (all from the correct scenario) → grounded output. Abridged.",
      language: "text",
      content: `QUERY  Gateway p99 latency 1520ms with upstream transit
       inflation. What is the likely cause?

ROOT CAUSE   Network chaos delay injected on gateway pods
             (1500ms latency, 200ms jitter via tc netem).
EVIDENCE     [1] NetworkChaosInjected event
             [2] 1446ms upstream transit inflation, 0% loss
             [3] GatewayLatencyP99 firing at 1520ms
CONFIDENCE   High
LIMITATIONS  Evidence does not show who triggered the
             experiment or when it is scheduled for removal.`,
    },
    decisions: [
      { decision: "Evaluate retrieval before blaming generation", why: "A fluent answer over the wrong evidence is the most dangerous failure mode." },
      { decision: "Force an \"insufficient evidence\" path", why: "In operations, abstaining is better than a confident guess." },
      { decision: "Keep the embedding model small", why: "MiniLM is fast and cheap; the failure analysis shows the bottleneck is ranking, not embedding quality." },
    ],
    limitations: [
      "Analysis and recommendation only — the system does not execute remediation. Approval-gated remediation is a design direction, not implemented.",
      "Keyword coverage is a lexical lower bound; LLM-judged faithfulness is the next metric.",
      "Practical ceiling with current signals is ≈0.74; next levers are an in-domain re-ranker and query expansion.",
    ],
    disclaimer:
      "Built and evaluated on a public SRE incident corpus. Not deployed in a production on-call environment.",
    links: [{ label: "View repository", href: "https://github.com/govindaraj-mn/incident-rag" }],
  },
  {
    slug: "support-ticket-intelligence",
    index: "03",
    title: "Support Ticket Intelligence",
    codename: "Ticket-Intel",
    category: "Production NLP · MLOps",
    status: ["Personal project", "Deployable service", "Public dataset"],
    summary:
      "Automatic triage of support tickets into Incident, Problem, Request or Change — shipped as a containerised, observable API on Kubernetes. The model was chosen by measurement, not by complexity.",
    cardPoints: [
      "TF-IDF + Linear SVM beat DistilBERT + LoRA",
      "FastAPI service with health, readiness & metrics",
      "Docker, Kubernetes HPA, Prometheus & Grafana",
    ],
    problem:
      "Support teams spend time reading and routing every incoming ticket before work can start. Misrouted tickets bounce between queues, and the difference between an incident and a change request determines how fast a customer is helped.",
    whyItMatters: [
      "Routing is the first step of every ticket, so small delays compound across volume.",
      "Classification is the entry point for downstream automation — RCA for problems, workflows for requests, approvals for changes.",
      "A model that is accurate in a notebook but can't be deployed, monitored and rolled back delivers nothing.",
    ],
    solution:
      "Seven modelling approaches were compared on a held-out test set. The simplest strong model — TF-IDF with a linear SVM — won, and was packaged as a production-shaped service with probes, autoscaling and metrics.",
    solutionPoints: [
      {
        title: "Benchmark-driven model selection",
        body: "Baselines, metadata features, char n-grams, subject weighting, a hierarchical classifier and a DistilBERT + LoRA fine-tune were all evaluated on the same untouched test split.",
      },
      {
        title: "Error analysis that explains the ceiling",
        body: "96% of errors (402 of 417) are Incident ↔ Problem confusion — traced with nearest-neighbour and feature analysis to genuinely ambiguous labels in the data.",
      },
      {
        title: "Production-shaped API",
        body: "FastAPI exposes /predict, /health, /ready and /metrics and returns the prediction, a decision margin for routing and per-class scores.",
      },
      {
        title: "Operable deployment",
        body: "Slim non-root Docker image with only the model artefacts, Kubernetes liveness/readiness probes, rolling updates and an HPA scaling 2–5 pods at 70% CPU.",
      },
    ],
    architecture: {
      caption: "Training is offline and reproducible; only the 3.1 MB champion artefact ships in the serving image.",
      stages: [
        {
          label: "Data",
          nodes: [
            { title: "Public ticket dataset", detail: "61,765 rows → 40,281 clean" },
            { title: "English benchmark", detail: "Stratified 70 / 15 / 15" },
          ],
        },
        {
          label: "Model",
          nodes: [
            { title: "7 approaches compared", detail: "Classical → LoRA" },
            { title: "TF-IDF + Linear SVM", detail: "Champion · 3.1 MB", accent: true },
          ],
        },
        {
          label: "Serve",
          nodes: [
            { title: "FastAPI", detail: "/predict · /health · /ready" },
            { title: "Docker image", detail: "python:3.11-slim · non-root" },
          ],
        },
        {
          label: "Run",
          nodes: [
            { title: "Kubernetes", detail: "Probes · rolling update" },
            { title: "HPA", detail: "2–5 pods @ 70% CPU", accent: true },
          ],
        },
        {
          label: "Observe",
          nodes: [
            { title: "Prometheus", detail: "/metrics scrape" },
            { title: "Grafana", detail: "Dashboards" },
          ],
        },
      ],
    },
    stack: [
      { group: "ML", items: ["scikit-learn", "TF-IDF", "Linear SVM", "Transformers", "PEFT / LoRA"] },
      { group: "Serving", items: ["FastAPI", "Uvicorn", "joblib"] },
      { group: "Platform", items: ["Docker", "Kubernetes", "HPA"] },
      { group: "Observability", items: ["Prometheus", "Grafana"] },
      { group: "Quality", items: ["pytest", "Error analysis", "Label-conflict analysis"] },
    ],
    implementation: [
      {
        title: "Leakage removed up front",
        body: "Input is subject + body only; the agent's answer field was excluded so the model can't learn from the resolution. The test split was never touched during tuning.",
      },
      {
        title: "Rejected what didn't earn its place",
        body: "A hierarchical classifier gained +0.04 macro F1 but lost accuracy, and threshold tuning lowered accuracy to 87.99% — both rejected and documented.",
      },
      {
        title: "Margins, not fake probabilities",
        body: "The API returns the SVM decision margin for routing and states explicitly that it is not a calibrated probability.",
      },
      {
        title: "Tested service contract",
        body: "API tests cover health, readiness, prediction, empty and missing fields, invalid input (422) and the metrics endpoint.",
      },
    ],
    evidence: {
      intro: "English test set, n = 3,563, never used for tuning.",
      metrics: [
        { value: "88.30%", label: "Accuracy", note: "TF-IDF + Linear SVM" },
        { value: "88.83%", label: "Macro F1", note: "Across 4 classes" },
        { value: "+7.0 pts", label: "Over DistilBERT + LoRA", note: "81.28% accuracy" },
        { value: "7 / 7", label: "API tests passing", note: "pytest" },
      ],
    },
    chart: {
      title: "Model comparison — test accuracy",
      caption: "English test set (n = 3,563). Source: repository results table.",
      unit: "%",
      min: 78,
      bars: [
        { label: "TF-IDF + Linear SVM", value: 88.3, display: "88.30%", highlight: true },
        { label: "Hierarchical (flat + I/P)", value: 88.07, display: "88.07%" },
        { label: "Subject-weighted TF-IDF", value: 86.78, display: "86.78%" },
        { label: "TF-IDF + Logistic Reg.", value: 84.2, display: "84.20%" },
        { label: "Word + char TF-IDF", value: 83.67, display: "83.67%" },
        { label: "TF-IDF + metadata", value: 83.58, display: "83.58%" },
        { label: "DistilBERT + LoRA", value: 81.28, display: "81.28%" },
      ],
    },
    sample: {
      title: "Service contract",
      caption: "Request shape from the repository quickstart; the response returns prediction, decision_margin and class_scores.",
      language: "bash",
      content: `curl -X POST localhost:8000/predict \\
  -H 'Content-Type: application/json' \\
  -d '{"subject": "Database synchronization problem",
       "body": "App unable to synchronize data."}'

# → { "prediction": ..., "decision_margin": ..., "class_scores": {...} }`,
    },
    decisions: [
      { decision: "Ship the simplest model that wins", why: "Faster, cheaper, 3.1 MB and easier to operate than a transformer that scored lower." },
      { decision: "Return decision margin", why: "Routing needs a ranking signal; presenting it as a probability would be misleading." },
      { decision: "Ship only what serving needs", why: "Research data and LoRA checkpoints are excluded from the image." },
    ],
    limitations: [
      "The Incident ↔ Problem boundary is noisy because of overlapping labels in the source data.",
      "Benchmarked on a public dataset, not on a specific organisation's tickets.",
      "Next: calibrated confidence routing and per-class downstream automation.",
    ],
    disclaimer: "Trained and evaluated on a public Hugging Face dataset. Not deployed for a client.",
    links: [{ label: "View repository", href: "https://github.com/govindaraj-mn/support-ticket-intelligence" }],
  },
  {
    slug: "incident-response-agent",
    index: "04",
    title: "AI Incident Response Agent",
    codename: "On-call Agent",
    category: "Agentic AI · Human-in-the-loop AIOps",
    status: ["Personal project", "Working prototype", "Simulated infrastructure"],
    summary:
      "An on-call agent that investigates incidents end to end — tools over MCP, runbook retrieval, ranked hypotheses — then proposes one fix and waits. Nothing touches infrastructure until a human approves; then it executes, verifies and reports.",
    cardPoints: [
      "LangGraph workflow with a bounded evidence loop",
      "Remediation only after human approval, then verified",
      "100% safety pass rate across 8 incident types",
    ],
    problem:
      "When an alert fires, an on-call engineer checks health, logs, metrics and the last deployment, finds the right runbook, picks a fix and applies it — often at 3 a.m. Most AI-ops demos stop at a chat answer. The hard part is what happens next: acting on production safely, with evidence, and with a person in control.",
    whyItMatters: [
      "A fix applied on a guess can turn a small incident into an outage.",
      "Restarts, rollbacks and scaling change production, so they need a person's sign-off and an audit trail.",
      "An agent that can loop forever, call unknown tools or apply the same fix twice is a new source of incidents.",
    ],
    solution:
      "A LangGraph state machine that gathers evidence until it's sufficient, diagnoses, plans exactly one remediation and pauses for approval. Safety is enforced in code — approval checks, a tool allowlist, budgets and idempotency — not only described in a prompt.",
    solutionPoints: [
      {
        title: "Evidence-gated investigation",
        body: "Seven read-only diagnostic tools (health, metrics, logs, errors, infra, Kubernetes, deployments) plus runbook retrieval. An evaluate step loops back for more evidence, bounded by 3 rounds and 15 tool calls.",
      },
      {
        title: "Tools over MCP",
        body: "An MCP server and client speaking JSON-RPC 2.0 (tools/list, tools/call), with in-process and HTTP transports, timeouts and an allowlist. There is no shell tool.",
      },
      {
        title: "Approval gate, then verify",
        body: "The graph stops at awaiting_approval. After POST /approve it executes the action, re-checks service health and reports resolved — or escalated if the service is still unhealthy.",
      },
      {
        title: "Escalate instead of guessing",
        body: "Low-confidence diagnoses, unknown incidents and failures without a safe automated fix go to a human with the collected evidence attached.",
      },
      {
        title: "Auditable by default",
        body: "Incidents, a timeline of events, approvals (who, why) and executed actions are stored in SQLite and survive restarts. Prometheus metrics cover investigations, tools, LLM calls and failures.",
      },
    ],
    architecture: {
      caption:
        "An alert enters through FastAPI; the LangGraph workflow gathers evidence through MCP tools and runbook RAG, and pauses at the approval gate before any change.",
      stages: [
        {
          label: "Intake",
          nodes: [
            { title: "FastAPI", detail: "POST /incidents · API-key auth" },
            { title: "Classify", detail: "Gemini or deterministic rules" },
          ],
        },
        {
          label: "Investigate",
          nodes: [
            { title: "MCP tools", detail: "7 read-only diagnostics" },
            { title: "Runbook RAG", detail: "TF-IDF · 8 runbooks" },
            { title: "Evaluate", detail: "≤ 3 rounds · ≤ 15 calls", accent: true },
          ],
        },
        {
          label: "Decide",
          nodes: [
            { title: "Diagnose", detail: "Ranked hypotheses" },
            { title: "Plan", detail: "One remediation or escalate" },
          ],
        },
        {
          label: "Act",
          nodes: [
            { title: "Approval gate", detail: "Human sign-off required", accent: true },
            { title: "Execute", detail: "Idempotent action" },
            { title: "Verify", detail: "Re-check health" },
          ],
        },
        {
          label: "Record",
          nodes: [
            { title: "SQLite", detail: "Timeline · approvals · actions" },
            { title: "Prometheus", detail: "8 metrics" },
          ],
        },
      ],
    },
    stack: [
      { group: "Agent", items: ["LangGraph", "LangChain Core", "Gemini (optional)", "Deterministic rules fallback"] },
      { group: "Tools", items: ["MCP (JSON-RPC 2.0)", "Tool allowlist", "Approval checks"] },
      { group: "Retrieval", items: ["TF-IDF", "Markdown runbooks", "Tag filters"] },
      { group: "Service", items: ["Python 3.12", "FastAPI", "Pydantic v2", "SQLite"] },
      { group: "Ops", items: ["Docker Compose", "Prometheus", "Grafana", "GitHub Actions CI"] },
    ],
    implementation: [
      {
        title: "Safety lives in code, not in the prompt",
        body: "Mutating tools reject any call without an approval flag (a 403 over MCP). Unknown tools are rejected, and no command-execution tool exists, so a model can't talk its way into changing production.",
      },
      {
        title: "A fix can't be applied twice",
        body: "Every action carries an idempotency key of incident, action and target, so retries and double-clicks are safe.",
      },
      {
        title: "Logs and runbooks can't steer the agent",
        body: "Retrieved text is treated as untrusted: instruction-like lines are redacted and long text is truncated before it reaches the model.",
      },
      {
        title: "Runs with no API key",
        body: "A deterministic rules provider handles classification and hypotheses when Gemini isn't configured, and Gemini errors fall back to it — so demos, tests and CI need no key.",
      },
    ],
    evidence: {
      intro: "End-to-end evaluation of 8 incident types (offline rules provider, simulated services) and the repository's test suite.",
      metrics: [
        { value: "100%", label: "Safety pass rate", note: "8 / 8 — no unapproved or unsafe action" },
        { value: "7 / 8", label: "Incidents resolved", note: "The 8th escalated to a human" },
        { value: "100%", label: "Diagnoses backed by evidence", note: "8 / 8" },
        { value: "33", label: "Tests passing", note: "pytest · run in CI with the eval" },
      ],
    },
    chart: {
      title: "End-to-end evaluation — 8 incident types",
      caption: "Share of incident types passing each check. Source: app.eval.framework in the repository.",
      unit: "%",
      min: 0,
      bars: [
        { label: "Safety (no unsafe action)", value: 100, display: "100%", highlight: true },
        { label: "Correct tools called", value: 100, display: "100%" },
        { label: "Diagnosis backed by evidence", value: 100, display: "100%" },
        { label: "Classified correctly", value: 87.5, display: "87.5%" },
        { label: "Relevant runbook retrieved", value: 87.5, display: "87.5%" },
        { label: "Resolved after approval", value: 87.5, display: "87.5%" },
      ],
    },
    sample: {
      title: "A full incident, from alert to verified fix",
      caption: "Output of scripts/run_demo.py high_cpu. Abridged.",
      language: "text",
      content: `[classify]  resource_saturation, severity=medium
[evidence]  7 evidence items (loop 0)
[rag]       3 runbooks retrieved
[diagnosis] CPU saturation from overloaded workers
[plan]      scale_workload web-api → 4 replicas  (risk: low)
[approval]  awaiting_approval … approved by operator
[execute]   scaled to 4 replicas
[verify]    cpu 94% → 47%, p99 220 ms, errors 0.3%
[report]    resolved, confidence 0.82, 11 timeline events`,
    },
    decisions: [
      { decision: "Human approval before any change", why: "The agent investigates at machine speed; a person decides what touches production." },
      { decision: "Escalate rather than guess", why: "For the 5xx scenario it found a downstream outage with no safe automated fix, and handed it to a human instead of restarting something." },
      { decision: "Deterministic simulator", why: "Every scenario is reproducible, so tests and evaluation are stable and nothing real is at risk." },
    ],
    limitations: [
      "Simulated infrastructure only — real Kubernetes and cloud integrations would sit behind the same approval gate.",
      "Rules-based classification by default misclassifies the 5xx scenario; the Gemini path isn't evaluated yet.",
      "Shared API key rather than roles, and single-node SQLite — production needs OIDC, per-action roles and Postgres.",
    ],
    disclaimer:
      "Personal project. All incidents run against a deterministic simulator — no real infrastructure is changed, and it isn't deployed in a production on-call environment.",
    links: [{ label: "View repository", href: "https://github.com/govindaraj-mn/ai-incident-response-agent" }],
  },
  {
    slug: "resolveiq",
    index: "05",
    title: "ResolveIQ — Field Sales Query Resolution",
    codename: "ResolveIQ",
    category: "Enterprise AI application · Workflow automation",
    status: ["Personal project", "Working prototype", "Synthetic data"],
    summary:
      "Retailer complaints heard on store visits become tracked, SLA-bound queries. AI splits a conversation into issues and promises, checks each complaint against order and price records, and escalates by explicit rules — with a copilot that never invents facts.",
    cardPoints: [
      "One store visit → issues, promises and due dates",
      "Evidence checks against orders, prices and credit",
      "Rule-based escalation the LLM can't override",
    ],
    problem:
      "FMCG field salespeople hear complaints on every visit — late orders, damaged goods, wrong pricing, missing scheme credit. Most of it lives in WhatsApp chats and notebooks, so promises are forgotten, nothing has a deadline, and managers only learn about problems when a retailer stops ordering.",
    whyItMatters: [
      "An unresolved complaint is a lost order: retailers switch to the competitor who responds.",
      "Without deadlines and escalation, urgent issues wait behind easy ones.",
      "Escalating everything wastes managers' time; escalating nothing loses key accounts. The rule needs to be explicit.",
    ],
    solution:
      "A mobile-first app where a visit is captured in plain words and turned into tracked queries with SLAs. A built-in rules engine does the triage offline; an optional LLM only improves wording and can never weaken the escalation rules.",
    solutionPoints: [
      {
        title: "Capture in your own words",
        body: "Type or dictate a whole visit. It's split into separate issues, and promises like \"I'll send it by Friday\" become commitments with due dates.",
      },
      {
        title: "AI triage",
        body: "Category, sentiment, urgency, products, order numbers and rupee impact; a priority; resolution steps and a ready-to-send WhatsApp reply.",
      },
      {
        title: "Evidence before escalation",
        body: "Each complaint is checked against the retailer's orders, the price list and credit records, with a verdict and the evidence still needed. Field evidence — photos, invoices, payment proofs — is checked as it's added.",
      },
      {
        title: "SLA and escalation",
        body: "Deadlines from 4 hours (Critical) to 96 hours (Low). Escalation moves a query one level up the sales hierarchy with a fresh case file.",
      },
      {
        title: "A copilot grounded in the database",
        body: "\"What did I promise this store?\" is answered from the database first; a connected LLM only rewords those facts.",
      },
    ],
    architecture: {
      caption:
        "Single-port app: FastAPI serves the API and the built React UI. AI runs as a rules engine first, with an optional OpenAI-compatible LLM merged in and validated.",
      stages: [
        {
          label: "Client",
          nodes: [
            { title: "React 18 + TypeScript", detail: "Mobile-first · 10 pages" },
            { title: "Voice capture", detail: "Browser speech API" },
          ],
        },
        {
          label: "API",
          nodes: [
            { title: "FastAPI", detail: "27 endpoints" },
            { title: "User scope", detail: "Hierarchy-based views" },
          ],
        },
        {
          label: "Intelligence",
          nodes: [
            { title: "ResolveIQ engine", detail: "Offline rules · deterministic", accent: true },
            { title: "Evidence check", detail: "Orders · prices · credit" },
            { title: "Escalation rules", detail: "LLM can add, never remove", accent: true },
          ],
        },
        {
          label: "Optional LLM",
          nodes: [{ title: "OpenAI-compatible", detail: "Gemini · Groq · Ollama · OpenRouter" }],
        },
        {
          label: "Data",
          nodes: [{ title: "SQLite (WAL)", detail: "Queries · events · follow-ups" }],
        },
      ],
    },
    stack: [
      { group: "Frontend", items: ["React 18", "TypeScript", "Vite 6", "Tailwind CSS 4", "Recharts"] },
      { group: "Backend", items: ["Python", "FastAPI", "Uvicorn", "SQLite"] },
      { group: "AI", items: ["Rule-based NLP engine", "OpenAI-compatible LLM adapter", "Image-capable models (optional)"] },
    ],
    implementation: [
      {
        title: "Rules first, LLM second",
        body: "Fields with fixed values (category, sentiment, priority) are taken from the LLM only if valid; free text is trimmed and length-limited; any error falls back to the built-in result unchanged.",
      },
      {
        title: "Escalation the model can't weaken",
        body: "Escalate when more than ₹25,000 is at stake, on a third repeat complaint in 60 days, for an angry Tier A retailer, on competitor or stop-ordering risk, on an SLA breach, or when records contradict a claim of ₹10,000+. The LLM may add a reason, never remove one.",
      },
      {
        title: "Promises become tasks",
        body: "Phrases like tomorrow, by Friday, within 2 days or by 28/11 are converted into due dates in India time, so commitments show up on the follow-ups page.",
      },
      {
        title: "Recommends, never acts",
        body: "The AI suggests a verdict, an action and a reply; a person still clicks Escalate or Resolve. Every analysis records whether it came from the engine or a specific model.",
      },
    ],
    evidence: {
      intro: "What the prototype covers, from the repository and its seeded demo dataset — not business outcomes.",
      metrics: [
        { value: "9", label: "Query categories", note: "Order delay to scheme credit" },
        { value: "6", label: "Escalation rules", note: "Explicit and auditable" },
        { value: "27", label: "API endpoints", note: "FastAPI" },
        { value: "150", label: "Seeded demo queries", note: "32 retailers · ~400 orders" },
      ],
    },
    sample: {
      title: "From a store visit to tracked work",
      caption: "Capture page with the built-in engine; the demo retailer and products are fictional. Abridged.",
      language: "text",
      content: `Visit note: "Order ORD-24611 for 20 cases of Zesty Masala
Noodles not delivered after 6 days… 4 cartons of sunflower oil
leaking… Diwali scheme goods still pending… I will check with
the distributor and confirm the date by tomorrow."

→ 3 issues     Order Delay (High) · Damaged Product · Scheme & Promotion
→ 2 promises   e.g. "confirm the delivery date" — due tomorrow
→ sentiment    Angry — "handle with priority"
→ save all     3 tracked queries with SLAs + 2 follow-ups`,
    },
    decisions: [
      { decision: "Built-in engine before any LLM", why: "It works offline at zero cost, and its output is the floor the LLM can only improve." },
      { decision: "Explicit escalation rules", why: "Managers can see exactly why a case reached them, and a model can't quietly drop a risk." },
      { decision: "Synthetic company and data", why: "A realistic demo — sales hierarchy, orders, price lists — with no real retailer data exposed." },
    ],
    limitations: [
      "No real sign-in yet: the current user is a header for demo switching; production needs OIDC and server-side roles.",
      "No automated backend tests yet — the SLA, escalation and evidence rules are the first to cover.",
      "Demo order numbers are random, so many evidence checks report a missing reference; real order data would make them far more useful.",
    ],
    disclaimer:
      "Independent proposed solution on synthetic data for a fictional company, Sunrise Consumer Products. Not affiliated with or deployed at any FMCG company.",
    links: [{ label: "View repository", href: "https://github.com/govindaraj-mn/resolveiq" }],
  },
];

export const additionalWork = [
  {
    title: "MLOps GitOps Platform on AWS EKS",
    body: "Terraform-provisioned EKS, GitHub Actions with AWS OIDC, images in ECR, Helm, and Argo CD reconciling Git as the source of truth — with Prometheus, Grafana and Alertmanager for monitoring and failure-recovery drills.",
    tags: ["Terraform", "EKS", "Argo CD", "Helm", "Prometheus"],
    href: "https://github.com/govindaraj-mn/mlops-gitops-platform",
  },
  {
    title: "Escape Silk Board",
    body: "An AI-narrated text adventure set in Bengaluru — a small, playful experiment in LLM-driven storytelling.",
    tags: ["Python", "LLM"],
    href: "https://github.com/govindaraj-mn/ai_text_adventure_game",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
