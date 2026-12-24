// The Funniest One-Line Excuse Your Wi-Fi Router Gave for Dropping
// Your Call — make.fun entry, written to entry.txt.
//
// The router is not sorry in the way a machine is sorry. It is
// sorry in the way a roommate is sorry: it panicked, it hid, and
// it would absolutely do it again if the fridge starts streaming.
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: one line, one
// sentence, first person, with the dropped call named outright.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in escalating order: the innocent devices first,
// then the fridge nobody introduced, then the cowardice. The
// remote is the right hiding companion — it is the other small
// plastic box that disappears into the couch when things get hard.
const LINE =
  "Sorry I dropped your call: your laptop, phone, TV, and that " +
  "fridge you never introduced me to all started streaming at " +
  "once, so I blinked twice, pretended to reboot, and hid behind " +
  "the couch cushions like the remote.";

const MAX_CHARS = 240;

const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) => /\bI\b/.test(t) && /\bme\b/.test(t),
    why: "the router speaks in first person",
  },
  {
    ok: (t) => t.toLowerCase().includes("dropped your call"),
    why: "must own up to dropping the call",
  },
  {
    ok: (t) => t.toLowerCase().includes("fridge"),
    why: "the uninvited fridge is the last straw",
  },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  { ok: (t) => t.endsWith("."), why: "the excuse lands with a full stop" },
  {
    ok: (t) => t.split(/\s+/).length <= 45,
    why: "a one-liner stays under 45 words",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`wifi-router-excuse entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wifi-router-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
