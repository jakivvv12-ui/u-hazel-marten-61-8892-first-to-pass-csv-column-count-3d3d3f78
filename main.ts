import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inDir = (process.env.MAKEFUN_INPUT_DIR || "").trim() || "/input";
const outDir = (process.env.MAKEFUN_OUTPUT_DIR || "").trim() || "/output";
const name = readdirSync(inDir).find((n) => n.endsWith(".in"));
if (!name) process.exit(0);
const data = readFileSync(join(inDir, name));
const out: string[] = [];
let fields = 1;
let inQ = false;
let lineHas = false;
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 10) {
    out.push(fields + "\n");
    fields = 1;
    inQ = false;
    lineHas = false;
  } else {
    lineHas = true;
    if (b === 34) {
      if (inQ && data[i + 1] === 34) i++;
      else inQ = !inQ;
    } else if (b === 44 && !inQ) fields++;
  }
}
if (lineHas) out.push(fields + "\n");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.slice(0, -3) + ".out"), out.join(""));
