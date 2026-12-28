# 14. Read the results

> **In one line:** Read every result in the same order: was the test right, were there errors, did it pass, and which page is slow?

Previous: [Your first load test](13-load-test.md) | [Terminology](../Terminology.md) | Next: [Find the limit and fix the slow part](15-find-the-limit.md)

## The simple idea

A doctor does not read a blood test from the first line to the last. She looks at a few important values first, always in the same order. Then she knows where to look more closely.

Do the same with the summary of k6.

## Five questions, always in this order

![The summary of our load test with five numbered marks that show where to look first](images/read-the-summary.png)

| | Question | Where to look | Our load test |
|---|---|---|---|
| 1 | Did the test do what I planned? | `vus_max`, `iterations` | 60 users, 2,278 visits |
| 2 | Were there errors? | `http_req_failed`, `checks_failed` | None |
| 3 | Did it reach the goals? | `THRESHOLDS` | Yes, all of them |
| 4 | How long did the slow users wait? | `p(95)` and `max` | 253 ms and 380 ms |
| 5 | Which page is the slowest? | `{ name:Search }` and the other names | Search, 9 times slower than Product |

If the answer to question 1 or 2 is bad, stop there. The speed of a broken test means nothing.

## What is inside the response time?

`http_req_duration` has three parts. You can see them with `k6 run --summary-mode full smoke.js`:

| Part | What happens | Average in our smoke test |
|---|---|---|
| `http_req_sending` | k6 sends the question | less than 0.01 ms |
| `http_req_waiting` | The shop works on the answer | 13.71 ms |
| `http_req_receiving` | The answer arrives | 0.30 ms |

Almost all the time is **waiting**. So the shop needs the time, not the network. With a real website far away, the network parts are bigger.

Think time is never part of the response time.

## Ask for p99 too

k6 shows p90 and p95, but not p99. You can choose the columns yourself:

```powershell
k6 run --summary-trend-stats "med,p(95),p(99),max" load.js
```

```console
{ name:Product }...: med=26.5ms   p(95)=28.44ms  p(99)=40.93ms  max=98.31ms
{ name:Search }....: med=251.48ms p(95)=253.33ms p(99)=256.43ms max=337.72ms
```

## See the test as a picture

A summary gives you one number for the whole test. A picture shows *when* something happened. k6 has a **web dashboard** for this:

```powershell
k6 run --out web-dashboard load.js
```

Open `http://127.0.0.1:5665` in your browser while the test is running:

![The web dashboard of k6 during our load test](images/k6-dashboard.png)

> **Warning:** Read the numbers at the side before you worry about a peak. The blue line seems to jump up at 12:39:10. But look at the scale on the right: it only goes from 253 to 255 ms. This "peak" is 2 milliseconds high.

You can also save everything as one file, and send it to your team. It opens in every browser:

```powershell
k6 run --out "web-dashboard=export=report.html" load.js
```

What the shapes often mean:

| Shape | Possible meaning |
|---|---|
| Users go up, response time stays flat | Healthy. There is still room |
| Users go up, requests per second stay flat | The limit is reached |
| Users stay the same, response time climbs | Something fills up slowly, such as a queue or the memory |
| A short peak again and again | Something starts at fixed times, such as a backup |

## One number can hide a peak

This chart shows the same simulated traffic twice:

![Simulated chart: the average per minute stays at 300 connections per second, but in the first seconds of every minute the real number jumps to 750](images/average-hides-peak.png)

The average is 300 per second in every minute. That looks calm. But in the first seconds of each minute there are 750. If the system can only take 500, some users get an error every minute, and the average never shows it.

So look at small steps of time, and not only at one number for the whole test.

## Write the report

This is the simple report from [topic 6](<../1. Fundamentals of Performance Testing/06-testing-process.md#a-simple-report>), now with our real numbers:

```text
Result:        PASSED. The shop is ready for its busiest hour.
Goal:          95% of searches within 500 ms, less than 1% errors, 15 visits per second
Measured:      95% within 253 ms, no errors, 16 visits per second
Tested with:   60 virtual users for 2 minutes, on a laptop, with a pretend database
Watch out:     The database is already about half full at this load
What to do:    Find the limit before the next big sale
```

Say honestly where you tested. A laptop is not the real shop.

## Real-world incident

### GitLab and the full minute (2019)

- **What happened:** Some customers of GitLab, a website for software teams, sometimes could not connect. Nobody could repeat the problem on purpose, and the charts showed nothing clear.
- **Why:** There were about 26 million connections per day. That is 300 per second *on average*, which looked harmless. Then the team sorted the errors by second. In the first 10 seconds of every minute, the errors jumped up. Many automatic jobs around the world start exactly at the full minute, and in these few seconds they were more than a hidden limit allowed. At the worst time, about 1.5% of the connections were lost.
- **What they did:** They raised the limit, and shared the connections better between the servers. After that, the errors were gone.
- **Lesson:** An average can look healthy while users get errors. Look at the seconds, not only at the minutes.
- **Source:** [GitLab, archived copy](https://web.archive.org/web/20201230180952/https://about.gitlab.com/blog/2019/08/27/tyranny-of-the-clock/), [GIGAZINE](https://gigazine.net/gsc_news/en/20190917-gitlab-tyranny-of-the-clock/)

## Check yourself

A colleague shows you this result and says, "Look how fast it is!"

```console
http_req_duration..: med=12ms   p(95)=31ms   max=80ms
http_req_failed....: 18.50% 740 out of 4000
```

1. What do you answer?
2. Which question do you ask first when you open any result?
3. Your chart shows a short peak every 5 minutes. What could it be?

<details>
<summary>Show answers</summary>

1. "Almost one in five requests failed." Error pages are often fast, so the speed means nothing here. Find the reason for the errors first.
2. "Did the test do what I planned?" Look at the number of users and visits.
3. Something that starts at fixed times, such as a backup, a report or a job that clears the cache. Compare the times with the schedule of the system.

</details>
