// Makes narrated videos from NotesAI/source/videos.json (words) and scenes.js (drawings).
// Usage: node tools/videos.mjs <SubjectFolder> [video-id] [--language si] [--out <other folder>]
import fs from "fs";
import path from "path";
import { execFileSync, spawn } from "child_process";
import { pathToFileURL } from "url";
import { CACHE, LIB, TOOLS, given, loadSubject, mustExist, option, packages, python, read, stop } from "./lib/setup.mjs";

const FPS = 25, s = await loadSubject(given[0]), only = given[1];
for (const f of ["videos.json", "scenes.js"]) mustExist(path.join(s.source, f), "Videos need it, as explained in tools/README.md");
const all = JSON.parse(read(path.join(s.source, "videos.json"))), list = all.filter(v => !only || v.id === only);
if (!list.length) stop(`videos.json has no video "${only}". It has: ${all.map(v => v.id).join(", ")}`);
const { dir, load } = packages(), { chromium } = await load("playwright-core");
const OUT = option("--out") ?? path.join(s.html, "assets", "videos"), WORK = path.join(CACHE, "video", s.id), SHEETS = path.join(CACHE, "screenshots", s.id);
for (const d of [OUT, WORK, SHEETS]) fs.mkdirSync(d, { recursive: true });

const chosen = path.join(WORK, "words.json");
fs.writeFileSync(chosen, JSON.stringify(list));
if (s.language === "si") {
  const cannotRead = list.flatMap(v => v.beats.map((b, i) => [v.id, i, (b.s ?? b.c).match(/[^\u0D80-\u0DFF\u200D\s.,?!:;'"“”‘’()\-–…]+/g)])).filter(b => b[2]);
  if (cannotRead.length) stop(`The Sinhala voice reads only Sinhala letters. In videos.json, add "s" to these scenes, with everything written in Sinhala letters:\n${cannotRead.map(([id, i, found]) => `  ${id}, scene ${i}: ${found.join(" ")}`).join("\n")}`);
  try { execFileSync(python("requirements-voice.txt"), ["-B", path.join(TOOLS, "narrate_sinhala.py"), chosen, WORK, path.join(CACHE, "voice")], { stdio: "inherit", env: { ...process.env, PYTHONUTF8: "1" } }); } catch { process.exit(1); }
} else execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", path.join(TOOLS, "narrate.ps1"), "-Json", chosen, "-Out", WORK], { stdio: "inherit" });

const engine = path.join(WORK, "video.html");
fs.writeFileSync(engine, read(path.join(LIB, "video.html")).replaceAll("{{PACKAGES}}", pathToFileURL(dir).href).replace("/*SCENES*/", () => read(path.join(s.source, "scenes.js"))));
const browser = await chromium.launch({ channel: "msedge" }), page = await browser.newPage();
page.on("pageerror", e => { console.error("Error in scenes.js: " + e.message); process.exitCode = 1; });

for (const v of list) {
  let at = .5;
  const voice = v.beats.map((b, i) => {
    const wav = path.join(WORK, `${v.id}-${i}.wav`), seconds = +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav]);
    b.at = i ? at - .25 : 0; b.speak = at; at += seconds + .45;
    return wav;
  });
  const total = at + 1.3, file = path.join(OUT, `${v.id}.mp4`);
  await page.goto(pathToFileURL(engine).href);
  await page.evaluate(([id, title, times]) => start(id, title, times), [v.id, v.title, { beats: v.beats, total, language: s.language }]);
  const sound = voice.map((_, i) => `[${i + 1}:a]aresample=44100,adelay=${Math.round(v.beats[i].speak * 1000)}[a${i}]`).join(";") + ";" + voice.map((_, i) => `[a${i}]`).join("") + `amix=inputs=${voice.length}:normalize=0,loudnorm=I=-18:TP=-2,aresample=44100,apad[a]`;
  const ff = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", FPS, "-c:v", "mjpeg", "-i", "-", ...voice.flatMap(w => ["-i", w]), "-filter_complex", sound, "-map", "0:v", "-map", "[a]", "-t", total.toFixed(2), "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart", file], { stdio: ["pipe", "inherit", "inherit"] });
  const closed = new Promise(r => ff.on("close", r));
  for (;;) {
    const frames = await page.evaluate(fps => window.frames(12, fps), FPS);
    if (!frames.length) break;
    for (const f of frames) if (!ff.stdin.write(Buffer.from(f, "base64"))) await new Promise(r => ff.stdin.once("drain", r));
  }
  ff.stdin.end();
  if (await closed) stop(`ffmpeg could not make ${v.id}.mp4`);

  // One picture with a frame from every scene, so the video can be checked by eye.
  const frame = i => path.join(WORK, `${v.id}-${String(i).padStart(2, "0")}.png`), sheet = path.join(SHEETS, `video-${v.id}.png`);
  v.beats.forEach((b, i) => { const end = v.beats[i + 1]?.at ?? total; execFileSync("ffmpeg", ["-y", "-v", "error", "-ss", (b.at + (end - b.at) * .8).toFixed(2), "-i", file, "-frames:v", "1", "-vf", "scale=640:-1", frame(i)]); });
  execFileSync("ffmpeg", ["-y", "-v", "error", "-framerate", "1", "-i", path.join(WORK, `${v.id}-%02d.png`), "-vf", `tile=2x${Math.ceil(v.beats.length / 2)}:padding=8:color=gray`, "-frames:v", "1", sheet]);
  v.beats.forEach((_, i) => fs.rmSync(frame(i)));
  console.log(`${v.id}: ${total.toFixed(1)} seconds. The scenes start at ${v.beats.map(b => Math.round(b.at)).join(", ")}. Look at every scene in ${sheet}`);
}
await browser.close();
