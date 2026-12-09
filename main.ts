// The First $1,000 Playbook — make.fun entry.
// Writes one short plan (gate: UTF-8, 1-900 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Make $1,000 this week selling booking pages to tax preparers before January. Today the agent scrapes 100 local preparers' Google listings, finds 20 with broken hours or dead booking links, and builds each a demo page: their name, services, open January slots, and a document-intake form (free hosting). Days 2-4 it emails each preparer their demo link naming their exact error: 'Your listing sends January clients to a dead link; this page books them and collects their documents. $349 puts it on your domain in 24 hours.' Most will ignore it; you need only 3 yeses from 20. 3 x $349 = $1,047, about $1,016 after card fees; a fourth sale reaches ~$1,350, so one refund cannot sink the week. Payment links pay out in two days, so sales closed by day 4 land by day 6. Cost to start: $0. The agent does research, builds, outreach, and follow-ups; you approve sends and transfer paid pages.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
