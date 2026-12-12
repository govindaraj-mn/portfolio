// Records each explainer from the dev server's /record/<slug> page to an MP4
// (title card → explainer → closing card), 2560×1440, H.264, 60 fps.
//
// Needs: the dev server running (npm run dev), ffmpeg on PATH, and Google Chrome
// (or set RECORD_BROWSER=chromium after `npx playwright install chromium`).
//
// Usage: npm run record:explainers -- [outDir] [baseUrl] [slug…]
//   e.g. npm run record:explainers -- recordings http://localhost:3001 incident-intelligence
import { chromium } from "playwright-core";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import os from "node:os";

const outDir = path.resolve(process.argv[2] ?? "recordings");
const base = (process.argv[3] ?? "http://localhost:3000").replace(/\/$/, "");
const ALL = ["fmcg-retailer-intelligence", "incident-intelligence", "support-ticket-intelligence"];
const slugs = process.argv.length > 4 ? process.argv.slice(4) : ALL;
const W = 1280, H = 720, SCALE = 2, FPS = 60;

mkdirSync(outDir, { recursive: true });
const browser =
  process.env.RECORD_BROWSER === "chromium" ? await chromium.launch() : await chromium.launch({ channel: "chrome" });

for (const slug of slugs) {
  const frameDir = path.join(os.tmpdir(), "explainer-frames", slug);
  rmSync(frameDir, { recursive: true, force: true });
  mkdirSync(frameDir, { recursive: true });

  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: SCALE });
  await page.goto(`${base}/record/${slug}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => typeof window.__startExplainer === "function");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);

  const cdp = await page.context().newCDPSession(page);
  const frames = []; // { file, t }
  cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
    const file = path.join(frameDir, `${String(frames.length).padStart(6, "0")}.jpg`);
    writeFileSync(file, Buffer.from(data, "base64"));
    frames.push({ file, t: metadata.timestamp });
    await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W * SCALE, maxHeight: H * SCALE, everyNthFrame: 1 });
  await page.waitForTimeout(400); // capture the empty stage first
  const t0 = Date.now() / 1000;
  await page.evaluate(() => window.__startExplainer());
  await page.waitForFunction(() => window.__explainerDone === true, null, { timeout: 180_000, polling: 100 });
  await page.waitForTimeout(600);
  const tEnd = Date.now() / 1000;
  await cdp.send("Page.stopScreencast");
  await page.close();

  // Build an ffmpeg concat list with real frame durations, starting just after the start call.
  const startT = t0 - 0.1;
  const used = frames.filter((f, i) => f.t >= startT || frames[i + 1]?.t > startT);
  let list = "";
  used.forEach((f, i) => {
    const next = used[i + 1]?.t ?? tEnd;
    const dur = Math.max(next - Math.max(f.t, startT), 0.001);
    list += `file '${f.file}'\nduration ${dur.toFixed(4)}\n`;
  });
  list += `file '${used.at(-1).file}'\n`;
  const listFile = path.join(frameDir, "list.txt");
  writeFileSync(listFile, list);

  const out = path.join(outDir, `${slug}.mp4`);
  execFileSync("ffmpeg", [
    "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile,
    "-vf", `fps=${FPS},scale=${W * SCALE}:${H * SCALE}:flags=lanczos,format=yuv420p`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-movflags", "+faststart", out,
  ]);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", "8", "-i", out, "-frames:v", "1", "-q:v", "2", out.replace(/\.mp4$/, "-poster.jpg")]);
  rmSync(frameDir, { recursive: true, force: true });
  console.log(`${slug}: ${used.length} frames, ${(tEnd - t0).toFixed(1)}s -> ${out}`);
}

await browser.close();
