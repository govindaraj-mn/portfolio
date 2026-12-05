/**
 * Retrieval evaluation for the Ask assistant: Recall@5 for keyword (BM25),
 * dense (MiniLM) and hybrid (RRF) retrieval on a fixed question set.
 * A question counts as a hit when any of its expected passages is in the top 5.
 *
 * Run:  npm run ask:eval
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { pipeline } from "@huggingface/transformers";
import { bm25, dense, EMBEDDING_MODEL, rrf, TOP_K, type EmbeddingIndex } from "../src/lib/ask/retrieve";

/** Questions phrased the way a recruiter or client might ask, mostly without the site's exact wording. */
const cases: { q: string; expect: string[] }[] = [
  { q: "What RAG experience does he have?", expect: ["incident-intelligence:overview", "incident-intelligence:solution", "capability:2"] },
  { q: "Has he deployed anything on Kubernetes?", expect: ["support-ticket-intelligence:solution-4", "support-ticket-intelligence:architecture", "additional:1"] },
  { q: "What was the recall of the incident retrieval system?", expect: ["incident-intelligence:evidence"] },
  { q: "Why did a simple SVM beat a transformer?", expect: ["support-ticket-intelligence:decisions", "support-ticket-intelligence:solution"] },
  { q: "How does he stop the LLM from making up numbers?", expect: ["fmcg-retailer-intelligence:implementation-1", "fmcg-retailer-intelligence:decisions"] },
  { q: "Tell me about his agent work with tools", expect: ["fmcg-retailer-intelligence:solution-4", "capability:1"] },
  { q: "What are the weaknesses of the sales copilot?", expect: ["fmcg-retailer-intelligence:limitations"] },
  { q: "How accurate is the ticket classifier?", expect: ["support-ticket-intelligence:evidence"] },
  { q: "Where is he based?", expect: ["profile:about", "profile:contact"] },
  { q: "How can I get in touch with him?", expect: ["profile:contact"] },
  { q: "Does he use Terraform and GitOps?", expect: ["additional:1", "capability:6"] },
  { q: "What is his approach to a new client project?", expect: ["profile:process", "service:1"] },
  { q: "Why were most incident misses ranking errors?", expect: ["incident-intelligence:implementation-2"] },
  { q: "Did he try a cross-encoder reranker?", expect: ["incident-intelligence:implementation-3", "incident-intelligence:evidence"] },
  { q: "What database does the FMCG app use?", expect: ["fmcg-retailer-intelligence:technology", "fmcg-retailer-intelligence:architecture"] },
  { q: "How are retail outlets ranked for a visit?", expect: ["fmcg-retailer-intelligence:solution-3", "fmcg-retailer-intelligence:solution-1"] },
  { q: "Is any of this work for real clients?", expect: ["profile:about", "fmcg-retailer-intelligence:overview", "support-ticket-intelligence:overview", "incident-intelligence:overview"] },
  { q: "What monitoring and observability tools does he use?", expect: ["support-ticket-intelligence:solution-4", "support-ticket-intelligence:architecture", "capability:6", "additional:1"] },
  { q: "How does the order flow avoid duplicate submissions?", expect: ["fmcg-retailer-intelligence:implementation-2"] },
  { q: "What does the incident assistant output?", expect: ["incident-intelligence:solution-2", "incident-intelligence:overview"] },
  { q: "Can he build a proof of concept for my company?", expect: ["service:2"] },
  { q: "What are his engineering principles?", expect: ["profile:principles"] },
  { q: "How was data leakage avoided in evaluation?", expect: ["incident-intelligence:solution-3", "support-ticket-intelligence:implementation-1"] },
  { q: "Where is the source code?", expect: ["fmcg-retailer-intelligence:source", "incident-intelligence:source", "support-ticket-intelligence:source"] },
  { q: "Can his agent fix production problems on its own?", expect: ["incident-response-agent:solution-3", "incident-response-agent:implementation-1", "incident-response-agent:decisions", "incident-response-agent:overview"] },
  { q: "Has he worked with MCP?", expect: ["incident-response-agent:solution-2", "incident-response-agent:technology"] },
  { q: "What happens when the agent isn't sure of the cause?", expect: ["incident-response-agent:solution-4", "incident-response-agent:decisions"] },
  { q: "How safe is the incident agent?", expect: ["incident-response-agent:evidence", "incident-response-agent:implementation-1", "incident-response-agent:overview"] },
  { q: "How do salespeople log retailer complaints?", expect: ["resolveiq:solution-1", "resolveiq:overview", "resolveiq:problem"] },
  { q: "When does a complaint get escalated to a manager?", expect: ["resolveiq:implementation-2", "resolveiq:solution-4"] },
  { q: "Does ResolveIQ work without an internet connection?", expect: ["resolveiq:decisions", "resolveiq:solution", "resolveiq:implementation-1"] },
];

async function main() {
  const index: EmbeddingIndex = JSON.parse(readFileSync(path.join(process.cwd(), "public", "ask-index.json"), "utf8"));
  const extractor = await pipeline("feature-extraction", EMBEDDING_MODEL, { dtype: "q8" });

  const hits = { keyword: 0, dense: 0, hybrid: 0 };
  const misses: string[] = [];
  for (const c of cases) {
    const vec = (await extractor(c.q, { pooling: "mean", normalize: true })).data as Float32Array;
    const lexical = bm25(c.q);
    const semantic = dense(vec, index);
    const hit = (list: { passage: { id: string } }[]) => list.slice(0, TOP_K).some((r) => c.expect.includes(r.passage.id));
    if (hit(lexical)) hits.keyword++;
    if (hit(semantic)) hits.dense++;
    if (hit(rrf([lexical, semantic]))) hits.hybrid++;
    else misses.push(`  ✗ ${c.q}\n      got: ${rrf([lexical, semantic]).map((r) => r.passage.id).join(", ")}`);
  }

  const pct = (n: number) => `${((n / cases.length) * 100).toFixed(0)}%`.padStart(4);
  console.log(`Recall@${TOP_K} on ${cases.length} questions`);
  console.log(`  Keyword (BM25)   ${pct(hits.keyword)}  (${hits.keyword}/${cases.length})`);
  console.log(`  Dense (MiniLM)   ${pct(hits.dense)}  (${hits.dense}/${cases.length})`);
  console.log(`  Hybrid (RRF)     ${pct(hits.hybrid)}  (${hits.hybrid}/${cases.length})`);
  if (misses.length) console.log(`\nHybrid misses:\n${misses.join("\n")}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
