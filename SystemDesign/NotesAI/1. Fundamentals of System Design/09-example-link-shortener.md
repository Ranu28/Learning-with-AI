# 9. Example: design a link shortener

> **In one line:** We use everything from topics 1 to 8 to design a small, useful service, step by step, and then we run it.

Previous: [Queues and planning for failure](08-queues-and-failure.md) | [Terminology](../Terminology.md) | [Home](../README.md)

## The simple idea

A link shortener turns a long web address into a short one:

```text
Long address: https://shop.example/summer/shoes?size=42&color=blue
Short link: https://sho.rt/4c92
```

When somebody opens the short link, the service sends them to the long address. It is like a cloakroom: you hand in your coat, get a small ticket, and later the ticket brings back your coat.

It is a favourite first exercise because it is small, but it raises almost every question from these notes.

## Step 1: Ask what it must do

**Functional**

- Give a long address, get a short link.
- Open the short link, arrive at the long address.

**Non-functional**

- Opening a link feels instant.
- Links keep working for years.
- It is always available. A dead service breaks links in messages, posters and books.

**Not in this version:** user accounts, statistics and links with a chosen name. Saying what you leave out is part of the design.

## Step 2: Estimate the size

We assume 100 million new links per month, and that each link is opened 100 times.

| Question | Sum | Result |
|---|---|---|
| New links per second | 100 million ÷ 30 days ÷ 86,400 | About **40** |
| Opened links per second | 40 × 100 | About **4,000** |
| Links after 5 years | 100 million × 60 months | **6 billion** |
| Storage after 5 years | 6 billion × 500 bytes | **3 TB** |

What this tells us: there are 100 times more reads than writes, and the data is not very large. So the hard part is **fast reading**.

## Step 3: How short can the code be?

We use the letters a to z, A to Z and the digits 0 to 9. That is 26 + 26 + 10 = **62** characters.

| Length | Possible codes |
|---|---|
| 5 | 62 × 62 × 62 × 62 × 62 = about 916 million |
| 6 | About 57 billion |
| 7 | About 3.5 trillion |

We need 6 billion, so **6 characters** are enough.

## Step 4: How do we make a code?

| Method | Good | Bad |
|---|---|---|
| **Count up** and write the number with 62 characters | Never makes the same code twice | People can guess the next link |
| **Random** code | Hard to guess | You must check whether it already exists |

We choose counting, because it is simple. Link number 1,000,000 becomes `4c92`. The price is that anyone can try `4c93` and see somebody else's link. So this version is only for links that are not secret. If they must be hard to guess, choose random codes with 7 or more characters.

## Step 5: Draw it

![A reader goes through the load balancer to an app server, then the cache, then a database copy. New links go to the primary database](images/link-shortener-design.png)

**Opening a link** (4,000 per second)

1. The load balancer picks an app server.
2. The app server looks for `4c92` in the cache.
3. If it is not there, it asks a database replica and saves the answer in the cache.
4. It answers "302, go to this address".

**Making a link** (40 per second)

1. The app server saves the long address in the primary database and gets a number.
2. It turns the number into a code and returns the short link.

## Step 6: Explain the choices

| Choice | Reason | Price |
|---|---|---|
| SQL database | 3 TB and 40 writes per second are fine for it, and it counts for us | We must watch its size |
| Cache | A few links get most of the visits, and a link never changes | More parts to look after |
| Replicas | They answer reads and can take over | A new link may be missing there for a moment |
| Status 302, not 301 | With 301, a browser may remember the answer and never ask us again | A little more traffic for us |

The replica problem has a simple solution here: if the replica does not know a code, ask the primary before you answer "404".

## Step 7: What could go wrong?

| Problem | Plan |
|---|---|
| An app server fails | The load balancer uses the others |
| The cache fails | The database gets all 4,000 reads. Test that it can handle them |
| The primary fails | A replica takes over. For a moment, nobody can make new links, but old links work |
| Criminals hide bad websites behind short links | Check addresses against a list of bad sites, and make it easy to report a link |
| Somebody creates millions of links | Allow only a fixed number per person per minute. This is called **rate limiting** |

## Run it yourself

