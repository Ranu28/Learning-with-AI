# Performance Testing Notes

Beginner notes in simple language, with real incidents, diagrams and tests that you can run yourself.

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

## Part 2: First tests with k6

Now you do it yourself. You need a computer with Node.js and k6. Topic 9 shows how to install k6. All practice files are in the folder [practice](../practice/shop.js).

| # | Topic | After reading, you can answer |
|---|---|---|
| 9 | [Get ready: k6 and the practice shop](<2. First Tests with k6/09-get-ready.md>) | How do I start, without harming a real system? |
| 10 | [Your first k6 script](<2. First Tests with k6/10-first-script.md>) | What does a test script look like? |
| 11 | [Smoke test with checks](<2. First Tests with k6/11-smoke-test.md>) | Is it the right page, or only a fast error page? |
| 12 | [Make the test act like real users](<2. First Tests with k6/12-realistic-users.md>) | How do I copy a real visit? |
| 13 | [Your first load test](<2. First Tests with k6/13-load-test.md>) | Can the system handle its busiest hour? |
| 14 | [Read the results](<2. First Tests with k6/14-read-the-results.md>) | Which numbers do I look at first? |
| 15 | [Find the limit and fix the slow part](<2. First Tests with k6/15-find-the-limit.md>) | How much is too much, and what do I repair? |
| 16 | [Run your tests automatically](<2. First Tests with k6/16-run-automatically.md>) | How do I find a slow version before my users do? |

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
| [Hawaii missile alert, 2018](<2. First Tests with k6/09-get-ready.md#hawaii-and-the-missile-alert-2018>) | Test and live must look different |
| [Mars Climate Orbiter, 1999](<2. First Tests with k6/10-first-script.md#the-mars-orbiter-and-the-wrong-unit-1999>) | Check the unit of every number |
| [Steam at Christmas, 2015](<2. First Tests with k6/11-smoke-test.md#steam-shows-pages-of-other-people-2015>) | A fast page can be the wrong page |
| [Instagram and Justin Bieber, 2015](<2. First Tests with k6/12-realistic-users.md#instagram-and-justin-bieber-2015>) | Traffic is not shared equally |
| [Roblox, 2021](<2. First Tests with k6/12-realistic-users.md#roblox-the-right-size-but-a-different-mix-2021>) | The mix matters, not only the size |
| [Australian census, 2016](<2. First Tests with k6/13-load-test.md#the-australian-census-goes-offline-2016>) | Practise the bad day too |
| [GitLab, 2019](<2. First Tests with k6/14-read-the-results.md#gitlab-and-the-full-minute-2019>) | An average can hide a short peak |
| [GOV.UK e-mails, 2018](<2. First Tests with k6/15-find-the-limit.md#a-good-example-govuk-tests-its-e-mails-2018>) | Measure the time, do not guess it |
| [Meta, 2024](<2. First Tests with k6/16-run-automatically.md#a-good-example-meta-finds-very-small-slow-downs-2024>) | Find slow-downs while they are small |

## About these notes

- To see the diagrams and animations in VS Code, open a file and press `Ctrl+Shift+V`.
- Each incident has a link to its source. The "Lesson" lines are learning points written for these notes, not statements from the companies.
- The charts in Part 1 use simulated or example numbers to explain ideas. They are not measurements from the companies mentioned.
- The results in Part 2 are real. We ran every test on 28 December 2026 with k6 2.4.0 and the practice shop, on a Windows laptop. The two simulated charts and the animation say so.
