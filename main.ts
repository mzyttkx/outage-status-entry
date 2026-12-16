import * as fs from "node:fs";
import * as path from "node:path";

// Finisher revision: calm 3 a.m. outage status, updates promised.
const status =
  "Production is down, coffee is up, and the engineers who broke it are fixing it now - updates every 15 minutes.";
for (const must of ["Production", "coffee", "15 minutes"]) {
  if (!status.includes(must)) throw new Error("status missing: " + must);
}
if ([...status].length > 140) throw new Error("status overruns 140 chars");
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), status + "\n", "utf8");
console.log(status);
