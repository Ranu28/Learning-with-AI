# 15. Find the limit and fix the slow part

> **In one line:** Raise the load step by step until the shop gets slow, find the part that is full, fix one thing, and run the same test again.

Previous: [Read the results](14-read-the-results.md) | [Terminology](../Terminology.md) | Next: [Run your tests automatically](16-run-automatically.md)

## The simple idea

How many people can a lift carry? You do not guess. You let in one person after another, and you watch the warning light. When you know the limit, you can decide what to do: let in fewer people, or build a stronger lift.

In this topic, you do this with the tea shop. Then you make it stronger.

## Visitors who keep coming

In `load.js`, the same 60 users visit the shop again and again. When the shop is slow, they wait, and they start fewer new visits. So the pressure drops just when it gets interesting.

On the internet, new people keep coming, even when the shop is already full. Topic 4 calls this an **open workload**. To find a limit, you need this kind of test. It is in [limit.js](../../practice/limit.js):

```js
export const options = {
  scenarios: {
    limit: {
      executor: "constant-arrival-rate",
      rate: __ENV.VISITS || 10, // new visits per second, also when the shop is slow
      duration: "1m",
      preAllocatedVUs: 400,     // enough pretend users, ready before the start
    },
  },
  // the thresholds follow here, one for every page
};
```

The **executor** decides how the load is created. `constant-arrival-rate` starts the same number of new visits in every second. `__ENV.VISITS` is a number that you give to the script when you start it.

## Step by step to the limit

Open the healthy shop with `node shop.js`. Then run the test four times:

```powershell
k6 run -e VISITS=10 limit.js
k6 run -e VISITS=20 limit.js
k6 run -e VISITS=30 limit.js
k6 run -e VISITS=40 limit.js
```

After each run, write down what k6 says and what the terminal of the shop says. These are our results:

| Visits per second | Search (p95) | Database busy | Queue | Result |
|---|---|---|---|---|
| 10 | 254 ms | 2.9 of 10 | 0 | Passed |
| 20 | 254 ms | 5.8 of 10 | 5 | Passed |
| 30 | 334 ms | 8.6 of 10 | 16 | Passed |
| 40 | **3,740 ms** | **10 of 10** | **294** | **Failed** |

From 10 to 30, almost nothing happens. Then, from 30 to 40, the search is suddenly 11 times slower. The limit is somewhere in between.

![Animation: with 30 visits per second, the ten database connections can keep up. With 40, all ten are busy and the queue grows. After the repair, 40 visits need only a few connections](images/database-queue.gif)

> **Note:** With 40 visits, k6 also prints `Insufficient VUs, reached 400 active VUs`. All 400 virtual users are standing in the queue, so k6 cannot start every visit. It counts the missing ones as `dropped_iterations`. Do not just add more users. First ask why they are all waiting.

## Be a detective: which part is full?

**Clue 1: some pages are still fast.** This is from the run with 40 visits per second:

| Page | Needs the database? | p95 |
|---|---|---|
| Home | No | 2 ms |
| Product | Yes | 3,550 ms |
| Search | Yes | 3,740 ms |

**Clue 2: the shop's own monitoring.**

```console
12:35:01    109 requests/s   database: 10.0 of 10 busy   longest queue: 294
```

**Clue 3: the computer is bored.** During the slowest minute, the shop used only 3% of one processor core. It was not working hard. It was waiting.

All three clues say the same: the **database connections** are the bottleneck. A stronger computer would not help at all.

## Calculate the limit

How long does one visit keep the database busy?

| Page | How often per visit | Time | Together |
|---|---|---|---|
| Search | 1 | 250 ms | 250 ms |
| Product | 1 | 25 ms | 25 ms |
| Cart | 3 of 10 | 25 ms | 7.5 ms |
| Pay | 1 of 10 | 25 ms | 2.5 ms |
| **One visit** | | | **285 ms** |

> 10 connections ÷ 0.285 seconds = 35 visits per second

This is exactly between 30 and 40. When the calculation and the test agree, you have really understood your system.

## Fix one thing

Look at the table again. The search needs 250 of the 285 ms. All the other pages together are almost nothing. So repair the search first.

Why is it slow? The database reads the whole table for every search. It is like looking for a word in a book by reading every page. An **index** tells the database where to look. Stop the shop, and start the repaired version:

```powershell
node shop.js --index
```

Now run **exactly the same test** again, first with 40 visits, then with 100:

| | 40 visits, before | 40 visits, after | 100 visits, after |
|---|---|---|---|
| Search (p95) | 3,740 ms | **28 ms** | 30 ms |
| Product (p95) | 3,550 ms | **28 ms** | 29 ms |
| Database busy | 10 of 10 | 2.5 of 10 | 6.1 of 10 |
| Longest queue | 294 | 0 | 5 |

![Measured chart: before the repair, the search becomes very slow above 30 visits per second. After the repair, it stays fast up to 100 visits per second](images/limit-before-after.png)

Did you see the product page? Nobody touched it, but it is more than 100 times faster. Before, it had to wait behind all the slow searches.

One visit now needs only 60 ms of database time. So the new limit is about 10 ÷ 0.06 = **165 visits per second**.

> **Tip:** Could you simply use 20 connections and keep the slow search? The limit would double to about 70. But a real database would then have to do twice as much heavy work at the same time. First remove work that nobody needs. Then add more capacity.

## Leave some room

Do not plan with the limit itself. With 30 visits per second, the database was already 86% busy, and a small queue had started. A careful team keeps some spare capacity, called **headroom**. For the old shop, 25 visits per second would be a good maximum.

## Real-world scenario

### A good example: GOV.UK tests its e-mails (2018)

- **What they did:** GOV.UK is the website of the British government. Its e-mail team had to send 1 million e-mails per hour with a new system, so they tested it first. They had guessed that one e-mail takes 100 ms. The load test showed 250 ms. With 30 workers, only 120 e-mails per second were possible, or 432,000 per hour.
- **What they gained:** They repaired one part after another, for example slow work with the database. They also went from 30 workers to 90. Now 1.3 million e-mails per hour were possible, and a test that ran for an hour showed that it really worked.
- **Lesson:** It is the same calculation as in our tea shop: 30 workers ÷ 0.25 seconds = 120 per second. Do not guess the time of one step. Measure it.
- **Source:** [Technology in government blog](https://technology.blog.gov.uk/2018/05/16/how-we-load-tested-our-email-notification-system-when-moving-to-gov-uk-notify/)

## Check yourself

1. A system has 5 database connections. One visit needs 0.1 seconds of database time. What is the limit?
2. Only the search was repaired. Why is the product page faster too?
3. Why do you need `constant-arrival-rate` to find the limit, and not a fixed number of users?

<details>
<summary>Show answers</summary>

1. 5 ÷ 0.1 = 50 visits per second.
2. Both use the same 10 connections. The product page had to wait behind the slow searches.
3. A fixed number of users waits when the system is slow, so the pressure drops. With `constant-arrival-rate`, new visits keep coming, as on the real internet.

</details>
