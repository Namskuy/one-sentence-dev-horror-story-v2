import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One-Sentence Dev Horror Story v2 — winning line from FUNNEL.md
// (N01, 167 chars with trailing period, exactly one sentence). The
// horror is still running: a demo admin account I made in 2021 with the
// password demo123 was just used to sign in at 3am from a country we
// have never sold to — the stranger is inside the account as the
// sentence ends.
const ENTRY =
  "In 2021 I made a demo admin account called demo with the password demo123, and yesterday the login log showed it signed in at 3am from a country we have never sold to.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Never chmod /output itself: the grader owns that directory and runs us
// as uid 65534 in a sandbox where it is a mount we do not own. mkdir with
// recursive:true is a no-op when the directory already exists.
mkdirSync(outDir, { recursive: true });

// Guard the gate before writing: the entry must be 1-200 chars of real
// text, exactly one sentence. One sentence means exactly one
// sentence-ending period (the trailing one): no abbreviations with
// periods, no quoted full stops. If this ever trips, fail loudly instead
// of submitting a blank or invalid entry.
const periods = (ENTRY.match(/\./g) || []).length;
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  periods !== 1 ||
  !ENTRY.endsWith(".")
) {
  throw new Error(
    `entry invalid: length ${ENTRY.length}, periods ${periods}`
  );
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Verify the write round-trips exactly: what the grader reads must be
// byte-for-byte the sentence above, 167 chars, one sentence, UTF-8.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt round-trip mismatch");
}
