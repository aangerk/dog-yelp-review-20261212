// Your Dog's One-Line Yelp Review of Living With You.
// Writes one dog-voice Yelp review (184 characters) to /output/entry.txt:
// a four-star verdict on the location under his desk, unreliable ball
// service, and a reviewer who will come back because he lives here.
// Deterministic: Node standard library only, no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "★★★★☆ Great location (under his desk), unreliable service: he throws the ball, says 'last one' 14 times, then acts betrayed when I return it mid-Zoom call. Will come back. I live here.";

// Self-check: the gate accepts 1-199 characters, not only white space,
// on a single line; this entry also carries no link.
const chars = [...LINE].length;
if (
  chars < 1 ||
  chars > 199 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n") ||
  /https?:\/\//.test(LINE)
) {
  throw new Error(`entry must be one link-free line of 1-199 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
