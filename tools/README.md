# Tools for building a subject

These programs turn Markdown notes into diagrams, videos and a website. They are for the agent; the learner never needs to open this folder.

## Commands

Run them from the repo root, in this order. `<SubjectFolder>` is the folder name, such as `SecurityTesting`.

| Command | What it does |
|---|---|
| `node tools\diagrams.mjs <SubjectFolder>` | Draws the diagrams and GIFs from `source\diagrams.py` |
| `node tools\videos.mjs <SubjectFolder> [video-id]` | Makes the narrated videos from `source\videos.json` and `source\scenes.js` |
| `node tools\site.mjs <SubjectFolder>` | Builds the `html` folder from the Markdown notes |
| `node tools\library.mjs` | Makes the dashboard `index.html` and `README.md` in the repo root: one card per subject, one row per numbered part or related standalone course, and language buttons on each row. Run it after every website build, move or rename |
| `node tools\check.mjs <SubjectFolder> [--web]` | Tests links, videos, screen sizes and missing words, then saves screenshots for desktop and phone. Checks that the dashboard links to this part or standalone course under the right subject. A `Note:` is advice, a `FAIL` must be fixed. For a translation, it also lists what the English version has and this one does not. `Check by hand` means that a website blocks programs: open it in a browser, or search for its title. `--web` also tests links to other websites and YouTube |

- Add `--language si` for the Sinhala version of a subject, which is in `NotesAI-Sinhala`. Without it, the tools use the English version in `NotesAI`.
- A link in the notes to a file that is not Markdown, such as `../../practice/first.js`, leads to the file itself on the website too. This does not work for folders and for hidden files such as `.github\...`, which GitHub Pages does not publish. Link to those on github.com.
- `site.mjs` adds a language switch to the top bar when the subject has another language. It links to the same topic, or to the home page when that topic is not translated yet. So after building a new language, build the other languages of that subject again.
- They need Windows, Node, Python, ffmpeg and Microsoft Edge. All of these are on the learner's computer.
- Packages install themselves into `%TEMP%\learning-notes-tools` on first use, so nothing is installed in this repo. The Sinhala voice (about 20 MB) is saved there too. Leave that folder in place: other chats use it too. If a tool says that a package or module is missing, Windows has cleared a part of it; delete the folder and run the command again.
- Screenshots and video scenes are saved in `%TEMP%\learning-notes-tools\screenshots\<SubjectFolder>`, or in `<SubjectFolder>-si` for Sinhala.
- All fixed words on a website, such as "Look up a word", are in `lib\words.mjs`, with one block for each language.
- A message that starts with `STOP:` says exactly what is missing or wrong.
- `--out <folder>` builds somewhere else, which is useful for a trial.
- To test the dashboard generator with a sample second part and standalone course, run `node --test tools\library.test.mjs`.

## Files of a subject

```text
<SubjectFolder>\NotesAI\
  README.md
  Terminology.md
  1. Fundamentals of <Subject>\   01-first-topic.md, 02-..., images\
  source\
    subject.mjs     needed for every command, so write it first
    diagrams.py     only if there are diagrams
    videos.json     only if there are videos: the words
    scenes.js       only if there are videos: the drawings
  html\             made by site.mjs
```

`PerformanceTesting\NotesAI\source` has a complete example of each file. A Sinhala version has the same files in `<SubjectFolder>\NotesAI-Sinhala\`.

## Markdown that the website understands

These are the English labels. The skill `sinhala-tutorials` has the Sinhala ones.

| Write this in the notes | It becomes |
|---|---|
| `# 3. Title` as the first line | Topic number and title. The file name starts with the same number, and numbers continue across parts. A translation keeps the numbers of the English topics |
| `> **In one line:** ...` under the title | The introduction at the top of the page. Required |
| `Previous: [..](..) \| [Terminology](../Terminology.md) \| Next: [..](..)` under that | The website's own navigation. Required, and it must link to Terminology |
| `### Name (2019)` with a list of `**What happened:**`, `**Why:**`, `**Lesson:**`, `**Source:**` | An incident card marked "Went wrong". A card needs the `**Lesson:**` line |
| `### A good example: Name (2019)` with the same kind of list | A green card marked "Done well" |
| `> **Note:** ...` (also Important, Tip, Warning, Rule to remember) | A yellow box |
| Any other `>` line | A dark box for a formula or key rule |
| A `text` code block where every line is `Name: value` | A small report table |
| Any other code block with a language, such as `js` or `bash` | A code box with colours and a Copy button. When the first line is long, the text starts below the button. Use `console` for program output |
| `- [ ] task` | A checklist that remembers ticks |
| `![description](images/name.png)` alone on a line | A picture. A GIF also gets a pause button |
| `## Check yourself` as the last section, with answers in `<details>` | The quiz box |

**README.md** needs a table with the columns `# | Topic | After reading, you can answer`. If the subject has incidents or examples, add a second table under a heading such as "Real incidents by topic", with the columns `Incident | What it teaches` (or `Example | What it teaches`). Write each link text as `Name, year`. An optional line starting with `**Short on time?**` is shown on the home page.

**Terminology.md** has one heading per letter (`## A`), each with a table `Term | Simple meaning | Learn more`. Leave out letters that have no words. An optional table before the letters, under a heading such as "Learn these ten first", is shown at the top.

## subject.mjs

