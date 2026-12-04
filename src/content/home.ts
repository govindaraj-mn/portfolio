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
    icon: Bot,
    title: "AI Agents & Agentic Workflows",
    body: "Agents that call real tools with scoped permissions, stream what they did, and fall back gracefully when the model is unavailable.",
    tags: ["LangGraph", "Tool gateways", "SSE streaming"],
  },
  {
    icon: Library,
    title: "Retrieval-Augmented Generation",
    body: "Hybrid retrieval, fusion and re-ranking with grounded, cited generation — evaluated at the retrieval layer, not just by how the answer reads.",
    tags: ["FAISS", "BM25", "RRF", "MMR"],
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
  {
    icon: ShieldCheck,
    title: "AI Evaluation & Guardrails",
    body: "Benchmarks, leak-aware test sets, failure analysis and constrained outputs that abstain rather than guess.",
    tags: ["Recall@k", "Groundedness", "Failure replay"],
  },
  {
    icon: Workflow,
    title: "Automation & Intelligent Workflows",
    body: "Classification, routing and next-best-action logic that removes manual triage and makes every decision traceable.",
    tags: ["NLP", "Triage", "Decision models"],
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
  { title: "Problem discovery", body: "Starting from the workflow and the people in it, not from the model." },
  { title: "Solution architecture", body: "Choosing between rules, ML, retrieval and agents on evidence." },
  { title: "Agentic AI", body: "Tool-using agents with scoped, auditable access to real systems." },
  { title: "Full-stack engineering", body: "Interface, API and data model — the whole product, not a notebook." },
  { title: "Enterprise integrations", body: "Fitting into existing data, permissions and applications." },
  { title: "Deployment & operations", body: "Containers, GitOps, monitoring and the work after launch." },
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
