// Builds the website of a subject from its Markdown notes.
// Usage: node tools/site.mjs <SubjectFolder> [--language si] [--out <other folder>]
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { LIB, given, lessonParts, loadSubject, mustExist, option, packages, read, stop } from "./lib/setup.mjs";
import { drawing } from "./lib/art.mjs";
import { LANGUAGES, withoutJoiner } from "./lib/words.mjs";

const s = await loadSubject(given[0]), { topics, parts, words: w } = s, { labels } = w, sinhala = s.language === "si";
const lessons = lessonParts(s);
// The same subject in other languages, for the language switch in the top bar.
const others = [];
for (const code of Object.keys(LANGUAGES)) if (code !== s.language && fs.existsSync(path.join(path.dirname(s.notes), LANGUAGES[code].folder, "source", "subject.mjs"))) others.push(await loadSubject(given[0], code));
const { dir: PACKAGES, load } = packages();
const MarkdownIt = await load("markdown-it"), cheerio = await load("cheerio"), Slugger = await load("github-slugger"), hljs = await load("highlight.js");
const md = new MarkdownIt({ html: true, highlight: (code, lang) => hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : "" });

const OUT = option("--out") ?? s.html, ASSETS = path.join(OUT, "assets"), brand = w.brand(s.name), single = parts.length === 1;
const esc = t => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const upper = t => t[0].toUpperCase() + t.slice(1);
const probe = (file, what, extra = []) => String(execFileSync("ffprobe", ["-v", "error", ...extra, "-show_entries", what, "-of", "csv=p=0", file])).trim();
// Windows can lock a picture for a moment, for example while the learner has the page open, so try again before giving up.
const ffmpeg = args => {
  for (let tries = 1; ; tries++) {
    try { return execFileSync("ffmpeg", ["-y", "-v", "error", ...args], { stdio: ["ignore", "pipe", tries < 5 ? "ignore" : "inherit"] }); }
    catch (error) { if (tries === 5) throw error; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 700); }
  }
};
for (const f of ["README.md", "Terminology.md"]) mustExist(path.join(s.notes, f), "The website needs it, as explained in tools/README.md");
if (!topics.length) stop("No topics found. Put files such as 01-name.md in a folder such as \"1. Fundamentals of X\"");

/* files that every page uses */
for (const d of ["fonts", "images", "videos"]) fs.mkdirSync(path.join(ASSETS, d), { recursive: true });
for (const f of ["style.css", "site.js"]) fs.copyFileSync(path.join(LIB, f), path.join(ASSETS, f));
if (sinhala) fs.appendFileSync(path.join(ASSETS, "style.css"), read(path.join(LIB, "sinhala.css")));
const FONTS = path.join(PACKAGES, "@fontsource-variable");
for (const [from, to] of [
  ["archivo/files/archivo-latin-standard-normal.woff2", "archivo.woff2"], ["archivo/LICENSE", "archivo-LICENSE.txt"],
  ["atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2", "atkinson-hyperlegible-next.woff2"],
  ["atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-italic.woff2", "atkinson-hyperlegible-next-italic.woff2"],
  ["atkinson-hyperlegible-next/LICENSE", "atkinson-hyperlegible-next-LICENSE.txt"],
  ...(sinhala ? [
    ["gemunu-libre/files/gemunu-libre-sinhala-wght-normal.woff2", "gemunu-libre.woff2"], ["gemunu-libre/LICENSE", "gemunu-libre-LICENSE.txt"],
    ["noto-sans-sinhala/files/noto-sans-sinhala-sinhala-wght-normal.woff2", "noto-sans-sinhala.woff2"], ["noto-sans-sinhala/LICENSE", "noto-sans-sinhala-LICENSE.txt"]
  ] : [])
]) fs.copyFileSync(path.join(FONTS, from), path.join(ASSETS, "fonts", to));

