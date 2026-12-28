import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "learning-library-test-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const file of ["library.mjs", "lib/setup.mjs", "lib/art.mjs", "lib/words.mjs"]) {
    const target = path.join(root, "tools", file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(new URL(file, import.meta.url), target);
  }
  return root;
}

function website(root, folder, edition, settings, parts) {
  const notes = path.join(root, folder, edition);
  fs.mkdirSync(path.join(notes, "source"), { recursive: true });
  fs.writeFileSync(path.join(notes, "source", "subject.mjs"), `export default () => (${JSON.stringify({ area: "Testing", summary: "Start here.", ...settings })});`);
  for (const [part, number, title] of parts) {
    fs.mkdirSync(path.join(notes, part));
    fs.writeFileSync(path.join(notes, part, `0${number}-example.md`), `# ${number}. ${title}\n`);
  }
  fs.mkdirSync(path.join(notes, "html"));
  fs.writeFileSync(path.join(notes, "html", "index.html"), parts.map(([part]) => `<section id="part-${parseInt(part, 10)}"></section>`).join("\n"));
}

const build = root => spawnSync(process.execPath, [path.join(root, "tools", "library.mjs")], { encoding: "utf8" });

test("groups numbered parts and a standalone course under the same subject", t => {
  const root = fixture(t), parent = { name: "Performance Testing" };
  website(root, "PerformanceTesting", "NotesAI", parent, [
    ["1. Fundamentals", 1, "First topic"], ["2. Practice", 2, "Second topic"]
  ]);
  website(root, "PerformanceTesting", "NotesAI-Sinhala", parent, [["2. Practice", 2, "Translated topic"]]);
  website(root, "K6Course", "NotesAI", { name: "Load Testing with k6", parentSubject: "PerformanceTesting" }, [["1. Getting started", 1, "First k6 topic"]]);

  const result = build(root);
  assert.equal(result.status, 0, result.stderr);
  const dashboard = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const cards = dashboard.match(/<article\b[\s\S]*?<\/article>/g);
  assert.equal(cards.length, 1);
  assert.match(cards[0], /<h3[^>]*>Performance Testing<\/h3>/);
  const rows = [...cards[0].matchAll(/<h4[^>]*>([^<]+)<\/h4>([\s\S]*?)<\/ul>/g)];
  assert.deepEqual(rows.map(row => row[1]), ["Part 1: Fundamentals", "Part 2: Practice", "Load Testing with k6"]);
  const links = rows.map(row => [...row[2].matchAll(/href="([^"]+)"/g)].map(match => match[1]));
  assert.deepEqual(links, [
    ["PerformanceTesting/NotesAI/html/index.html#part-1"],
    ["PerformanceTesting/NotesAI/html/index.html#part-2", "PerformanceTesting/NotesAI-Sinhala/html/index.html#part-2"],
    ["K6Course/NotesAI/html/index.html"]
  ]);
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.match(readme, /\| Performance Testing \| Part 2: Practice \|.*index\.html#part-2/);
  assert.match(readme, /\| Performance Testing \| Load Testing with k6 \|.*K6Course\/NotesAI\/html\/index\.html/);
});

test("rejects a standalone course whose parent subject is missing", t => {
  const root = fixture(t);
  website(root, "K6Course", "NotesAI", { name: "Load Testing with k6", parentSubject: "PerformanceTesting" }, [["1. Getting started", 1, "First topic"]]);
  const result = build(root);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /K6Course.*parentSubject.*PerformanceTesting/);
  assert.equal(fs.existsSync(path.join(root, "index.html")), false);
});
