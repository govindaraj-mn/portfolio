import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Library,
  Building2,
  Cable,
  Layers,
  CloudCog,
  ShieldCheck,
  Workflow,
  Compass,
  FlaskConical,
  Code2,
  Network,
  Plug,
  Gauge,
} from "lucide-react";

export type Capability = { icon: LucideIcon; title: string; body: string; tags: string[] };

export const capabilities: Capability[] = [
  {
    icon: Library,
    title: "Retrieval-Augmented Generation",
    body: "Hybrid retrieval, fusion and re-ranking with grounded, cited generation — evaluated at the retrieval layer, not just by how the answer reads.",
    tags: ["FAISS", "BM25", "RRF", "MMR"],
  },
  {
    icon: Bot,
    title: "AI Agents & Agentic Workflows",
    body: "Agents that call real tools with scoped permissions, stream what they did, and fall back gracefully when the model is unavailable.",
    tags: ["LangGraph", "Tool gateways", "SSE streaming"],
  },
  {
    icon: Workflow,
    title: "Ticket Triage & Workflow Automation",
    body: "Classification and routing that take manual sorting off support teams, plus next-best-action logic where every decision is traceable.",
    tags: ["NLP", "Triage", "Decision models"],
  },
  {
    icon: ShieldCheck,
    title: "AI Evaluation & Guardrails",
    body: "Benchmarks, leak-aware test sets, failure analysis and constrained outputs that abstain rather than guess.",
    tags: ["Recall@k", "Groundedness", "Failure replay"],
  },
  {
    icon: Building2,
    title: "Enterprise AI Applications",
    body: "End-to-end products where AI sits inside real business workflows: role-based access, audit trails and explainable outputs.",
    tags: ["RBAC", "Audit logs", "Explainability"],
  },
  {
    icon: Cable,
    title: "API & System Integrations",
    body: "Clean REST and streaming APIs, typed contracts and integration with LLM providers and existing data sources.",
    tags: ["FastAPI", "REST", "OpenAPI"],
  },
  {
    icon: Layers,
    title: "Full-Stack Development",
    body: "Production frontends and backends — from a mobile-first Next.js UI to a Python service and a relational schema behind it.",
    tags: ["Next.js", "React", "Python", "PostgreSQL"],
  },
  {
    icon: CloudCog,
    title: "Cloud Infrastructure & MLOps",
    body: "Infrastructure as code, containerised services, GitOps delivery and autoscaling workloads on Kubernetes.",
    tags: ["AWS EKS", "Terraform", "Argo CD", "Helm"],
  },
];

export type Service = { icon: LucideIcon; title: string; body: string; deliverables: string[] };

export const services: Service[] = [
  {
    icon: Compass,
    title: "AI Opportunity Assessment",
    body: "We map your workflows, data and constraints to find where AI can genuinely help — and where it shouldn't be used.",
    deliverables: ["Prioritised use-case shortlist", "Data & feasibility review", "Recommended next step"],
  },
  {
    icon: FlaskConical,
    title: "AI Proof of Concept",
    body: "A focused, working prototype on your problem, with an evaluation plan so the result is a measured decision, not a demo.",
    deliverables: ["Working prototype", "Evaluation results", "Go / no-go findings"],
  },
  {
    icon: Code2,
    title: "Custom AI Application Development",
    body: "Full-stack applications with AI built in — interface, API, data model and the intelligence layer — designed for real users.",
    deliverables: ["Production-ready codebase", "Tests & documentation", "Handover"],
  },
  {
    icon: Network,
    title: "Agentic Workflow Automation",
    body: "Agents that use your systems through controlled, auditable tools, with humans kept in the loop where decisions matter.",
    deliverables: ["Tool & permission design", "Agent orchestration", "Interaction logging"],
  },
  {
    icon: Plug,
    title: "Enterprise AI Integration",
    body: "Connecting LLMs and models to existing data, APIs and applications without compromising access control.",
    deliverables: ["Integration architecture", "Scoped data access", "API contracts"],
  },
  {
    icon: Gauge,
    title: "AI System Deployment & Optimisation",
    body: "Containerising, deploying and monitoring AI services, then improving quality, latency and cost with measurement.",
    deliverables: ["CI/CD & infrastructure", "Monitoring & alerting", "Evaluation-driven tuning"],
  },
];

/**
 * Fixed-scope offers for teams that want a defined first project. Each one is backed by a
 * case study on this site; timelines are typical, not promises, and the price is agreed
 * after scoping.
 */
