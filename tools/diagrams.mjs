// Draws the diagrams and GIFs of a subject from NotesAI/source/diagrams.py.
// Usage: node tools/diagrams.mjs <SubjectFolder> [--language si] [--out <other notes folder>]
import path from "path";
import { execFileSync } from "child_process";
import { LIB, given, loadSubject, option, python } from "./lib/setup.mjs";

const s = await loadSubject(given[0]);
execFileSync(python(), ["-B", path.join(s.source, "diagrams.py"), option("--out") ?? s.notes], { stdio: "inherit", env: { ...process.env, PYTHONPATH: LIB, PYTHONUTF8: "1" } });
console.log("Diagrams are ready. Look at every one of them before you use it.");
