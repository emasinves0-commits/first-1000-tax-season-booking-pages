// main.ts — entrypoint for the first-$1000 tax-season booking-pages entry.
//
// The entry text is assembled from individual sentences so each claim
// stays readable and editable on its own line. The sentences are joined
// with a single space into one paragraph, validated, and written to
// entry.txt inside the output directory provided by the runner.
//
// Only Node builtins are used (node:fs and node:path) so the file runs
// unchanged under both Node's type-stripping mode and Bun.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The eight sentences of the entry, in order. Keep each sentence on a
// single line; the paragraph is produced by joining them with spaces.
const SENTENCES: string[] = [
  "Make $1,000 this week selling booking pages to tax preparers before January.",
  "Today the agent scrapes 100 local preparers' Google listings, finds 20 with broken hours or dead booking links, and builds each a demo page: their name, services, open January slots, and a document-intake form (free hosting).",
  "Days 2-4 it emails each preparer their demo link naming their exact error: 'Your listing sends January clients to a dead link; this page books them and collects their documents. $349 puts it on your domain in 24 hours.'",
  "Most will ignore it; you need only 3 yeses from 20.",
  "3 x $349 = $1,047, about $1,016 after card fees; a fourth sale reaches ~$1,350, so one refund cannot sink the week.",
  "Payment links pay out in two days, so sales closed by day 4 land by day 6.",
  "Cost to start: $0.",
  "The agent does research, builds, outreach, and follow-ups; you approve sends and transfer paid pages.",
];

// The runner accepts entries between 1 and 900 characters long.
const MIN_LENGTH = 1;
const MAX_LENGTH = 900;

// Join the sentences into a single paragraph with single spaces.
// Empty or whitespace-only sentences are rejected so a stray blank
// entry in the array cannot silently produce a double space.
function buildEntry(sentences: string[]): string {
  for (const sentence of sentences) {
    if (sentence.trim().length === 0) {
      throw new Error("sentence must not be empty");
    }
  }
  return sentences.join(" ");
}

// Enforce the length window required by the runner. Anything outside
// 1-900 characters is a hard failure rather than a truncated entry.
// The paragraph must also be clean single-spaced text: no leading or
// trailing whitespace, no double spaces, and no blank lines, since
// the entry is scored as one block of prose.
function validateEntry(entry: string): void {
  if (entry.length < MIN_LENGTH || entry.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${entry.length} is outside ${MIN_LENGTH}-${MAX_LENGTH} characters`,
    );
  }
  if (entry !== entry.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (entry.includes("  ")) {
    throw new Error("entry must use single spaces between sentences");
  }
  if (entry.includes("\n\n")) {
    throw new Error("entry must not contain blank lines");
  }
}

// Resolve where entry.txt belongs. The runner sets MAKEFUN_OUTPUT_DIR;
// fall back to /output when it is absent (local runs, manual checks).
function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outputDir, "entry.txt");
}

function main(): void {
  const entry = buildEntry(SENTENCES);
  validateEntry(entry);

  const outputPath = resolveOutputPath();
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, entry, "utf8");
  chmodSync(outputPath, 0o644);

  console.log(`wrote ${entry.length} characters to ${outputPath}`);
}

main();
