/**
 * Runs one Ask question end to end in the browser: retrieve locally, then ask
 * /api/ask to write a cited answer. Shared by the home page section and the chat widget.
 */
import { embedQuestion } from "./browser-embed";
import { retrieve, type Ranked, type RetrievalMode } from "./retrieve";

export type AskResult = {
  question: string;
  retrieval: RetrievalMode;
  sources: Ranked[];
  answer?: string;
  model?: string;
  /** Why there is no written answer: no_match, not_configured, quota, rate_limited, … */
  fallback?: string;
};

export const SUGGESTIONS = [
  "What RAG experience does he have?",
  "Has he deployed anything on Kubernetes?",
  "How does he stop an LLM from making up numbers?",
  "Is any of this work for real clients?",
];

export const PRIVACY_NOTE =
  "Search runs in your browser. To write the answer, your question and the matching passages are sent to Google Gemini (free tier), where Google may use them to improve its products. Please don't include personal information.";

export function fallbackMessage(r: AskResult) {
  if (r.fallback === "no_match")
    return "Nothing in the portfolio matches that question. Try rephrasing, or ask directly through the contact page.";
  if (r.fallback === "rate_limited")
    return "You've asked a lot in a short time, so here are the most relevant parts of the portfolio instead.";
  return "AI answers aren't available right now, so here are the most relevant parts of the portfolio.";
}

export async function runAsk(question: string, onStage?: (stage: "search" | "answer") => void): Promise<AskResult> {
  onStage?.("search");
  // BM25 always; MiniLM embeddings too when the model is ready.
  const embedded = await embedQuestion(question, 6000);
  const { mode, results } = retrieve(question, embedded?.vec, embedded?.index);
  if (results.length === 0) return { question, retrieval: mode, sources: [], fallback: "no_match" };

  onStage?.("answer");
  try {
    const res = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, ids: results.map((r) => r.passage.id) }),
    });
    const data = await res.json();
    if (data.mode === "answer") return { question, retrieval: mode, sources: results, answer: data.answer, model: data.model };
    return { question, retrieval: mode, sources: results, fallback: data.reason ?? "upstream_error" };
  } catch {
    return { question, retrieval: mode, sources: results, fallback: "upstream_error" };
  }
}
