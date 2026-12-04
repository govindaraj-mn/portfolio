/**
 * Hybrid retrieval over the portfolio passages, the same recipe as Incident-RAG:
 * BM25 for exact terms, dense embeddings for meaning, fused with reciprocal-rank fusion.
 * Pure functions with no I/O, so the browser and the evaluation script share them.
 */
import { fingerprint, passages, type Passage } from "./corpus";

export const EMBEDDING_MODEL = "Xenova/all-MiniLM-L6-v2";
export const TOP_K = 5;
const RRF_K = 60;
const CANDIDATES = 20;

export type EmbeddingIndex = {
  model: string;
  dims: number;
  items: Record<string, { fp: string; v: number[] }>;
};

export type Ranked = { passage: Passage; score: number };
export type RetrievalMode = "hybrid" | "keyword";

// ─── BM25 ────────────────────────────────────────────────────────────────

const STOP = new Set(
  "a an and are as at be but by can did do does for from had has have he her his how i if in into is it its me my of on or our she so than that the their them then there these they this to was we were what when where which who why will with you your govind govindaraj".split(
    " ",
  ),
);

/** Lowercase, split on non-alphanumerics, drop stop words, strip common suffixes. */
export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+(?:[.+#][a-z0-9]+)*/g) ?? [])
    .filter((t) => !STOP.has(t) && t.length > 1)
    .map((t) => (t.length > 4 ? t.replace(/(ings|ing|ies|es|ed|s)$/, "") : t));
}

const K1 = 1.2;
const B = 0.75;
const docs = passages.map((p) => tokenize(`${p.title} ${p.text}`));
const avgLen = docs.reduce((n, d) => n + d.length, 0) / docs.length;
const df = new Map<string, number>();
for (const d of docs) for (const t of new Set(d)) df.set(t, (df.get(t) ?? 0) + 1);
const tf = docs.map((d) => {
  const m = new Map<string, number>();
  for (const t of d) m.set(t, (m.get(t) ?? 0) + 1);
  return m;
});

export function bm25(query: string, k = CANDIDATES): Ranked[] {
  const q = [...new Set(tokenize(query))];
  const N = docs.length;
  return passages
    .map((passage, i) => {
      let score = 0;
      for (const t of q) {
        const f = tf[i].get(t);
        if (!f) continue;
        const idf = Math.log(1 + (N - df.get(t)! + 0.5) / (df.get(t)! + 0.5));
        score += (idf * f * (K1 + 1)) / (f + K1 * (1 - B + (B * docs[i].length) / avgLen));
      }
      return { passage, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}

// ─── Dense ───────────────────────────────────────────────────────────────

/** Cosine similarity of normalised vectors (a dot product). Skips passages whose text changed since indexing. */
export function dense(queryVec: ArrayLike<number>, index: EmbeddingIndex, k = CANDIDATES): Ranked[] {
  const out: Ranked[] = [];
  for (const passage of passages) {
    const item = index.items[passage.id];
    if (!item || item.fp !== fingerprint(passage.text)) continue;
    let s = 0;
    for (let j = 0; j < item.v.length; j++) s += item.v[j] * queryVec[j];
    out.push({ passage, score: s });
  }
  return out.sort((a, b) => b.score - a.score).slice(0, k);
}

// ─── Fusion ──────────────────────────────────────────────────────────────

/** Reciprocal-rank fusion: passages both retrievers agree on rise to the top. */
export function rrf(lists: Ranked[][], k = TOP_K): Ranked[] {
  const scores = new Map<string, Ranked>();
  for (const list of lists) {
    list.forEach((r, rank) => {
      const prev = scores.get(r.passage.id);
      const add = 1 / (RRF_K + rank + 1);
      scores.set(r.passage.id, { passage: r.passage, score: (prev?.score ?? 0) + add });
    });
  }
  return [...scores.values()].sort((a, b) => b.score - a.score).slice(0, k);
}

export function retrieve(query: string, queryVec?: ArrayLike<number> | null, index?: EmbeddingIndex | null) {
  const lexical = bm25(query);
  if (queryVec && index) {
    return { mode: "hybrid" as RetrievalMode, results: rrf([lexical, dense(queryVec, index)]) };
  }
  return { mode: "keyword" as RetrievalMode, results: lexical.slice(0, TOP_K) };
}
