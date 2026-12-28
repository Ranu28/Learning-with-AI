// Shared setup for all tools. Packages are installed in the temp folder, never inside this repo.
import fs from "fs";
import os from "os";
import path from "path";
import { execFileSync, execSync } from "child_process";
import { createHash } from "crypto";
import { createRequire } from "module";
import { fileURLToPath, pathToFileURL } from "url";
import * as art from "./art.mjs";
import { LANGUAGES } from "./words.mjs";

export const LIB = path.dirname(fileURLToPath(import.meta.url));
export const TOOLS = path.dirname(LIB);
export const REPO = path.dirname(TOOLS);
export const CACHE = path.join(os.tmpdir(), "learning-notes-tools");

export const read = file => fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
export function stop(message) { console.error("STOP: " + message); process.exit(1); }
export function mustExist(file, help) { if (!fs.existsSync(file)) stop(`${path.relative(REPO, file)} is missing. ${help}`); return file; }
export function option(name) { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; }
// The words after the command that are not options: the subject folder and, for videos, the video id.
export const given = process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && !["--out", "--language"].includes(all[i - 1]));

// Each version of a package list gets its own folder, which appears only when it is complete.
// So chats that work at the same time cannot disturb each other.
function installed(name, list, install) {
  const dir = path.join(CACHE, `${name}-${createHash("sha256").update(read(list)).digest("hex").slice(0, 8)}`), mine = `${dir}-${process.pid}`;
  if (fs.existsSync(dir)) return dir;
  console.log(`Installing ${name} in the temp folder (first use only)`);
  fs.mkdirSync(mine, { recursive: true });
  try {
    install(mine);
    for (let tries = 0; !fs.existsSync(dir); tries++) {
      try { fs.renameSync(mine, dir); } catch (error) { if (tries === 20) throw error; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500); }
    }
  } finally { fs.rmSync(mine, { recursive: true, force: true, maxRetries: 5 }); }
  return dir;
}

export function packages() {
  const dir = installed("packages", path.join(TOOLS, "package-lock.json"), target => {
    for (const f of ["package.json", "package-lock.json"]) fs.copyFileSync(path.join(TOOLS, f), path.join(target, f));
    execSync("npm ci --no-audit --no-fund --loglevel=error", { cwd: target, stdio: "inherit" });
  });
  const require = createRequire(path.join(dir, "x.js"));
  return { dir: path.join(dir, "node_modules"), load: async name => { const m = await import(pathToFileURL(require.resolve(name)).href); return m.default ?? m; } };
}

export function python(list = "requirements.txt") {
  const dir = installed(`python-${path.basename(list, ".txt")}`, path.join(TOOLS, list), target => {
    execFileSync("python", ["-m", "venv", target], { stdio: "inherit" });
    execFileSync(path.join(target, "Scripts", "python.exe"), ["-m", "pip", "install", "--quiet", "--disable-pip-version-check", "-r", path.join(TOOLS, list)], { stdio: "inherit" });
  });
  return path.join(dir, "Scripts", "python.exe");
}

// A subject is a folder in the repo, such as SecurityTesting. English is in NotesAI and Sinhala in NotesAI-Sinhala, each with its own source/subject.mjs.
export async function loadSubject(folder = "", language = option("--language") ?? "en") {
  const words = LANGUAGES[language], home = path.resolve(REPO, folder);
  if (!words) stop(`Unknown language "${language}". Use one of: ${Object.keys(LANGUAGES).join(", ")}`);
  const command = (name, code) => code === "en" ? name : `${name} --language ${code}`;
  const ready = name => Object.keys(LANGUAGES).filter(code => fs.existsSync(path.resolve(REPO, name, LANGUAGES[code].folder, "source", "subject.mjs"))).map(code => command(name, code));
  const notes = path.join(home, words.folder), source = path.join(notes, "source"), settings = path.join(source, "subject.mjs");
  if (!folder || !fs.existsSync(settings)) stop(folder && fs.existsSync(home)
    ? `${folder} has no ${words.folder}/source/subject.mjs yet. Create it first, as explained in tools/README.md${ready(folder).length ? `. Ready to use: ${ready(folder).join(", ")}` : ""}`
    : `Give the folder of a subject. Ready to use: ${fs.readdirSync(REPO).flatMap(ready).join(", ")}`);
  const config = (await import(pathToFileURL(settings).href)).default(art), id = path.basename(home) + (language === "en" ? "" : `-${language}`);
  const parts = fs.readdirSync(notes, { withFileTypes: true }).filter(d => d.isDirectory() && /^\d+\. /.test(d.name)).map(d => d.name).sort((a, b) => parseInt(a) - parseInt(b));
  const topics = parts.flatMap((name, part) => fs.readdirSync(path.join(notes, name)).filter(f => /^\d+-.+\.md$/.test(f)).sort((a, b) => parseInt(a) - parseInt(b)).map(file => {
    const text = read(path.join(notes, name, file)), heading = text.match(/^# (\d+)\. (.+)$/m);
    if (!heading) stop(`${file} needs a first heading such as "# 1. What is it?"`);
    return { part, file, dir: path.join(notes, name), text, number: +heading[1], title: heading[2].trim(), page: file.replace(/\.md$/, ".html"), ...config.topics?.[heading[1]] };
  }));
  // A translation may have only some of the topics, with the same numbers as in English.
  topics.forEach((t, i) => {
    if (parseInt(t.file) !== t.number || (language === "en" ? t.number !== i + 1 : t.number <= (topics[i - 1]?.number ?? 0))) stop(`${t.file}: topic numbers must run 1, 2, 3 ... across all parts, in the file name and in the heading`);
  });
  return { ...config, id, language, words, command: command(folder, language), source, notes, html: path.join(notes, "html"), parts, topics };
}

export function lessonParts(s) {
  const seen = new Set();
  return s.parts.flatMap((folder, index) => {
    const topics = s.topics.filter(t => t.part === index);
    if (!topics.length) return [];
    const number = parseInt(folder, 10);
    if (seen.has(number)) stop(`${s.command}: two parts start with the number ${number}. Give each part its own number`);
    seen.add(number);
    return [{ number, title: s.partTitles?.[number] ?? folder.replace(/^\d+\. /, ""), anchor: `part-${number}`, topics }];
  });
}