```js
export default ({ line, dashes, dot, block }) => ({
  name: "Security Testing",
  area: "Testing",
  summary: "One short sentence for the subject's card on the dashboard.",
  description: "One sentence for the browser and search engines.",
  intro: "One or two sentences under the title on the home page.",
  about: ["Extra lines for the About section on the home page."],
  topics: {
    1: {
      short: "What is it?",
      art: line("M20 270 C70 270 80 40 130 40 L590 270") + dot(430, 110, 14, 3),
      videos: [{ id: "video-id", after: "id-of-a-heading", poster: 20 }],
      watch: [["YouTube id", "Title", "Channel, 12 minutes. Why it is worth watching."]]
    }
  }
});
```

- `area` is the group on the dashboard, such as Testing or Design. Write it in English and use the same word in every language of the subject. Reuse an area that exists when it fits.
- Optional: `parentSubject: "PerformanceTesting"` makes this website a standalone course under the Performance Testing card. Use the exact folder name of a top-level subject that already has a website, and the same `area` as that subject. Keep `parentSubject` the same in every language of the course. The row links to the course's home page.
- `summary` is written in the language of its own edition. The dashboard card shows the English `summary` when the subject has an English version, and the Sinhala one only when it has no English version. Without it, the card uses `description`.
- `short` is the label on the home page map. Keep it to one to three words.
- A line in `about` can have links, written as `[text](https://...)`.
- `art` is a small drawing that shows the idea of the topic, 600 wide and 300 high. The helpers are explained in `lib\art.mjs`.
- `after` is the heading in lower case with hyphens and without punctuation, such as `the-simple-idea` or `සරල-අදහස`. The video goes at the end of that section. `poster` is the second used for the still picture. `videos.mjs` shows when each scene starts, and the times change a little on every run. After the last run, choose a moment in the middle of a scene with a short caption, because the play button covers the lower left corner on the home page.
- Optional: `doneWell` and `caseStudy` are patterns for heading ids. They change the label of a card to "Done well" or "Case study".
- Optional: `map` and `progress` change the home page line and the progress bar. The first point of `map` is for topic 1, the second for topic 2, and so on. Without them, the topics appear as steps going up.
- Optional: `partTitles: { 1: "...", 2: "..." }` gives the numbered parts other names than their folders. The dashboard uses the English title when that part is available in English and links each language to that part on its website home page. Match parts across languages by keeping their numbers, even when earlier parts are not translated.
- Optional: `customise($, topic)` can change a page after it is built. Use it only when Markdown is not enough.

## Diagrams

`diagrams.py` starts like this. All diagrams share the colours and helpers in `lib\chart_style.py`.

```python
from chart_style import *

part("1. Fundamentals of Security Testing")

fig, ax = plt.subplots(figsize=(10, 4))
box(ax, 0, 0, 2.3, 1.1, BLUE, "Browser")
arrow(ax, (2.4, .5), (3.6, .5))
save(fig, "request-path.png")
```

- For a GIF, add `frame(fig)` to a list for each step, close the figure, and finish with `gif(frames, "name.gif", 120)`. The number is the time per frame in milliseconds.
- Picture names must be different in every part of a subject.
- Screenshots of a program, such as a practice app or a test tool, go straight into the `images` folder of the part. A Sinhala version uses the same screenshots.
- Use calculated or simulated numbers for charts, not guessed shapes.
- `gif` takes its 96 colours from 8 frames spread over the animation. A colour that appears only for a moment can still look wrong, so check the frames in the middle too.
- Look at every picture for overlapping text. For a GIF, also look at its last frame, saved as `html\assets\images\<name>-still.png` after the website is built.

## Videos

A good video is about a minute long and explains one idea in 7 to 10 short scenes. The voice speaks about 130 words per minute, so write 110 to 130 words. For Sinhala, the skill `sinhala-tutorials` has other numbers.

`videos.json` holds the words. `c` is the caption. You cannot hear the voice, so add `s` with the words written as they should be spoken whenever a caption has decimals, symbols, abbreviations or unusual names.

```json
[{ "id": "video-id", "title": "Title on screen", "beats": [
  { "c": "p95 is 8.2 seconds.", "s": "P ninety five is eight point two seconds." }
]}]
```

`scenes.js` draws the pictures on a canvas of 1280 by 720. The title is at the top and the caption bar starts at y = 596, so draw between y = 100 and y = 580.

```js
V["video-id"] = {
  init() { this.count = 0; },
  draw(scene, progress, seconds, time, step, total) {
    R(80, 200, 170, 90, INK, 12);
    T("Browser", 165, 245, { z: 28, w: 700, col: "#fff", a: "center", b: "middle" });
    D(mix(300, 900, ez(progress)), 245, 14, YEL);
  }
};
```

| In `draw` | Meaning |
|---|---|
| `scene` | Number of the current scene, starting at 0 |
| `progress` | From 0 to 1 within the scene. `seconds` is how long the scene lasts |
| `time`, `step`, `total` | Seconds since the start, seconds per frame, and total length |

| Helper | Use |
|---|---|
| `T(text, x, y, {z, w, col, a, b, al})` | Text: size, weight, colour, align, baseline, opacity. Add `f: "Consolas"` for code |
| `H(...)` | The same in the heading font |
| `R(x, y, width, height, colour, radius, opacity)` | Rounded box |
| `L([[x, y], ...], colour, width, dashes)` | Line |
| `D(x, y, radius, colour, opacity)` | Dot |
| `ez(x)`, `mix(from, to, x)`, `cl(x, min, max)` | Smooth movement, a value in between, a limit |
| `rng(seed)` | Random numbers that are the same every time |

Colours: `PAPER`, `INK`, `YEL`, `RED`, `LEAF`, `SKY`, `MUTE`, `LINE`. `g` is the normal canvas drawing context.