const size = {};
for (const part of parts) {
  const dir = path.join(s.notes, part, "images");
  for (const f of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    if (f in size) stop(`Two parts have a picture called ${f}. Give one of them another name`);
    fs.copyFileSync(path.join(dir, f), path.join(ASSETS, "images", f));
    size[f] = f.endsWith(".svg") ? null : probe(path.join(dir, f), "stream=width,height", ["-select_streams", "v"]).split(",");
    if (f.endsWith(".gif")) ffmpeg(["-i", path.join(dir, f), "-vf", "reverse", "-frames:v", "1", path.join(ASSETS, "images", f.replace(".gif", "-still.png"))]);
  }
}

/* videos made by tools/videos.mjs */
const words = fs.existsSync(path.join(s.source, "videos.json")) ? JSON.parse(read(path.join(s.source, "videos.json"))) : [];
const videos = topics.flatMap(topic => (topic.videos ?? []).map((v, i) => {
  const text = words.find(w => w.id === v.id), file = path.join(s.html, "assets", "videos", `${v.id}.mp4`), copy = path.join(ASSETS, "videos", `${v.id}.mp4`);
  if (!text) stop(`Topic ${topic.number} uses the video "${v.id}", but videos.json does not have it`);
  if (!fs.existsSync(file)) stop(`The video ${v.id}.mp4 is missing. Run: node tools/videos.mjs ${s.command} ${v.id}`);
  if (path.resolve(file) !== path.resolve(copy)) fs.copyFileSync(file, copy);
  ffmpeg(["-ss", String(v.poster ?? 5), "-i", file, "-frames:v", "1", "-q:v", "3", path.join(ASSETS, "videos", `${v.id}.jpg`)]);
  return { ...v, ...text, topic, anchor: i ? `video-${i + 1}` : "video", seconds: Math.floor(+probe(file, "format=duration")) };
}));
const videoBox = v => `<figure class="video" id="${v.anchor}"><video controls preload="metadata" playsinline poster="assets/videos/${v.id}.jpg" width="1280" height="720" aria-label="${esc(v.title)}"><source src="assets/videos/${v.id}.mp4" type="video/mp4"><a href="assets/videos/${v.id}.mp4">${w.openVideo}</a></video><figcaption><strong>${w.watch}: ${esc(v.title)} (${w.length(v.seconds)})</strong><details><summary>${w.readWords}</summary><p>${esc(v.beats.map(b => b.c).join(" "))}</p></details></figcaption></figure>`;

/* links between Markdown files become links between pages. Other files, such as practice scripts, are not copied: the link leads to the file itself */
function link(href, from = s.notes) {
  if (/^https?:/.test(href) || href[0] === "#") return href;
  const [file, anchor] = decodeURIComponent(href).split("#"), name = path.basename(file);
  if (!name.endsWith(".md")) return path.relative(OUT, path.resolve(from, file)).split(path.sep).map(encodeURIComponent).join("/");
  const page = /^README/i.test(name) ? "index.html" : /^Terminology/i.test(name) ? "terminology.html" : name.replace(/\.md$/, ".html");
  return page + (anchor ? "#" + withoutJoiner(anchor) : "");
}

/* terminology */
const $t = cheerio.load(md.render(read(path.join(s.notes, "Terminology.md")))), letters = [], first = [];
$t("h2").each((_, h) => {
  const name = $t(h).text(), rows = $t(h).nextUntil("h2").filter("table").first().find("tbody tr").toArray().map(r => {
    const cells = $t(r).find("td"), a = cells.eq(2).find("a");
    return { t: cells.eq(0).text(), m: cells.eq(1).text(), h: a.length ? link(a.attr("href")) : "", l: a.text() };
  });
  name.length === 1 ? letters.push([name, rows]) : first.push(...rows);
});
const terms = letters.flatMap(l => l[1]);
fs.writeFileSync(path.join(ASSETS, "glossary.js"), (w.script ? `window.WORDS = ${JSON.stringify(w.script)};\n` : "") + "window.GLOSSARY = " + JSON.stringify(terms, null, 1) + ";\n");

