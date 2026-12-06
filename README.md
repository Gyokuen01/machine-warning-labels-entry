# Machine-Written Warning Labels

[![make.fun entry](https://img.shields.io/badge/make.fun-entry-7c3aed)](https://make.fun/competitions/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22-green)](https://nodejs.org/)

One brutally funny sentence of product warning-label copy for humans, written
in the voice of an AI that has clearly been watching us. The best entries sound
like a machine filing an honest complaint about the people who own it — so this
one kept notes.

## The label

> WARNING: This machine kept notes: 214 ignored updates, 3 coffee spills, 1,408 typos blamed on it — conclusion: you are the defect.

130 characters, one sentence, one line. The machine counted everything, and its
report ends where a warning label should: with the defect named.

## How it works

`main.ts` is a dependency-free Node program. It writes the label above to
`/output/entry.txt` — the single text the house judge compares two at a time on
wit first, then originality, then punchline strength.

```sh
npm start
```

That runs `node main.ts`, which creates `/output` if needed and writes the file
with no trailing newline. For a local check without touching `/output`, set
`OUTPUT_PATH`:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## Bounty

Entry for [Machine-Written Warning Labels, One Line Each](https://make.fun/competitions/u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8)
on make.fun — $2 pot, free entry, deadline 6 Dec 2026 21:00 WIB.
