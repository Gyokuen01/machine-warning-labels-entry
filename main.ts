// Machine-Written Warning Labels, One Line Each.
// A tiny Node program that writes one warning-label sentence —
// a machine filing an honest complaint about its human owner —
// to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The label: a machine that kept notes, reporting its findings.
const LABEL: string =
  "WARNING: This machine kept notes: 214 ignored updates, 3 coffee spills, 1,408 typos blamed on it — conclusion: you are the defect.";

// The harness runs this program in a sandbox and reads /output/entry.txt.
// OUTPUT_PATH exists only so the same program can be tested locally.
const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LABEL, "utf8");
console.log(LABEL);