This is a small working version with one server, one database and one cache. You need [Node.js](https://nodejs.org). We used version 24. Save this as `shortener.cjs`.

```js
const http = require("http");
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("links.db");
db.exec("CREATE TABLE IF NOT EXISTS links (id INTEGER PRIMARY KEY, url TEXT NOT NULL)");

const LETTERS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
function toCode(id) {
  let code = "";
  do { code = LETTERS[id % 62] + code; id = Math.floor(id / 62); } while (id > 0);
  return code;
}
const toId = code => [...code].reduce((id, letter) => id * 62 + LETTERS.indexOf(letter), 0);

const cache = new Map();
function findUrl(code) {
  if (cache.has(code)) return cache.get(code);
  const row = db.prepare("SELECT url FROM links WHERE id = ?").get(toId(code));
  if (row) cache.set(code, row.url);
  return row?.url;
}

http.createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, "http://localhost");
  if (req.method === "POST" && pathname === "/links") {
    const url = searchParams.get("url") ?? "";
    if (!/^https?:\/\//.test(url)) { res.statusCode = 400; return res.end("Give a full web address\n"); }
    const { lastInsertRowid } = db.prepare("INSERT INTO links (url) VALUES (?)").run(url);
    res.statusCode = 201;
    return res.end(`http://localhost:3000/${toCode(Number(lastInsertRowid))}\n`);
  }
  const url = /^\/[0-9a-zA-Z]{1,8}$/.test(pathname) && findUrl(pathname.slice(1));
  if (!url) { res.statusCode = 404; return res.end("No such link\n"); }
  res.writeHead(302, { Location: url }).end();
}).listen(3000, "127.0.0.1", () => console.log("Ready on http://localhost:3000"));
```

Start it with `node shortener.cjs`. Node may show a warning that SQLite is experimental. That is fine for this exercise. Then open a second PowerShell window:

```powershell
# Make two short links, then try one that does not exist
curl.exe -X POST "http://localhost:3000/links?url=https://example.com/a/very/long/address"
curl.exe -X POST "http://localhost:3000/links?url=https://nodejs.org"
curl.exe -i http://localhost:3000/zzz
```

We got these answers:

```console
http://localhost:3000/1
http://localhost:3000/2
HTTP/1.1 404 Not Found
No such link
```

*(We left out a few technical lines of the last answer.)*

Now open `http://localhost:3000/2` in your browser. You arrive at nodejs.org. Stop the server with `Ctrl+C`, start it again, and the link still works, because it is in the database and not only in memory.

This version is for learning on your own computer. It has no limits, no protection against bad links and only one server. Which of the problems in step 7 does it have?

## Real-world example

### Google's short links (2025)

- **What happened:** Google ran a link shortener with addresses that start with `goo.gl`. In 2018 it announced that it would stop accepting new links. Later it announced that all old links would stop working on 25 August 2025.
- **Why:** Few people still used them. Google said that more than 99% of the links had no activity in the last month.
- **What changed:** After feedback from users, Google said on 1 August 2025 that it would keep the links that were still used. It noted that they are in "countless documents, videos, posts and more". Only links with no activity in late 2024 were planned to stop.
- **Lesson:** "Links keep working for years" is a real requirement, and the hardest one here. When other people build on your service, switching it off is also a design decision.
- **Source:** [Google for Developers](https://developers.googleblog.com/en/google-url-shortener-links-will-no-longer-be-available/)

## A checklist for your own designs

- [ ] I wrote down what the system must do, and how well.
- [ ] I said what is not included.
- [ ] I estimated requests per second and storage.
- [ ] I drew the simplest design that could work.
- [ ] I can follow one read and one write through the drawing with my finger.
- [ ] I covered each box with my hand and asked, "Does it still work?"
- [ ] For each extra part, I can say which requirement needs it.
- [ ] For each choice, I can say what it costs.

## Check yourself

1. Why does a cache work so well for a link shortener?
2. Codes have 6 characters. What changes if you use only small letters and digits?
3. Your boss asks for "the number of visits for each link". The visit must stay fast. Which idea from topic 8 helps?
4. Try it on paper: use the seven steps for a service that lets friends share a shopping list.

<details>
<summary>Show answers</summary>

1. There are many more reads than writes, popular links are opened again and again, and a link never changes, so copies do not become old.
2. There are only 36 characters. 36 × 36 × 36 × 36 × 36 × 36 = about 2.2 billion codes, which is less than the 6 billion we need. You would need 7 characters.
3. A queue. Send the visitor to the address at once, put "link 4c92 was opened" into the queue, and let a worker count later.
4. There is no single right answer. Good signs: a small estimate, one server and one database to begin with, and an answer to "What happens if two friends change the list at the same time?"

</details>