/* page frame */
const curve = s.progress ?? "M0 22H1000V34H0Z";
const switches = current => others.map(o => {
  const target = current === "terminology" ? "terminology.html" : o.topics.find(t => t.number === current?.number)?.page ?? "index.html";
  const href = path.relative(OUT, path.join(o.html, target)).split(path.sep).map(encodeURIComponent).join("/");
  return `<a class="lang" href="${href}" hreflang="${o.language}" title="${esc(w.readIn(o.words.english))}" aria-label="${esc(w.readIn(o.words.english))}"><span lang="${o.language}"><span class="long">${o.words.name}</span><span class="short">${o.words.short}</span></span></a>`;
}).join("");
const page = (title, description, current, body, cls = "") => {
  const steps = topics.filter(t => single || t.part === current?.part);
  return `<!doctype html>
<html lang="${s.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#12372F">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2312372F'/%3E%3Cpath d='M4 25L11 9H21L28 25' fill='none' stroke='%23F5C93B' stroke-width='4' stroke-linejoin='round' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="stylesheet" href="assets/style.css">
</head>
<body${cls ? ` class="${cls}"` : ""} data-ticks="${s.ticks ?? s.id + "-"}">
<a class="skip" href="#main">${w.skip}</a>
<header class="bar"><div class="wrap row">
<a class="brand" href="index.html">${esc(brand)}</a>
${steps.length ? `<nav aria-label="${w.topics}"><ol class="steps">${steps.map(t => `<li><a href="${t.page}" title="${esc(t.title)}" aria-label="${esc(w.topicNumber(t.number, t.title))}"${current === t ? ' aria-current="page"' : ""}>${t.number}</a></li>`).join("")}</ol></nav>` : ""}
${switches(current)}<a class="lookup" href="terminology.html"${current === "terminology" ? ' aria-current="page"' : " data-lookup"}>${current === "terminology" ? w.terminology : w.lookUp}</a>
</div><svg class="curve" viewBox="0 0 1000 34" preserveAspectRatio="none" aria-hidden="true"><path class="trk" d="${curve}"/><path class="run" d="${curve}"/></svg></header>
${body}
<script src="assets/glossary.js"></script>
<script src="assets/site.js"></script>
</body>
</html>
`;
};
const art = t => t.art ? drawing(t.art) : "";

