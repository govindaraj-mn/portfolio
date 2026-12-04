/**
 * Loads the MiniLM embedding model and the passage index in the visitor's browser.
 * Both load once, on first interest (focus or hover), and are cached for the visit.
 * If either fails, for example on an old phone, the assistant falls back to keyword search.
 */
import { EMBEDDING_MODEL, type EmbeddingIndex } from "./retrieve";

type Embed = (text: string) => Promise<Float32Array>;

let indexPromise: Promise<EmbeddingIndex | null> | null = null;
let embedPromise: Promise<Embed | null> | null = null;

export function loadIndex() {
  indexPromise ??= fetch("/ask-index.json")
    .then((r) => (r.ok ? (r.json() as Promise<EmbeddingIndex>) : null))
    .catch(() => null);
  return indexPromise;
}

export function loadEmbedder() {
  embedPromise ??= (async () => {
    try {
      const { pipeline, env } = await import("@huggingface/transformers");
      env.allowLocalModels = false;
      const extractor = await pipeline("feature-extraction", EMBEDDING_MODEL, { dtype: "q8" });
      const embed: Embed = async (text) => (await extractor(text, { pooling: "mean", normalize: true })).data as Float32Array;
      return embed;
    } catch (err) {
      console.warn("[ask] Embedding model unavailable; using keyword search.", err);
      return null;
    }
  })();
  return embedPromise;
}

/** Start loading in the background without waiting. */
export function prewarm() {
  void loadIndex();
  void loadEmbedder();
}

/** Embed the question if the model is ready within `waitMs`; otherwise give up and use keyword search. */
export async function embedQuestion(question: string, waitMs: number) {
  const timeout = new Promise<null>((r) => setTimeout(() => r(null), waitMs));
  const ready = await Promise.race([Promise.all([loadEmbedder(), loadIndex()]), timeout]);
  if (!ready) return null;
  const [embed, index] = ready;
  if (!embed || !index) return null;
  try {
    return { vec: await embed(question), index };
  } catch {
    return null;
  }
}
