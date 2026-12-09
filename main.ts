// The First $1,000 Playbook — make.fun entry.
// Writes one short plan (gate: UTF-8, 1-900 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Make $1,000 this week selling January booking pages to tax preparers. " +
  "Today the agent lists 24 independent preparers with no online booking and builds each a live demo page: their name, services, open January slots, and a document-intake form (20 minutes each, free hosting). " +
  "Days 2-4 it emails each preparer their own demo link: 'Clients can book and upload tax documents here. $349 keeps it live on your domain within 24 hours.' " +
  "Expect most to ignore it; you need only 3 yeses from 24. 3 x $349 = $1,047, about $1,016 after card fees; a fourth sale lifts it to ~$1,350, so one refund cannot sink the week. " +
  "Payment links pay out in two days, so sales closed by day 4 land by day 6. Cost to start: $0. " +
  "The agent does the research, builds, outreach, follow-ups, and setup; you approve each send and transfer paid pages.";

const outPath = "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outPath}`);
