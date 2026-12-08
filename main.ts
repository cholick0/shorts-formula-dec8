import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "H0-2:06:00 alarm+wallet\u2191$;'I slept,AI farmed\u2014how much?'C:1-word Anton64 center;yellow $/time/verb.R:0-3 wake,3-9 02:00 claim,9-15 03:30 swap*,15-21 05:00 fail*,21-27 payoff$,27-30 'Tomorrow?'\u2192loop (*rehook).T:Runway9:16 24fps,ElevenLabs,CapCut -14LUFS.Series:H/C/R fixed,log new.";
function validate(entry: string): number {
  const chars = [...entry].length;
  if (chars < 1 || chars > 280) throw new Error(`gate fail: ${chars} chars (need 1-280)`);
  if (entry.trim().length === 0) throw new Error("gate fail: whitespace only");
  if (entry !== entry.trim()) throw new Error("gate fail: leading/trailing whitespace");
  if (/[\r\n]/.test(entry)) throw new Error("gate fail: line break in single-line entry");
  // UTF-8 round-trip must be lossless (catches lone surrogates / bad encoding).
  const bytes = Buffer.from(entry, "utf8");
  if (bytes.toString("utf8") !== entry) throw new Error("gate fail: UTF-8 round-trip mismatch");
  if (entry.includes("\uFFFD")) throw new Error("gate fail: replacement character present");
  new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  // Required formula locks, in order: hook, caption, retention, tools, series.
  const markers = ["H0-2:", "C:", "R:", "T:", "Series:"];
  let at = -1;
  for (const m of markers) {
    const i = entry.indexOf(m, at + 1);
    if (i < 0) throw new Error(`gate fail: missing or out-of-order marker ${m}`);
    at = i;
  }
  // Formula must stay applied to the example Short's beats.
  for (const beat of ["06:00", "02:00", "03:30", "05:00"]) {
    if (!entry.includes(beat)) throw new Error(`gate fail: missing example beat ${beat}`);
  }
  return chars;
}
function main(): void {
  const chars = validate(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, ENTRY, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch");
  if (!readFileSync(path).equals(Buffer.from(ENTRY, "utf8"))) throw new Error("read-back byte mismatch");
  console.log(`ok ${chars} chars`);
}
main();
