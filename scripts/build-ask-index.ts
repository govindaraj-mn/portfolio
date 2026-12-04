/**
 * Builds public/ask-index.json: one MiniLM embedding per Ask passage.
 * The browser embeds only the visitor's question with the same model, so nothing
 * is sent anywhere for retrieval.
 *
 * Run after changing site content:  npm run ask:index
 */
import { writeFileSync } from "node:fs";
import path from "node:path";
import { pipeline } from "@huggingface/transformers";
import { fingerprint, passages } from "../src/lib/ask/corpus";
import { EMBEDDING_MODEL, type EmbeddingIndex } from "../src/lib/ask/retrieve";

async function main() {
  const extractor = await pipeline("feature-extraction", EMBEDDING_MODEL, { dtype: "q8" });
  const items: EmbeddingIndex["items"] = {};

  for (const p of passages) {
    const out = await extractor(p.text, { pooling: "mean", normalize: true });
    items[p.id] = { fp: fingerprint(p.text), v: Array.from(out.data as Float32Array, (x) => Math.round(x * 1e4) / 1e4) };
  }

  const index: EmbeddingIndex = { model: EMBEDDING_MODEL, dims: items[passages[0].id].v.length, items };
  const file = path.join(process.cwd(), "public", "ask-index.json");
  writeFileSync(file, JSON.stringify(index));
  console.log(`Indexed ${passages.length} passages → ${path.relative(process.cwd(), file)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
