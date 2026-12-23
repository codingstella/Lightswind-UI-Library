#!/usr/bin/env node
// Copies the live library counts from lightswind.com into README.md, LLMS.md and package.json.
//
//   node scripts/sync-stats.mjs           write the current numbers
//   node scripts/sync-stats.mjs --check   exit 1 if a file is out of date, change nothing
//   node scripts/sync-stats.mjs --about   print the GitHub About text
//
// In Markdown, a number sits between markers: <!--stat:components-->340+<!--/stat-->
// Numbers are rounded down the way the website does it (343 -> 340+), so files only change when a
// count passes the next ten.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const SOURCE = process.env.STATS_URL || "https://lightswind.com/.well-known/brand-facts.json";
const KEYS = ["components", "freeComponents", "proComponents", "blocks", "templates"];
const file = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const claim = (n) => (n < 20 ? String(n) : `${Math.floor(n / 10) * 10}+`);

const res = await fetch(SOURCE, { signal: AbortSignal.timeout(20_000) });
if (!res.ok) throw new Error(`${SOURCE} answered ${res.status}`);
const { library } = await res.json();
for (const key of KEYS) {
  if (!Number.isInteger(library?.[key]) || library[key] <= 0) throw new Error(`No usable "${key}" count at ${SOURCE}`);
}
const stats = Object.fromEntries(KEYS.map((key) => [key, claim(library[key])]));

const about =
  `Animated React and Tailwind CSS components, blocks and templates. ${stats.components} components (${stats.freeComponents} free, MIT): ` +
  "3D, WebGL backgrounds, text effects, cursors and liquid glass. Install as source code with the CLI, or through the MCP server in Claude, Cursor and Copilot.";
const description =
  `Add animated React and Tailwind CSS components to your project as source code. ${stats.components} components, ` +
  `${stats.freeComponents} free (MIT), plus blocks, templates and an MCP server.`;

if (process.argv.includes("--about")) {
  console.log(about);
  process.exit(0);
}

const fillMarkers = (text) =>
  text.replace(/<!--stat:(\w+)-->[^<]*<!--\/stat-->/g, (_, key) => {
    if (!stats[key]) throw new Error(`Unknown stat marker "${key}"`);
    return `<!--stat:${key}-->${stats[key]}<!--/stat-->`;
  });
const updates = {
  "README.md": fillMarkers,
  "LLMS.md": fillMarkers,
  "package.json": (text) => text.replace(/^(\s*"description": ).*?(,?)$/m, (_, start, comma) => `${start}${JSON.stringify(description)}${comma}`),
};

const changed = [];
for (const [name, update] of Object.entries(updates)) {
  const before = readFileSync(file(name), "utf8");
  const after = update(before);
  if (after === before) continue;
  changed.push(name);
  if (!process.argv.includes("--check")) writeFileSync(file(name), after);
}
console.log(changed.length ? `${process.argv.includes("--check") ? "Out of date" : "Updated"}: ${changed.join(", ")}` : "Stats are up to date.");
if (changed.length && process.argv.includes("--check")) process.exit(1);
