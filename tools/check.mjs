// Checks a subject's notes and website, and saves screenshots to look at.
// Usage: node tools/check.mjs <SubjectFolder> [--language si] [--web] [--out <other folder>]     (--web also tests links to other websites)
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { CACHE, REPO, given, lessonParts, loadSubject, mustExist, option, packages, read } from "./lib/setup.mjs";
import { LANGUAGES, withoutJoiner } from "./lib/words.mjs";

const s = await loadSubject(given[0]), SITE = option("--out") ?? s.html, SHOTS = path.join(CACHE, "screenshots", s.id);
mustExist(path.join(SITE, "index.html"), `Build the website first: node tools/site.mjs ${s.command}`);
const { load } = packages(), MarkdownIt = await load("markdown-it"), cheerio = await load("cheerio"), Slugger = await load("github-slugger"), { chromium } = await load("playwright-core");
const md = new MarkdownIt({ html: true }), pages = fs.readdirSync(SITE).filter(f => f.endsWith(".html"));
let failures = 0;
const fail = (...what) => { failures++; console.log("FAIL", ...what); };

/* links inside the Markdown notes */
const notes = ["README.md", "Terminology.md"].map(f => path.join(s.notes, f)).concat(s.topics.map(t => path.join(t.dir, t.file))), web = new Set();
const parsed = new Map(notes.map(f => [f, cheerio.load(md.render(read(f)))]));
const anchors = new Map([...parsed].map(([f, $]) => { const slug = new Slugger(); return [f, new Set($("h1,h2,h3,h4").toArray().map(h => slug.slug($(h).text())))]; }));
for (const [file, $] of parsed) $("a[href],img[src]").each((_, e) => {
  const href = $(e).attr("href") ?? $(e).attr("src");
  if (/^https?:/.test(href)) { web.add(href); return; }
  const [to, anchor] = decodeURIComponent(href).split("#"), target = to ? path.resolve(path.dirname(file), to) : file;
  if (!fs.existsSync(target)) fail(path.basename(file), "links to a missing file:", href);
  else if (anchor && anchors.has(target) && !anchors.get(target).has(withoutJoiner(anchor))) fail(path.basename(file), "links to a missing heading:", href);
});

/* links, ids and picture descriptions on the website */
const dom = Object.fromEntries(pages.map(f => [f, cheerio.load(read(path.join(SITE, f)))])), ids = Object.fromEntries(pages.map(f => [f, dom[f]("[id]").toArray().map(e => dom[f](e).attr("id"))]));
for (const f of pages) {
  const $ = dom[f], twice = ids[f].filter((id, i) => ids[f].indexOf(id) !== i);
  if (twice.length) fail(f, "uses the same id twice:", twice.join(", "));
  $("img:not([alt])").each((_, e) => fail(f, "picture without a description:", $(e).attr("src")));
  $("[href],[src],[poster],[data-still]").each((_, e) => {
    for (const name of ["href", "src", "poster", "data-still"]) {
      const value = $(e).attr(name);
      if (!value || /^data:/.test(value)) continue;
      if (/^https?:/.test(value)) { web.add(value); continue; }
      const [to, anchor] = decodeURIComponent(value).split("#"), target = to || f;
      if (/(^|\/)\.\w/.test(to)) fail(f, "links to a hidden file or folder, which GitHub Pages does not publish. Link to it on github.com:", value);
      else if (!fs.existsSync(path.join(SITE, target))) fail(f, "links to a missing file:", value);
      else if (anchor && !ids[target].includes(anchor)) fail(f, "links to a missing heading:", value);
    }
  });
}

/* lesson part anchors and their placement on the dashboard */
const parts = lessonParts(s);
for (const { anchor } of parts) if (!ids["index.html"].includes(anchor)) fail("index.html has no link target for", anchor, `Run: node tools/site.mjs ${s.command}`);
if (!option("--out")) {
  const home = path.join(REPO, "index.html"), site = path.relative(REPO, path.join(s.html, "index.html")).split(path.sep).map(encodeURIComponent).join("/");
  const subject = s.parentSubject ?? path.basename(path.dirname(s.notes));
  if (!fs.existsSync(home)) fail("the library dashboard is missing. Run: node tools/library.mjs");
  else {
    const $ = cheerio.load(read(home));
    const links = $("article[data-subject]").filter((_, el) => $(el).attr("data-subject") === subject).find("a[href]").map((_, el) => $(el).attr("href")).get();
    for (const target of s.parentSubject === undefined ? parts.map(({ anchor }) => `${site}#${anchor}`) : [site]) {
      if (!links.includes(target)) fail(`the library dashboard has no link to ${target} under ${subject}. Run: node tools/library.mjs`);
    }
  }
}

