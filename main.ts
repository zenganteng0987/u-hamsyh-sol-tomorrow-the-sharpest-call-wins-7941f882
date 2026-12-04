// SOL Tomorrow: The Sharpest Call Wins
// Writes a one-to-two-sentence SOL price call for tomorrow (5 Dec 2026)
// to /output/entry.txt. No network, no reads outside this repo, exits 0.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "SOL closes tomorrow near $69\u2013$71, extending the snapback from its Dec 3 flush to $62.35 as an RSI near 30 and a 9.3% intraday recovery signal capitulation, while November\u2019s $64M of ETF outflows caps any run past $74. A daily close below $64.45 breaks the bounce and invalidates this call.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Self-check the gate before writing: 1-300 UTF-8 characters, not only whitespace.
if (entry.length < 1 || entry.length > 300 || entry.trim().length === 0) {
  throw new Error(`entry.txt gate failed: ${entry.length} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
