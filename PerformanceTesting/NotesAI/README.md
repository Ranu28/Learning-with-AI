# Performance Testing Notes

Beginner notes in simple language, with real incidents and diagrams.

**Prefer a designed version with videos?** Open [html/index.html](html/index.html) in your web browser.

**Looking for the meaning of a word? Go straight to [Terminology](Terminology.md).**

## Part 1: Fundamentals

Read these in order. Each topic builds on the one before it.

| # | Topic | After reading, you can answer |
|---|---|---|
| 1 | [What is performance testing?](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md>) | Why is "it works" not enough? |
| 2 | [Key metrics](<1. Fundamentals of Performance Testing/02-key-metrics.md>) | What do response time, throughput and p95 mean? |
| 3 | [Types of performance tests](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md>) | Which test do I need: smoke, load, stress, spike or soak? |
| 4 | [Workload modelling](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) | How many users should my test have? |
| 5 | [Goals: SLI, SLO and SLA](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) | What does "fast enough" mean? |
| 6 | [The testing process](<1. Fundamentals of Performance Testing/06-testing-process.md>) | What are the steps from start to finish? |
| 7 | [Bottlenecks and reading results](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) | Why is it slow, and where do I look? |
| 8 | [Common mistakes and checklist](<1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md>) | What should I check before, during and after a test? |

**Short on time?** Read topics 1, 2 and 3 first.

## Real incidents by topic

| Incident | What it teaches |
|---|---|
| [Google half-second delay, 2006](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md#google-and-the-half-second-delay-2006>) | Small delays lose users |
| [Amazon Prime Day, 2018](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md#amazon-prime-day-crash-2018>) | Test at the size of the event |
| [Google and the slow 1%, 2013](<1. Fundamentals of Performance Testing/02-key-metrics.md#google-and-the-slow-1-2013>) | Why p99 matters |
| [GTA Online loading, 2021](<1. Fundamentals of Performance Testing/02-key-metrics.md#gta-online-and-the-six-minute-loading-screen-2021>) | Slow even with one user |
| [Cloudflare, 2019](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#cloudflare-outage-2019>) | Smoke tests should check CPU too |
| [HealthCare.gov, 2013](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#healthcaregov-launch-2013>) | Load test early |
| [Pokémon GO, 2016](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#pokémon-go-launch-2016>) | Stress: the worst case is a guess |
| [Coinbase, 2022](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#coinbase-super-bowl-advert-2022>) | Spike: everyone at once |
| [Hotstar, 2019](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#a-good-example-hotstar-live-cricket-2019>) | Spike handled well |
| [Boeing 787, 2015](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#boeing-787-and-the-248-day-limit-2015>) | Soak: problems that need time |
| [Patriot missile system, 1991](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#patriot-missile-system-1991>) | Soak: small errors add up |
| [COVID-19 results, 2020](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#missing-covid-19-results-in-england-2020>) | Volume: hidden size limits |
| [Basecamp, 2018](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#basecamp-runs-out-of-numbers-2018>) | Volume: running out of numbers |
| [AWS Kinesis, 2020](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#aws-kinesis-outage-2020>) | Adding servers can cause an outage |
| [Shopify, 2025](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#a-good-example-shopify-and-black-friday-2025>) | Find the limit months early |
| [Ticketmaster, 2022](<1. Fundamentals of Performance Testing/04-workload-modelling.md#ticketmaster-and-taylor-swift-tickets-2022>) | Expect uninvited visitors |
| [Slack, 2021](<1. Fundamentals of Performance Testing/04-workload-modelling.md#slack-on-the-first-working-day-of-the-year-2021>) | The same users can create more load |
| [GitHub, 2022](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md#github-database-overload-2022>) | One shared database can stop everything |
| [Robinhood, 2020](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md#robinhood-and-the-thundering-herd-2020>) | Supporting services can break first |
| [Disney+, 2019](<1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md#disney-launch-day-2019>) | Look for the real cause |

## About these notes

- To see the diagrams and animations in VS Code, open a file and press `Ctrl+Shift+V`.
- Each incident has a link to its source. The "Lesson" lines are learning points written for these notes, not statements from the companies.
- The charts use simulated or example numbers to explain ideas. They are not measurements from the companies mentioned.
