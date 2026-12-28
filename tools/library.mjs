// Builds the library dashboard (index.html) and README.md in the repo root from every subject that has a website.
// One card per subject, with a row for each part or related course and links to its available languages.
// Usage: node tools/library.mjs
import fs from "fs";
import path from "path";
import { REPO, lessonParts, loadSubject, stop } from "./lib/setup.mjs";
import { LANGUAGES } from "./lib/words.mjs";

const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const href = file => path.relative(REPO, file).split(path.sep).map(encodeURIComponent).join("/");
const lang = code => code === "en" ? "" : ` lang="${code}"`;

const courses = new Map();
for (const dir of fs.readdirSync(REPO, { withFileTypes: true })) {
  if (!dir.isDirectory() || dir.name.startsWith(".") || dir.name === "tools") continue;
  const editions = [];
  for (const code of Object.keys(LANGUAGES)) {
    if (!fs.existsSync(path.join(REPO, dir.name, LANGUAGES[code].folder, "source", "subject.mjs"))) continue;
    const s = await loadSubject(dir.name, code), site = path.join(s.html, "index.html");
    if (!fs.existsSync(site)) { console.log(`Note: ${s.command} has no website yet, so it is not on the dashboard. Run: node tools/site.mjs ${s.command}`); continue; }
    editions.push({ s, code, site: href(site) });
  }
  if (!editions.length) continue;
  const areas = [...new Set(editions.map(e => e.s.area))];
  if (areas.includes(undefined)) stop(`${dir.name}: every source/subject.mjs needs area: "...", the group on the dashboard, such as "Testing". Write it in English`);
  if (areas.length > 1) stop(`${dir.name}: the languages have different areas in subject.mjs (${areas.join(", ")}). Use the same English word in all of them`);
  const parents = [...new Set(editions.map(e => e.s.parentSubject))], [parentSubject] = parents;
  if (parents.length > 1) stop(`${dir.name}: use the same parentSubject in subject.mjs for every language`);
  if (parentSubject !== undefined && (typeof parentSubject !== "string" || !parentSubject.trim())) stop(`${dir.name}: parentSubject must be a subject folder name`);
  const main = editions[0];
  courses.set(dir.name, { folder: dir.name, area: areas[0], name: main.s.name, summary: main.s.summary ?? main.s.description, code: main.code, editions, parentSubject, related: [] });
}
if (!courses.size) stop("No subject has a website yet. Build one with: node tools/site.mjs <SubjectFolder>");

for (const course of courses.values()) {
  if (course.parentSubject === undefined) continue;
  const parent = courses.get(course.parentSubject);
  if (!parent || parent.parentSubject !== undefined) stop(`${course.folder}: parentSubject "${course.parentSubject}" must name a top-level subject folder with a built website`);
  if (course.area !== parent.area) stop(`${course.folder}: use area "${parent.area}" to match parentSubject "${course.parentSubject}"`);
  parent.related.push(course);
}

const byName = (a, b) => a.name.localeCompare(b.name);
const editionLink = (e, topics, site, notes) => ({
  code: e.code, language: e.s.words.name, site, notes: href(notes),
  count: e.s.words.count(topics.length, topics.flatMap(t => t.videos ?? []).length)
});
function lessons(s) {
  const parts = new Map();
  for (const e of s.editions) {
    for (const { number, title, anchor, topics } of lessonParts(e.s)) {
      if (!parts.has(number)) parts.set(number, { name: e.s.words.part(number, title), code: e.code, links: [] });
      parts.get(number).links.push(editionLink(e, topics, `${e.site}#${anchor}`, path.join(topics[0].dir, topics[0].file)));
    }
  }
  return [
    ...[...parts.keys()].sort((a, b) => a - b).map(number => parts.get(number)),
    ...s.related.sort(byName).map(course => ({
      name: course.name, code: course.code,
      links: course.editions.map(e => editionLink(e, e.s.topics, e.site, path.join(e.s.notes, "README.md")))
    }))
  ];
}

const subjects = [...courses.values()].filter(s => s.parentSubject === undefined).map(s => ({ ...s, lessons: lessons(s) }));
const areas = [...new Set(subjects.map(s => s.area))].sort().map(area => [area, subjects.filter(s => s.area === area).sort(byName)]);
const editionCount = [...courses.values()].reduce((n, s) => n + s.editions.length, 0);
const lessonCount = subjects.reduce((n, s) => n + s.lessons.length, 0);

const lesson = (row, id) => `              <li>
                <h4 id="${id}"${lang(row.code)}>${esc(row.name)}</h4>
                <ul class="editions" aria-labelledby="${id}">
${row.links.map(e => `                  <li><a href="${e.site}" hreflang="${e.code}" aria-labelledby="${id} ${id}-${e.code}"><b id="${id}-${e.code}"${lang(e.code)}>${e.language}</b><span${lang(e.code)}>${esc(e.count)}</span></a></li>`).join("\n")}
                </ul>
              </li>`;
const card = s => {
  const id = encodeURIComponent(s.folder);
  return `<li><article class="card" data-subject="${esc(s.folder)}" aria-labelledby="${id}">
            <h3 id="${id}"${lang(s.code)}>${esc(s.name)}</h3>
            <p${lang(s.code)}>${esc(s.summary)}</p>
            <ul class="lessons" role="list">
${s.lessons.map((row, i) => lesson(row, `${id}-lesson-${i + 1}`)).join("\n")}
            </ul>
          </article></li>`;
};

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
    .lessons, .editions { margin: 0; padding: 0; list-style: none; }
    .lessons > li { margin-top: .6rem; padding-top: .85rem; border-top: 1px solid #d9d9cc; }
    .lessons h4 { margin: 0 0 .55rem; font: 700 1.05rem/1.4 Georgia, "Nirmala UI", serif; overflow-wrap: anywhere; }
    .editions { display: flex; flex-wrap: wrap; gap: .5rem; }
    .editions a { display: flex; flex-direction: column; padding: .4rem .65rem; border: 2px solid #235940; border-radius: .45rem; color: #17352b; text-decoration: none; }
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
      <p>${subjects.length} subjects &middot; ${lessonCount} lessons &middot; ${editionCount} websites. Choose a subject, then a lesson and language.</p>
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

Open [index.html](index.html) in your browser to choose a subject, lesson and language. The dashboard works without a server and is also the GitHub Pages home page. Both files are made by \`node tools\\library.mjs\`.
${areas.map(([area, list]) => `
## ${area}

| Subject | Lesson | Start learning |
|---|---|---|
${list.flatMap(s => s.lessons.map(row => `| ${s.name} | ${row.name} | ${row.links.map(e => `${e.language}: [Website](${e.site}) · [Notes](${e.notes})`).join("<br>")} |`)).join("\n")}
`).join("")}`);

console.log(`Dashboard: ${subjects.length} subjects, ${lessonCount} lessons, ${editionCount} websites, ${areas.length} areas, in index.html and README.md`);
