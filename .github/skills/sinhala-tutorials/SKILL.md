---
name: sinhala-tutorials
description: Translate the lessons of this learning library from English to Sinhala (සිංහල), or create and change lessons in Sinhala, including the notes, word list, diagrams, GIFs, narrated videos and website. Use when the learner asks for Sinhala in any form, such as "translate to Sinhala", "in Sinhala", "sinhalen", "Sinhala walin" or "සිංහලෙන්", and for every change in a NotesAI-Sinhala folder. Do not use for English tutorials, which are the default.
---

# Sinhala tutorials

`AGENTS.md` decides the steps, the content and the facts, also in Sinhala. This skill covers only what is different.

## Before writing

1. Read [references/examples.md](references/examples.md). It has short examples of a topic, `README.md`, `Terminology.md` and `videos.json`. Copy their tone, labels and order.
2. Read [references/word-list.md](references/word-list.md). It lists the words to use, and how to spell English words for the voice.
3. Write in `<Subject>\NotesAI-Sinhala\`, which has the same files as `NotesAI`. File and folder names stay in English. Everything the learner reads is in Sinhala, with technical terms in English letters.
4. If the lessons already exist in English, follow the next section.

## Translate lessons that exist in English

The Sinhala version has the same content as the English version.

1. Keep the same file names, topic numbers, order, facts, numbers, sources and YouTube links. Do not research the subject again. You may add one good Sinhala YouTube video. If you find a mistake in the English notes, tell the learner.
2. Explain each idea again in Sinhala. Do not translate sentence by sentence.
3. Copy the files of `NotesAI\source` to `NotesAI-Sinhala\source` and change only the words in them: the labels in `diagrams.py` and `scenes.js`, and the texts in `subject.mjs` and `videos.json`. In `subject.mjs`, also change everything that looks for a heading (`after`, `doneWell`, `caseStudy` and `customise`), and choose each `poster` again, because the voice needs more or less time. Copy `area` and, for a standalone course, `parentSubject` without translating them. Write `summary` in Sinhala. The dashboard card uses it only if the subject has no English version.
4. Make all diagrams, GIFs and videos again, because they have words in them. Do not copy the English pictures. Only screenshots of a program stay the same.
5. Keep code boxes and program output exactly as they are, also the English comments, so that they match the files in the `practice` folder. Explain them in Sinhala below the box.
6. Run `check.mjs`. It lists what the English version has and the Sinhala version does not.
7. Leave everything in `NotesAI` as it is.

If the learner names only some lessons, translate those and keep their numbers. In `diagrams.py`, `videos.json`, `scenes.js` and `subject.mjs`, and also in `README.md` and `Terminology.md`, keep only the parts for these lessons. Leave out links to lessons that are not in Sinhala yet. When such a lesson explains a term that you need, explain the term briefly yourself.

## How to write

Write the way a good teacher talks to a student: spoken grammar with correct spelling. Keep this style everywhere, also in headings, captions, diagrams and answers.

| Write | Do not write |
|---|---|
| වෙනවා, කරනවා, තියෙනවා, පුළුවන් | වේ, කරයි, ඇත, හැකිය |
| Server එක request එකට උත්තර දෙනවා. | සේවාදායකය විසින් ඉල්ලීමට ප්‍රතිචාර දක්වනු ලැබේ. |
| මුලින්ම බලමු මේක වැඩ කරන්නේ කොහොමද කියලා. | පළමුව මෙහි ක්‍රියාකාරීත්වය විමසා බලමු. |

- Call the reader ඔබ, not ඔයා. Be friendly, but do not use slang.
- Use short sentences with one idea each.
- Keep technical terms in English letters, because the learner meets them in tools, documents and interviews. Explain a term in Sinhala the first time: "**Response time** (ප්‍රතිචාර කාලය) කියන්නේ ...". Do not invent Sinhala names for terms.
- Put එක after an English noun: server එක, server එකට, request එකක්, browser එකෙන්. For more than one: servers, servers වලට, requests තුනක්. For people: users ලාට, engineers ලා.
- Write measured values and large numbers in digits: තත්පර 2ක්, 20%ක්, 5,000 දෙනෙක්. Small numbers in a story can be words: හත් දෙනෙක්, requests තුනක්.
- Keep names of companies and foreign people in English letters. Write Sri Lankan names in Sinhala letters, such as නිමල්.
- Give the meaning of a quote in Sinhala, without quotation marks.
- Put (ඉංග්‍රීසි) after a link to an English page. For new lessons, look for good Sinhala YouTube videos first. If there are none, use English ones and say that they are in English.
- In `subject.mjs`, `name` is the English name when it is a technical term, such as DNS. Otherwise it is Sinhala, such as මුරපද ආරක්ෂාව.

## Labels

The website looks for many of these labels, so copy them exactly.

| English | Sinhala |
|---|---|
| In one line | එක පේළියකින් |
| Home, Previous, Next, Terminology | මුල් පිටුව, පෙර, ඊළඟ, වචන මාලාව |
| What happened, Why, Lesson, Source | මොකද වුණේ, හේතුව, ඉගෙන ගන්න දේ, මූලාශ්‍රය |
| A good example: Name (2019) | හොඳ උදාහරණයක්: Name (2019) |
| Note, Important, Tip, Warning | සටහන, වැදගත්, උපදෙස, අවවාදය |
| Rule to remember | මතක තියාගන්න |
| Check yourself, Show answers | ඔබම පරීක්ෂා කරලා බලන්න, උත්තර බලන්න |
| README.md: Part 1: Fundamentals | 1 වෙනි කොටස: මූලික කරුණු |
| README.md: Topic, After reading, you can answer | පාඩම, කියවපුවාම උත්තර දෙන්න පුළුවන් ප්‍රශ්නය |
| README.md: Real incidents by topic, About these notes | ඇත්තටම වුණු සිද්ධි, මේ පාඩම් ගැන |
| README.md: Incident or Example, What it teaches | සිද්ධිය or උදාහරණය, ඉගෙන ගන්න දේ |
| README.md: Short on time? | වෙලාව මදිද? |
| Terminology.md: Learn these ten first | මුලින්ම මේ වචන ඉගෙන ගන්න |
| Terminology.md: Term, Simple meaning, Learn more, Topic 1 | වචනය, සරල තේරුම, තව කියවන්න, 1 වෙනි පාඩම |

- `Terminology.md` stays in A to Z order of the English terms. Put the Sinhala name in brackets: `**Password (මුරපදය)**`.
- Add Sinhala part names in `subject.mjs`, with the same numbers as in English: `partTitles: { 1: "මූලික කරුණු", 2: "පුහුණුව" }`. Do not renumber part 2 as part 1 if part 1 is not translated yet.

## Diagrams and videos

- `diagrams.py` and `scenes.js` can draw Sinhala without extra settings. The letters are taller and the words longer than in English, so leave more room.
- The voice reads only Sinhala letters. When a caption has English words, digits or symbols, add `s` to that scene with everything spelled in Sinhala letters. `videos.mjs` stops and lists the scenes that need it.
- The voice speaks about 95 Sinhala words per minute, so write 85 to 100 words for a video.
- The voice is a computer copy of a real person's voice, and its makers say that voice rights may add terms to its licence (GPL-3.0). The repo is public. The learner was told this and chose to publish the Sinhala videos with a credit. The website adds the credit by itself, from `voice` in `tools\lib\words.mjs`. Keep it, and put the same line in the `README.md` of a subject with Sinhala videos.

## Protect the letters

- Write Sinhala only with file tools (create and edit). Text that goes through PowerShell, such as a here-string or a pipe, turns into `????`.
- Words such as ප්‍රශ්නය and විද්‍යාව have an invisible joiner (U+200D) after the ්. Without it the letters fall apart. `check.mjs` finds the words where it is missing.

## Build and check

```powershell
node tools\diagrams.mjs SecurityTesting --language si
node tools\videos.mjs SecurityTesting --language si
node tools\site.mjs SecurityTesting --language si
```

If the course also has English lessons, build its English website again with `node tools\site.mjs SecurityTesting`, so that its language switch links to the Sinhala pages. Then run `node tools\library.mjs`, which puts a සිංහල button on each translated part's row, or on the standalone course's row. Run `node tools\check.mjs SecurityTesting --language si --web` after rebuilding the dashboard.

Then read every page once more, only for the language. Rewrite each sentence that sounds translated from English. In the reply, say that you cannot hear the voice, and ask the learner to tell you which words sound wrong or unnatural.

## Keep the word list growing

- When a technical word is missing from the list, choose one, and add it with its spelling for the voice. Then the next subject uses the same word.
- When the learner corrects a word, change it everywhere in the Sinhala subject they mean, or in all of them if they name none. Build those websites again, and also the videos that say the word. Add it to "Corrections from the learner" in the same turn.
