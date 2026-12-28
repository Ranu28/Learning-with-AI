// Builds the library dashboard (index.html) and README.md in the repo root from every subject that has a website.
// One card per subject, with a button for each language, and the cards grouped by the "area" in subject.mjs.
// Usage: node tools/library.mjs
import fs from "fs";
import path from "path";
import { REPO, loadSubject, stop } from "./lib/setup.mjs";
import { LANGUAGES } from "./lib/words.mjs";

const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const href = file => path.relative(REPO, file).split(path.sep).map(encodeURIComponent).join("/");
const lang = code => code === "en" ? "" : ` lang="${code}"`;

const subjects = [];
for (const dir of fs.readdirSync(REPO, { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith(".") || dir.name === "tools") continue;
  const editions = [];
  for (const code of Object.keys(LANGUAGES)) {
    if (!fs.existsSync(path.join(REPO, dir.name, LANGUAGES[code].folder, "source", "subject.mjs"))) continue;
    const s = await loadSubject(dir.name, code), site = path.join(s.html, "index.html");
    if (!fs.existsSync(site)) { console.log(`Note: ${s.command} has no website yet, so it is not on the dashboard. Run: node tools/site.mjs ${s.command}`); continue; }
    editions.push({ s, code, site: href(site), notes: href(path.join(s.notes, "README.md")), videos: s.topics.flatMap(t => t.videos ?? []).length });
  }
  if (!editions.length) continue;
  const areas = [...new Set(editions.map(e => e.s.area))];
  if (areas.includes(undefined)) stop(`${dir.name}: every source/subject.mjs needs area: "...", the group on the dashboard, such as "Testing". Write it in English`);
  if (areas.length > 1) stop(`${dir.name}: the languages have different areas in subject.mjs (${areas.join(", ")}). Use the same English word in all of them`);
  const main = editions[0];
  subjects.push({ folder: dir.name, area: areas[0], name: main.s.name, summary: main.s.summary ?? main.s.description, code: main.code, editions });
}
if (!subjects.length) stop("No subject has a website yet. Build one with: node tools/site.mjs <SubjectFolder>");

const areas = [...new Set(subjects.map(s => s.area))].sort().map(area => [area, subjects.filter(s => s.area === area).sort((a, b) => a.name.localeCompare(b.name))]);
const editionCount = subjects.reduce((n, s) => n + s.editions.length, 0);

const card = s => `<li><article class="card" aria-labelledby="${s.folder}">
            <h3 id="${s.folder}"${lang(s.code)}>${esc(s.name)}</h3>
            <p${lang(s.code)}>${esc(s.summary)}</p>
            <ul class="editions" aria-label="Languages of ${esc(s.name)}">
${s.editions.map(e => `              <li><a href="${e.site}" hreflang="${e.code}"${lang(e.code)}><b>${e.s.words.name}</b><span>${esc(e.s.words.count(e.s.topics.length, e.videos))}</span></a></li>`).join("\n")}
            </ul>
          </article></li>`;

fs.writeFileSync(path.join(REPO, "index.html"), `<!doctype html>
<!-- Made by tools/library.mjs. Do not edit by hand: run node tools/library.mjs -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Learning Library</title>
  <meta name="description" content="Beginner lessons in simple language, with diagrams, short videos and real examples.">
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2312372F'/%3E%3Cpath d='M4 25L11 9H21L28 25' fill='none' stroke='%23F5C93B' stroke-width='4' stroke-linejoin='round' stroke-linecap='round'/%3E%3C/svg%3E">
  <style>
    :root { color-scheme: light; font: 100%/1.55 system-ui, "Nirmala UI", sans-serif; background: #f8f5ed; color: #1e2924; }
    body { margin: 0; }
    main { max-width: 68rem; margin-inline: auto; padding: clamp(1rem, 5vw, 4rem); }
    header { padding: clamp(1.5rem, 5vw, 3.5rem); border-radius: 1.25rem; background: #17352b; color: #fffdf6; }
    .eyebrow { margin: 0; font-size: .8rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
    h1 { margin: .3em 0; font: 400 clamp(2rem, 6vw, 4rem)/1.05 Georgia, serif; }
    header > :last-child { margin-bottom: 0; }
    section { margin-top: 2.5rem; }
    h2 { margin: 0 0 1rem; font-size: 1.35rem; }
    .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 19rem), 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; }
    .cards > li { display: grid; }
    .card { display: flex; flex-direction: column; gap: .65rem; padding: 1.35rem; border: 1px solid #bfc6bc; border-top: .3rem solid #52735f; border-radius: .85rem; background: #fffdf8; }
    .card h3 { margin: 0; font-size: 1.25rem; }
    .card p { margin: 0; color: #415149; }
    .editions { display: flex; flex-wrap: wrap; gap: .5rem; margin: auto 0 0; padding: .5rem 0 0; list-style: none; }
    .editions a { display: flex; flex-direction: column; min-width: 7.5rem; padding: .5rem .85rem; border: 2px solid #235940; border-radius: .6rem; color: #17352b; text-decoration: none; }
    .editions a:hover { background: #235940; color: #fffdf6; }
    .editions a:focus-visible { outline: .2rem solid #b96f0c; outline-offset: .15rem; }
    .editions b { font-size: 1.05rem; }
    .editions span { font-size: .85rem; }
  </style>
</head>
<body>
  <main>
    <header>
      <p class="eyebrow">Dashboard</p>
      <h1>Learning Library</h1>
      <p>${subjects.length} subjects in ${editionCount} websites. Choose a subject, then the language you want to read it in.</p>
    </header>
${areas.map(([area, list]) => `
    <section aria-labelledby="area-${esc(area.toLowerCase().replace(/\W+/g, "-"))}">
      <h2 id="area-${esc(area.toLowerCase().replace(/\W+/g, "-"))}">${esc(area)}</h2>
      <ul class="cards" role="list">
        ${list.map(card).join("\n        ")}
      </ul>
    </section>`).join("\n")}
  </main>
</body>
</html>
`);

fs.writeFileSync(path.join(REPO, "README.md"), `# Learning Library

Open [index.html](index.html) in your browser to choose a subject and a language. The dashboard works without a server and is also the GitHub Pages home page. Both files are made by \`node tools\\library.mjs\`.
${areas.map(([area, list]) => `
## ${area}

| Subject | Start learning |
|---|---|
${list.map(s => `| ${s.name} | ${s.editions.map(e => `${e.s.words.name}: [Website](${e.site}) · [Notes](${e.notes})`).join("<br>")} |`).join("\n")}
`).join("")}`);

console.log(`Dashboard: ${subjects.length} subjects, ${editionCount} websites, ${areas.length} areas, in index.html and README.md`);