/* every word in the notes must also be on the website */
const text = part => part.find("*").addBack().contents().toArray().filter(n => n.type === "text").map(n => n.data).join(" ");
const count = words => words.toLowerCase().replace(/[^\p{L}\p{M}\p{N}%\u200d]+/gu, " ").trim().split(" ").reduce((all, w) => all.set(w, (all.get(w) ?? 0) + 1), new Map());
for (const t of s.topics) {
  const $ = parsed.get(path.join(t.dir, t.file)), page = dom[t.page];
  if (!page) { fail(t.page, "does not exist. Build the website first"); continue; }
  for (const q of [$, page]) q("pre").each((_, e) => { q(e).text(q(e).text()); }); // code colours cut words such as 10s in two
  $("blockquote").first().next().remove();
  $("blockquote strong").first().remove();
  $("h3").each((_, h) => { $(h).text($(h).text().replace(`${s.words.labels.goodExample}: `, "")); });
  const have = count(text(page(".hero")) + " " + text(page("article"))), lost = [...count(text($("body")))].filter(([w, n]) => (have.get(w) ?? 0) < n).map(([w]) => w);
  if (lost.length) fail(t.page, "is missing words from the notes:", lost.join(" "));
}

/* a translation should have everything that the English version has */
if (s.language !== "en" && fs.existsSync(path.join(path.dirname(s.notes), LANGUAGES.en.folder, "source", "subject.mjs"))) {
  const english = await loadSubject(given[0], "en");
  const contents = (t, labels) => {
    const $ = cheerio.load(md.render(t.text)), questions = $("h2").filter((_, h) => labels.quiz.includes($(h).text())).nextAll("ol").first().children().length;
    return { sections: $("h2").length, tables: $("table").length, pictures: $("img").length, videos: t.videos?.length ?? 0, "incidents or examples": $("strong").filter((_, e) => $(e).text() === `${labels.lesson}:`).length, "links to other websites": $('a[href^="http"]').length, "code boxes": $("pre").length, questions };
  };
  for (const e of english.topics) {
    const t = s.topics.find(t => t.number === e.number);
    if (!t) { console.log(`Note: topic ${e.number}, ${e.title}, is not translated yet`); continue; }
    const wanted = contents(e, english.words.labels), have = contents(t, s.words.labels), less = Object.keys(wanted).filter(k => have[k] < wanted[k]);
    if (less.length) console.log(`Note: ${t.file} has less than the English topic: ${less.map(k => `${have[k]} ${k} instead of ${wanted[k]}`).join(", ")}`);
  }
}

