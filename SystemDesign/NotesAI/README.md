# System Design Notes

Beginner notes in simple language, with real incidents, diagrams and small programs that you can run.

**Prefer a designed version with videos?** Open [html/index.html](html/index.html) in your web browser.

**Looking for the meaning of a word? Go straight to [Terminology](Terminology.md).**

## Part 1: Fundamentals

Read these in order. Each topic builds on the one before it.

| # | Topic | After reading, you can answer |
|---|---|---|
| 1 | [What is system design?](<1. Fundamentals of System Design/01-what-is-system-design.md>) | What do I decide before I write code? |
| 2 | [The journey of a request](<1. Fundamentals of System Design/02-journey-of-a-request.md>) | What happens between a tap and the answer? |
| 3 | [Estimating size](<1. Fundamentals of System Design/03-estimating-size.md>) | How many requests and how much storage do I need? |
| 4 | [Scaling and load balancing](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md>) | What do I do when one server is not enough? |
| 5 | [Caching and CDNs](<1. Fundamentals of System Design/05-caching-and-cdns.md>) | How do I stop doing the same slow work again? |
| 6 | [Choosing and growing a database](<1. Fundamentals of System Design/06-choosing-a-database.md>) | SQL or NoSQL, and what if it gets too full? |
| 7 | [Copies of data and consistency](<1. Fundamentals of System Design/07-copies-and-consistency.md>) | Why do I sometimes see old data? |
| 8 | [Queues and planning for failure](<1. Fundamentals of System Design/08-queues-and-failure.md>) | How does a system survive a rush or a broken part? |
| 9 | [Example: design a link shortener](<1. Fundamentals of System Design/09-example-link-shortener.md>) | How do I put it all together? |

**Short on time?** Read topics 1, 2 and 9 first, and look up the parts you do not know in topics 3 to 8.

## Real incidents by topic

| Incident | What it teaches |
|---|---|
| [Twitter, 2010](<1. Fundamentals of System Design/01-what-is-system-design.md#twitter-and-the-presidents-first-tweet-2010>) | A small design can become too small |
| [Shopify, 2020](<1. Fundamentals of System Design/01-what-is-system-design.md#a-good-example-shopify-keeps-one-big-app-2020>) | One big app can be the right choice |
| [Facebook and DNS, 2021](<1. Fundamentals of System Design/02-journey-of-a-request.md#facebook-disappears-from-the-internet-2021>) | Without DNS, nobody finds your servers |
| [YouTube counter, 2014](<1. Fundamentals of System Design/03-estimating-size.md#a-good-example-youtube-and-gangnam-style-2014>) | Ask how large a number can get |
| [Stack Overflow, 2016](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md#a-good-example-stack-overflow-with-a-few-servers-2016>) | Fast code needs few servers |
| [Facebook and its cache, 2010](<1. Fundamentals of System Design/05-caching-and-cdns.md#facebook-and-the-endless-loop-2010>) | A cache problem can flood the database |
| [Fastly, 2021](<1. Fundamentals of System Design/05-caching-and-cdns.md#fastly-a-cdn-used-by-many-sites-2021>) | A supplier is part of your system |
| [Discord, 2023](<1. Fundamentals of System Design/06-choosing-a-database.md#a-good-example-discord-moves-trillions-of-messages-2023>) | Popular data creates hot spots |
| [GitHub, 2018](<1. Fundamentals of System Design/07-copies-and-consistency.md#github-and-the-43-seconds-2018>) | Two copies with different changes are hard to join |
| [GitLab, 2017](<1. Fundamentals of System Design/07-copies-and-consistency.md#gitlab-deletes-the-wrong-database-2017>) | A copy is not a backup |
| [Slack, 2016](<1. Fundamentals of System Design/08-queues-and-failure.md#slack-and-the-queue-that-was-too-full-2016>) | Every queue has a limit |
| [Amazon S3, 2017](<1. Fundamentals of System Design/08-queues-and-failure.md#amazon-s3-and-one-wrong-input-2017>) | Tools need safety limits |
| [Netflix, 2016](<1. Fundamentals of System Design/08-queues-and-failure.md#a-good-example-netflix-breaks-its-own-servers-2016>) | Practise failure on purpose |
| [Google short links, 2025](<1. Fundamentals of System Design/09-example-link-shortener.md#googles-short-links-2025>) | Links must last for years |

## About these notes

- To see the diagrams and animations in VS Code, open a file and press `Ctrl+Shift+V`.
- Each incident has a link to its source. The "Lesson" lines are learning points written for these notes, not statements from the companies.
- The charts and the photo app use simulated or example numbers. They are not measurements from the companies mentioned.
- The programs were run with Node.js 24 on Windows. The results in the notes are what they printed.
