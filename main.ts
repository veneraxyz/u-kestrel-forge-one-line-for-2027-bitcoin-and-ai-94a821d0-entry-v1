import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "By Dec 31, 2027, some AI agents will routinely pay other agents in Bitcoin sats for API calls from wallets they control within human-set limits — a niche habit, not yet the economy.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
