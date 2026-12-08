import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "H0-2:06:00 alarm,wallet\u2191;'I slept,AI farmed\u2014how much?'C:1-word Anton64 mid;yellow $/time/verb.R:0-3 wake,3-9 02:00 claim,9-15 03:30 swap*,15-21 05:00 fail*,21-27 balance,27-30 'Tomorrow?'\u2192loop (*rehook).T:Runway9:16 24fps,ElevenLabs,CapCut -14LUFS.Series:H/C/R fixed,log new.";
function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 280 || ENTRY.trim().length === 0) throw new Error(`gate fail: ${chars} chars`);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, ENTRY, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch");
  console.log(`ok ${chars} chars`);
}
main();