/* Sinhala only: broken letters, formal endings and paragraphs that are still in English */
if (s.language === "si") {
  for (const f of [...notes, ...["subject.mjs", "videos.json", "scenes.js", "diagrams.py"].map(f => path.join(s.source, f)).filter(f => fs.existsSync(f))]) {
    const content = read(f), name = path.basename(f), found = pattern => [...new Set(content.match(pattern))].slice(0, 10).join(", ");
    const joiner = found(/[\u0D80-\u0DFF\u200d]*(?:[\u0D9A-\u0DBA\u0DBD-\u0DC6]\u0DCA\u0DBA|[\u0D9A-\u0DB0\u0DB3-\u0DBA\u0DBD-\u0DC6]\u0DCA\u0DBB)[\u0D80-\u0DFF\u200d]*/g);
    if (joiner) fail(name, "has words without the joiner U+200D between \u0DCA and the next letter:", joiner);
    if (/\?{3,}/.test(content)) fail(name, "contains ???, which is Sinhala text that went through PowerShell. Write it again with a file tool");
    const formal = found(/(?<![\u0D80-\u0DFF\u200d])(?:වේ|වෙයි|විය|ලැබේ|ලබයි|ලදී|කරයි|කෙරේ|කළේය|හැක|හැකිය|නොහැක|නොහැකිය|යුතුය|ඇත|නැත|පවතී|සිටී|දක්වයි|සපයයි)(?=[.,!?:;"<|]|\s*$)/gm);
    if (formal) console.log(`Note: ${name} has formal endings. Write as people speak: ${formal}`);
  }
  for (const t of s.topics) dom[t.page]?.("article p,article li,article td,.hero p").each((_, e) => {
    const part = dom[t.page](e).clone();
    part.find("code,a").remove();
    if (part.text().replace(/[^A-Za-z]/g, "").length > 40 && !/[\u0D80-\u0DFF]/.test(part.text())) console.log(`Note: ${t.page} still has English text: "${part.text().trim().slice(0, 60)}..."`);
  });
}

/* behaviour in a real browser */
const url = f => pathToFileURL(path.join(SITE, f)).href, browser = await chromium.launch({ channel: "msedge", args: ["--autoplay-policy=no-user-gesture-required"] });
for (const width of [360, 768, 1024, 1360]) for (const f of pages) {
  const p = await browser.newPage({ viewport: { width, height: 800 } });
  p.on("pageerror", e => fail(f, "script error:", e.message));
  await p.goto(url(f));
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (wide > 0) fail(f, `is ${wide}px too wide on a ${width}px screen. Look at:`, await p.evaluate(() => {
    const e = [...document.body.querySelectorAll("*")].filter(e => e.getBoundingClientRect().right > innerWidth + .5 && !e.closest(".table,.code,svg")).at(-1);
    return e ? `<${e.tagName.toLowerCase()}> "${e.textContent.trim().slice(0, 60)}"` : "a hidden part";
  }));
  for (const line of await p.evaluate(async () => {
    await document.fonts.ready; await new Promise(r => requestAnimationFrame(() => setTimeout(r))); // the page makes room for the buttons when it is drawn for the first time
    return [...document.querySelectorAll(".code")].filter(box => {
      const text = document.createRange(), at = box.querySelector("button").getBoundingClientRect();
      text.selectNodeContents(box.querySelector("code"));
      return [...text.getClientRects()].some(r => r.right > at.left && r.top < at.bottom);
    }).map(box => box.textContent.split("\n")[0]);
  })) fail(f, `has a Copy button on top of the text on a ${width}px screen:`, line);
  if (width === 360) for (const [head, extra] of await p.evaluate(() => [...document.querySelectorAll(".table")].map(t => [t.querySelector("th")?.textContent, t.scrollWidth - t.clientWidth]).filter(t => t[1] > 2))) console.log(`Note: in ${f}, the table that starts with "${head}" is ${extra}px too wide for a small phone, so it scrolls sideways. Fewer or shorter columns would fit better`);
  await p.close();
}
const p = await browser.newPage({ viewport: { width: 1360, height: 900 } });
let played = 0;
for (const f of pages) {
  await p.goto(url(f));
  for (const v of await p.locator("video").all()) {
    const r = await v.evaluate(async v => { await v.play(); await new Promise(r => setTimeout(r, 1500)); v.pause(); return { time: v.currentTime, width: v.videoWidth, sound: v.webkitAudioDecodedByteCount }; });
    r.time > .5 && r.width && r.sound ? played++ : fail(f, "video does not play:", JSON.stringify(r));
  }
}
await p.goto(url(s.topics[0].page));
await p.click("[data-lookup]");
if (!await p.locator(".dlist dt").count()) fail("the word look-up is empty");
await p.keyboard.press("Escape");
if (await p.locator("dialog").isVisible()) fail("the word look-up does not close with Esc");

/* screenshots, without animations, so that everything is visible and GIFs show their last frame */
fs.mkdirSync(SHOTS, { recursive: true });
for (const f of fs.readdirSync(SHOTS)) if (/^(desktop|phone)-/.test(f)) fs.rmSync(path.join(SHOTS, f));
let shots = 0;
for (const [name, width, tall, which] of [["desktop", 1360, 1900, pages], ["phone", 390, 2400, pages]]) for (const f of which) {
  const q = await browser.newPage({ viewport: { width, height: tall }, reducedMotion: "reduce" });
  await q.goto(url(f));
  await q.addStyleTag({ content: ".bar,.toc,.az{position:static!important}html{scroll-behavior:auto!important}" });
  await q.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } scrollTo(0, 0); });
  await q.waitForTimeout(400);
  const full = await q.evaluate(() => document.documentElement.scrollHeight);
  const pictures = Math.max(1, Math.round(full / tall));
  for (let i = 0; i < pictures; i++) {
    await q.screenshot({ path: path.join(SHOTS, `${name}-${f.replace(".html", "")}-${i + 1}.png`), fullPage: true, clip: { x: 0, y: i * tall, width, height: i === pictures - 1 ? full - i * tall : tall } });
    shots++;
  }
  await q.close();
}
await browser.close();

if (process.argv.includes("--web")) for (const address of web) {
  const id = address.match(/youtube\.com\/watch\?v=([\w-]+)/)?.[1];
  try {
    const r = await fetch(id ? `https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=${id}` : address, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(30000) });
    if (id && r.ok) console.log("YouTube", id, "is:", (await r.json()).title);
    else if (r.status === 404 || r.status === 410 || (id && !r.ok)) fail("dead link:", address);
    else if (!r.ok) console.log(`Check by hand (the site answered ${r.status}, often because it blocks scripts):`, address);
  } catch (e) { console.log(`Check by hand (${e.name}):`, address); }
}

console.log(`${pages.length} pages, ${played} videos played, ${shots} screenshots in ${SHOTS}`);
console.log(failures ? `${failures} problem(s) to fix` : "All checks passed. Now look at the screenshots.");
process.exitCode = failures ? 1 : 0;