export type StarterOffer = {
  title: string;
  forWho: string;
  body: string;
  includes: string[];
  timeline: string;
  proof: { label: string; href: string };
};

export const starterOffers: StarterOffer[] = [
  {
    title: "Support Ticket Auto-Triage",
    forWho: "For support teams sorting tickets by hand.",
    body: "A classifier trained on your own ticket history that labels and routes new tickets automatically, delivered as an API your helpdesk can call.",
    includes: ["Model trained on your tickets", "Routing API with health checks", "Accuracy report on your data"],
    timeline: "Typically 2–3 weeks",
    proof: { label: "Support Ticket Intelligence: 88.3% accuracy", href: "/work/support-ticket-intelligence" },
  },
  {
    title: "Knowledge Assistant over Your Docs",
    forWho: "For teams whose answers live in runbooks, SOPs and wikis.",
    body: "An assistant that searches your documents and answers with citations, and says so when the documents don't contain the answer instead of guessing.",
    includes: ["Document ingestion & hybrid search", "Cited answers or an honest abstain", "Retrieval quality report"],
    timeline: "Typically 3–4 weeks",
    proof: { label: "AI Incident Response Intelligence: 0.87 citation rate", href: "/work/incident-intelligence" },
  },
  {
    title: "AI Incident Assistant Pilot",
    forWho: "For IT and operations teams handling recurring incidents.",
    body: "An agent that gathers evidence from your monitoring and runbooks, ranks likely root causes and proposes a fix — and changes nothing until a person approves.",
    includes: ["Investigation agent over your tools", "Runbook retrieval", "Human approval before any action"],
    timeline: "Pilot in 4–6 weeks",
    proof: { label: "AI Incident Response Agent: 100% safety pass rate", href: "/work/incident-response-agent" },
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    lead: "Understand the business problem.",
    body: "Sit with the people who own the problem. Map the workflow, the data, the constraints and what success means in numbers.",
    outputs: ["Problem statement", "Success metrics", "Data inventory"],
  },
  {
    step: "02",
    title: "Architect",
    lead: "Design the right solution.",
    body: "Choose the simplest approach that can work — rules, classical ML, retrieval or agents — and design for access control and failure from day one.",
    outputs: ["Solution architecture", "Evaluation plan", "Risk register"],
  },
  {
    step: "03",
    title: "Build",
    lead: "Develop and integrate.",
    body: "Ship in thin vertical slices against real data, integrating with existing systems and measuring each step against the baseline.",
    outputs: ["Working increments", "Tests", "Benchmarks"],
  },
  {
    step: "04",
    title: "Deploy",
    lead: "Deliver a working system.",
    body: "Containerise, automate delivery and put monitoring in place, so the system runs in your environment — not only on a laptop.",
    outputs: ["CI/CD", "Infrastructure", "Runbooks"],
  },
  {
    step: "05",
    title: "Optimise",
    lead: "Measure, improve and maintain.",
    body: "Watch real usage, analyse failures and improve quality, latency and cost with evidence rather than intuition.",
    outputs: ["Dashboards", "Failure analysis", "Iteration plan"],
  },
];

export const principles = [
  "Measure before optimising",
  "Prefer the simplest solution that performs",
  "Evaluate retrieval before blaming generation",
  "Analyse failures instead of hiding them",
  "Treat AI systems as software systems",
];

export const focusAreas = [
  { title: "Ticket triage & routing", body: "Classifiers that label and route tickets so people stop sorting by hand." },
  { title: "Knowledge assistants", body: "Answers from your runbooks, SOPs and wikis — cited, or an honest “not found”." },
  { title: "Incident investigation", body: "Agents that gather evidence and rank root causes, with a human approving any fix." },
  { title: "Operations background", body: "9+ years of escalations, root-cause analysis and work under SLAs." },
  { title: "Full-stack delivery", body: "Interface, API and data model — the whole product, not a notebook." },
  { title: "Deployment & monitoring", body: "Docker, Kubernetes, Prometheus and Grafana, and the work after launch." },
];

export const stackMarquee = [
  "Python",
  "TypeScript",
  "FastAPI",
  "Next.js",
  "LangGraph",
  "FAISS",
  "PostgreSQL",
  "scikit-learn",
  "Transformers",
  "Docker",
  "Kubernetes",
  "Terraform",
  "AWS EKS",
  "Argo CD",
  "Prometheus",
  "Grafana",
];
