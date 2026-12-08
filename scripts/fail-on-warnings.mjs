#!/usr/bin/env node
/**
 * Runs an npm script and fails if its output contains a warning, even when the script
 * itself exits 0. Used for tools that warn without failing (next build, storybook build).
 *
 * Usage: node scripts/fail-on-warnings.mjs <npm-script-name>
 */
import { spawn } from "node:child_process";
import { stripVTControlCharacters } from "node:util";

const script = process.argv[2];
if (!script || process.argv.length > 3) {
  console.error("Usage: node scripts/fail-on-warnings.mjs <npm-script-name>");
  process.exit(2);
}

// Warning markers printed by npm, Node, Next.js (⚠), Vite ((!)) and Storybook (▲ inside its log frames).
const WARNING = /(⚠|\(!\)|│\s*▲|^\s*▲(?! Next\.js)|\bwarn(ing)?\b|DeprecationWarning)/i;
// Known-harmless lines that contain the word "warn" without being warnings.
const IGNORE = [/^npm notice/];
// CI sets this only when no Next.js build cache could be restored, so the warning is expected.
if (process.env.ALLOW_COLD_NEXT_CACHE === "true") IGNORE.push(/No build cache found/);

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
const child = spawn(`${npm} run ${script}`, { shell: true, env: { ...process.env, FORCE_COLOR: "0" } });

let output = "";
for (const stream of [child.stdout, child.stderr]) {
  stream.on("data", (chunk) => {
    output += chunk;
    process.stdout.write(chunk);
  });
}

child.on("close", (code) => {
  if (code !== 0) process.exit(code ?? 1);
  const warnings = output
    .split(/\r?\n/)
    .map((line) => stripVTControlCharacters(line))
    .filter((line) => WARNING.test(line) && !IGNORE.some((re) => re.test(line)));
  if (warnings.length > 0) {
    console.error(`\n✖ ${warnings.length} warning line(s) in "npm run ${script}". Warnings fail CI:\n`);
    for (const line of warnings) console.error(`  ${line.trim()}`);
    process.exit(1);
  }
  console.log(`\n✔ "npm run ${script}" finished with no warnings.`);
});