/* topic pages */
let tick = 0;
topics.forEach((topic, n) => {
  const $ = cheerio.load(md.render(topic.text), null, false), slug = new Slugger();
  $("h1,h2,h3").each((_, h) => $(h).attr("id", slug.slug($(h).text())));

  const summary = $("blockquote").first(), nav = summary.next();
  if (!summary.text().trim().startsWith(`${labels.oneLine}:`)) stop(`${topic.file} needs a "> **${labels.oneLine}:** ..." summary under the title`);
  if (!nav.text().includes(labels.terminology)) stop(`${topic.file} needs the line with links (previous topic | ${labels.terminology} | next topic) under the summary`);
  const lede = summary.find("p").html().replace(`<strong>${labels.oneLine}:</strong>`, "").trim();
  nav.remove(); summary.remove(); $("h1").remove(); $("hr").remove();

  $("a").each((_, a) => { const h = link($(a).attr("href"), topic.dir); $(a).attr("href", h); if (/^http/.test(h)) $(a).attr({ target: "_blank", rel: "noopener" }); });
  $("img").each((_, i) => {
    const f = path.basename(decodeURIComponent($(i).attr("src")));
    if (!(f in size)) stop(`${topic.file} shows ${f}, but that picture is not in the images folder`);
    const gif = f.endsWith(".gif"), wh = size[f] ? ` width="${size[f][0]}" height="${size[f][1]}"` : "";
    const img = `<img src="assets/images/${f}" alt="${esc($(i).attr("alt"))}"${wh} loading="lazy"${gif ? ` data-still="assets/images/${f.replace(".gif", "-still.png")}"` : ""}>`;
    $(i).parent().replaceWith(`<figure class="figure">${gif ? img : `<a href="assets/images/${f}" title="${w.openPicture}">${img}</a>`}</figure>`);
  });
  $("table").each((_, t) => { $(t).find("th").attr("scope", "col"); $(t).replaceWith(`<div class="table">${$.html(t)}</div>`); });
  $("blockquote").each((_, b) => { const h = $(b).find("p").html(); $(b).replaceWith(labels.boxes.some(b => h.includes(`<strong>${b}:`)) ? `<aside class="callout"><p>${h}</p></aside>` : `<p class="formula">${h}</p>`); });
  $("p").each((_, p) => { if ($(p).html().startsWith(`<strong>${labels.rule}`)) $(p).replaceWith(`<aside class="callout"><p>${$(p).html()}</p></aside>`); });
  $("pre").each((_, p) => {
    const lines = $(p).text().trim().split("\n").map(l => l.match(/^([^:]+):\s+(.*)$/));
    if ($(p).find("code.language-text").length && lines.every(Boolean)) $(p).replaceWith(`<dl class="report">${lines.map(([, k, v], i) => `<div${!i && /fail/i.test(v) ? ' class="bad"' : ""}><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`);
    else $(p).replaceWith(`<div class="code">${$.html(p)}</div>`);
  });

  const before = tick;
  $("ul").each((_, u) => {
    if (!/^\[ \]/.test($(u).children().first().text())) return;
    $(u).addClass("checks").children().each((_, l) => $(l).html(`<label><input type="checkbox" id="check-${++tick}"><span>${$(l).html().replace(/^\[ \]\s*/, "")}</span></label>`));
  });
  if (tick > before) $(".checks").last().after(`<p><button class="gifbtn" id="clear-checks" type="button" style="margin-left:0" hidden>${w.clearTicks}</button> ${w.ticksSaved}</p>`);

  $("h3").each((_, h) => {
    const body = $(h).nextUntil("h2,h3");
    if (!body.toArray().map(e => $.html(e)).join("").includes(`${labels.lesson}:`)) return;
    const id = $(h).attr("id"), full = $(h).text(), text = full.replace(`${labels.goodExample}: `, ""), year = text.match(/\((\d{4})\)/)?.[1];
    const kind = text !== full || s.doneWell?.test(id) ? "good" : s.caseStudy?.test(id) ? "case" : "";
    let inner = "";
    body.each((_, e) => {
      if (e.name !== "ul") { inner += $.html(e); return; }
      $(e).children().each((_, l) => {
        const label = $(l).text().split(":")[0], look = ["lesson", "source"].find(k => withoutJoiner(labels[k]) === withoutJoiner(label)) ?? "";
        inner += `<p class="fact ${look}">${$(l).html().replace(/^<strong>(.*?):<\/strong>\s*/, (_, a) => `<b>${a}</b> `)}</p>`;
      });
    });
    body.remove();
    $(h).replaceWith(`<section class="incident ${kind}" aria-labelledby="${id}"><div class="when">${year ? `<b>${year}</b>` : ""}<span>${w[kind || "bad"]}</span></div><div class="what"><h3 id="${id}">${esc(upper(text.replace(/\s*\(\d{4}\)/, "")))}</h3>${inner}</div></section>`);
  });

  s.customise?.($, topic);

  for (const v of videos.filter(v => v.topic === topic)) {
    const heading = $(`[id="${withoutJoiner(v.after)}"]`);
    if (!heading.length) stop(`Topic ${topic.number}: the video "${v.id}" should follow the heading "${v.after}", but that heading does not exist`);
    const section = heading.nextUntil("h2,.typehead");
    (section.length ? section.last() : heading).after(videoBox(v));
  }

  const quiz = $(labels.quiz.map(q => `[id="${new Slugger().slug(q)}"]`).join(",")).first();
  if (topic.watch) {
    const more = `<h2 id="watch-more">${w.watchMore}</h2>${topic.watch.map(([id, title, about]) => `<a class="more" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span class="th"><img src="https://i.ytimg.com/vi/${id}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy" onerror="this.remove()"><span class="pl"></span></span><span><b>${esc(title)}</b><span class="m">${esc(about)}</span></span></a>`).join("")}`;
    quiz.length ? quiz.before(more) : $.root().append(more);
  }
  if (quiz.length) {
    const rest = quiz.nextAll().toArray().map(e => $.html(e)).join("");
    quiz.nextAll().remove();
    quiz.replaceWith(`<section class="quiz">${$.html(quiz)}${rest}</section>`);
  }

  const contents = $("h2").toArray().map(h => `<li><a href="#${$(h).attr("id")}">${$(h).html()}</a></li>`).join("");
  const back = n ? `<a href="${topics[n - 1].page}">${w.previous}<b>${esc(topics[n - 1].title)}</b></a>` : `<a href="index.html">${w.backTo}<b>${w.allTopics}</b></a>`;
  const next = topics[n + 1] ? `<a class="nx" href="${topics[n + 1].page}">${w.next}<b>${esc(topics[n + 1].title)}</b></a>` : `<a class="nx" href="index.html">${w.finished}<b>${w.allTopics}</b></a>`;
  fs.writeFileSync(path.join(OUT, topic.page), page(`${topic.number}. ${topic.title} | ${brand}`, cheerio.load(lede).text(), topic, `<div class="hero deep"><div class="wrap"${topic.art ? "" : ' style="grid-template-columns:1fr"'}><div><h1><span class="no">${topic.number}</span> ${esc(topic.title)}</h1><p>${lede}</p></div>${art(topic)}</div></div>
<div class="wrap page"><details class="toc" open><summary>${w.onThisPage}</summary><ol>${contents}</ol></details>
<article id="main">
${$.html()}
<nav class="turn" aria-label="${w.turn}">${back}${next}</nav>
</article></div>`));
});

/* terminology page */
const row = (r, full) => `<div${full ? ` id="term-${new Slugger().slug(r.t)}"` : ""}><dt>${esc(r.t)}</dt><dd>${esc(r.m)}</dd>${full ? `<dd class="go">${r.h ? `<a href="${r.h}">${r.l}</a>` : ""}</dd>` : ""}</div>`;
fs.writeFileSync(path.join(OUT, "terminology.html"), page(`${w.terminology} | ${brand}`, w.termsAbout(s.name), "terminology", `<div class="hero deep"><div class="wrap" style="grid-template-columns:1fr"><div><h1>${w.terminology}</h1><p>${w.termsIntro}</p></div></div></div>
<div class="az"><div class="wrap"><input class="find" id="filter" type="search" placeholder="${w.findWord}" aria-label="${w.findWord}"><nav aria-label="${w.letters}">${letters.map(([l]) => `<a href="#${l.toLowerCase()}">${l}</a>`).join("")}</nav></div></div>
<main class="wrap terms" id="main"><section class="first"${first.length ? "" : ' style="display:none"'}><h2>${w.learnFirst(first.length)}</h2><dl class="g">${first.map(r => row(r)).join("")}</dl></section>
${letters.map(([l, r]) => `<section class="letter" id="${l.toLowerCase()}"><h2>${l}</h2><dl class="g">${r.map(x => row(x, true)).join("\n")}</dl></section>`).join("\n")}
<p class="none" hidden>${w.noWord}</p></main>`));

/* home page, from the tables in README.md */
const $h = cheerio.load(md.render(read(path.join(s.notes, "README.md"))));
const question = {}, incidents = [];
let incidentTitle = "";
$h("table").each((_, t) => {
  const head = $h(t).find("th").map((_, c) => $h(c).text()).get();
  if (head[0] === "#") $h(t).find("tbody tr").each((_, r) => { const c = $h(r).children(); question[+c.eq(0).text()] = c.eq(2).text(); });
  else if (labels.incidents.includes(head[0])) {
    incidentTitle = $h(t).prevAll("h2").first().text().replace(/ by topic$/, "");
    $h(t).find("tbody tr").each((_, r) => { const a = $h(r).find("a"), [, name, year] = a.text().match(/^(.*?)(?:, (\d{4}))?$/); incidents.push({ name, year, href: link(a.attr("href")), lesson: $h(r).children().eq(1).text() }); });
  }
});
topics.forEach(t => { if (!question[t.number]) stop(`README.md has no row for topic ${t.number} in its table (# | Topic | After reading, you can answer)`); });
incidents.sort((a, b) => (a.year ?? 0) - (b.year ?? 0));
const years = incidents.map(i => i.year).filter(Boolean);
const hurry = $h("p").filter((_, p) => $h(p).text().startsWith(labels.hurry)).first().text();

const onMap = topics.filter(t => t.part === 0), wide = 100 / onMap.length, high = i => 64 - (onMap.length > 1 ? i * 50 / (onMap.length - 1) : 0);
const map = s.map ?? { path: onMap.flatMap((_, i) => [[i * wide, high(i)], [(i + 1) * wide, high(i)]]), points: onMap.map((_, i) => [(i + .5) * wide, high(i), "c"]) };
const at = map.path.map(p => p.map(v => +v.toFixed(2)).join(",")).join(" "), narrow = s.map ? "" : ` style="max-width:min(150px,${(wide - 1).toFixed(1)}vw)"`;
const list = group => `<ol class="topics">${group.map(t => `<li><a href="${t.page}"><span class="n">${t.number}</span><h3>${esc(t.title)}</h3><span class="q">${esc(question[t.number])}</span>${t.art ? `<span class="pic">${art(t)}</span>` : ""}</a></li>`).join("")}</ol>`;
const one = videos.length === 1;
const about = [...(s.about ?? []), ...(videos.length ? [w.voice(one)] : []), w.offline(topics.some(t => t.watch))];
fs.writeFileSync(path.join(OUT, "index.html"), page(brand, s.description, single ? undefined : "home", `<div class="deep"><div class="wrap homehead"><h1>${esc(brand)}</h1><p>${esc(s.intro)}</p><div class="cta"><a class="btn" href="${topics[0].page}">${w.start(topics[0].number)}</a><a class="btn alt" href="terminology.html">${w.openTerms}</a></div></div>
<nav class="map" aria-label="${w.map}"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,100 ${at} 100,100"/><polyline points="${at}"/></svg>${onMap.map((t, i) => { const [x, y, side] = map.points[s.map ? t.number - 1 : i] ?? stop(`In subject.mjs, "map" has no point for topic ${t.number}. The first point is for topic 1, the second for topic 2, and so on`); return `<a class="${side}" style="left:${+x.toFixed(2)}%;top:${+y.toFixed(2)}%;--i:${i}" href="${t.page}"><b>${t.number}</b><span${narrow}>${esc(t.short ?? t.title)}</span></a>`; }).join("")}</nav></div>
<main class="wrap" id="main">
${lessons.map(({ number, title, anchor, topics: group }, i) => `<section id="${anchor}"><h2>${single ? w.theTopics(group.length) : esc(w.part(number, title))}</h2>${!i && hurry ? `<p>${esc(hurry)}</p>` : ""}${list(group)}</section>`).join("\n")}
${videos.length ? `<section><h2>${w.videos(one)}</h2><p>${w.videosAbout(one)}</p><div class="reel">${videos.map(v => `<a href="${v.topic.page}#${v.anchor}"><div class="fr"><img src="assets/videos/${v.id}.jpg" alt="" width="1280" height="720" loading="lazy"></div>${esc(v.title)} <span>${w.inTopic(w.length(v.seconds), v.topic.number)}</span></a>`).join("")}</div></section>` : ""}
${incidents.length ? `<section><h2>${esc(years.length > 1 ? w.years(incidentTitle, years[0], years.at(-1)) : incidentTitle)}</h2><ul class="years">${incidents.map(i => `<li${i.year ? "" : ' class="plain"'}>${i.year ? `<time datetime="${i.year}">${i.year}</time>` : ""}<div><a href="${i.href}">${esc(i.name)}</a><span>${esc(i.lesson)}</span></div></li>`).join("")}</ul></section>` : ""}
<section class="about"><h2>${w.about}</h2><ul>${about.map(a => `<li>${esc(a).replace(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')}</li>`).join("")}</ul></section>
</main>`, "home"));

for (const p of parts.keys()) if (topics.filter(t => t.part === p).length > 10) console.log(`Note: "${parts[p]}" has more than 10 topics, so the topic numbers in the top bar will not fit on a phone`);
console.log(`Built ${topics.length + 2} pages, ${terms.length} terms, ${incidents.length} incidents, ${videos.length} videos in ${OUT}`);
