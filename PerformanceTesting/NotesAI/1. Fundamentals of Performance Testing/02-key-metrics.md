# 2. Key metrics: the numbers you will read

> **In one line:** Look at four things together: how long users wait, how much work gets done, how many requests fail, and how hard the machines are working.

Previous: [What is performance testing?](01-what-is-performance-testing.md) | [Terminology](../Terminology.md) | Next: [Types of performance tests](03-types-of-performance-tests.md)

## The main numbers

Imagine a restaurant:

| Metric | In the restaurant | In a system | Example |
|---|---|---|---|
| **Response time** | Time from ordering until your full meal arrives | Time from sending a request until the full reply arrives | 500 ms |
| **Throughput** | Meals served per hour | Requests finished per second | 200 requests per second |
| **Concurrent users** | People inside right now | People using the system at the same time | 1,000 users |
| **Error rate** | Wrong or missing meals | Percentage of requests that fail | 0.5% |
| **Resource usage** | How busy the kitchen is | CPU, memory, disk and network in use | CPU at 70% |

1 second = 1,000 milliseconds (ms).

## Response time and latency

These two words are often mixed up. Here is one page request, step by step:

![Timeline from click to full reply, showing latency and response time](images/response-time-breakdown.png)

- **Latency** ends when the *first* piece of the reply arrives.
- **Response time** ends when the *whole* reply has arrived.

Look at the orange block. Waiting in a queue does no useful work, and it is the part that grows most when a system gets busy.

> **Note:** Tools and teams do not all define latency in the same way. Check the documentation of your tool before comparing numbers.

## Why you should not trust the average

Suppose 10 people open a page:

- 9 people wait 0.2 seconds.
- 1 person waits 8.2 seconds.

The average is (9 × 0.2 + 8.2) ÷ 10 = **1.0 second**. That sounds acceptable, but *nobody* waited 1 second. Nine people had a great experience and one had a terrible one.

This is why testers use **percentiles**.

| Name | Meaning |
|---|---|
| **p50** (median) | Half of the requests were this fast or faster |
| **p95** | 95 of every 100 requests were this fast or faster. The other 5 were slower. |
| **p99** | 99 of every 100 requests were this fast or faster. The last 1 was slower. |

The next chart shows 10,000 simulated requests. The average is 447 ms, which looks good. But p95 is about 2.6 seconds, so 1 in every 20 requests took longer than that.

![Chart of response times with p50, average, p95 and p99 marked](images/average-vs-percentiles.png)

**Rule to remember:** report p95 and p99, not only the average.

## Always read the numbers together

One number alone can fool you.

| What you see | What could really be happening |
|---|---|
| Response time suddenly gets *better* | Requests may be failing quickly. An error page is fast. Check the error rate. |
| Throughput stops growing while users increase | The system has reached its limit. |
| CPU is low but users are waiting | The system may be waiting for something else, such as a database. |

## Real-world incidents

### Google and the slow 1% (2013)

- **What happened:** Google engineers explained how a rare slow reply becomes a common problem in large systems.
- **Why:** Imagine that each server is slow (1 second) only once in every 100 requests. If your page needs a reply from **one** server, 1% of users have a slow page. If your page needs replies from **100** servers, it must wait for the slowest one, so **63%** of users have a slow page.
- **Lesson:** "Only 1% are slow" can still affect most of your users. That is why p99 matters.
- **Source:** [The Tail at Scale, Communications of the ACM](https://cacm.acm.org/research/the-tail-at-scale/)

### GTA Online and the six-minute loading screen (2021)

- **What happened:** For years, many players waited several minutes for GTA Online to load on PC. A player investigated on his own and cut his loading time from about six minutes to under two. The game's developer, Rockstar, confirmed the problem and paid him $10,000.
- **Why:** The game read a 10 MB list with about 63,000 items in a very inefficient way, repeating the same checks again and again.
- **Lesson:** Poor performance does not need thousands of users. Always measure response time with **one user** first. If one user waits six minutes, more servers will not help.
- **Source:** [Ars Technica: the discovery](https://arstechnica.com/gaming/2021/03/hacker-reduces-gta-online-load-times-by-over-70-percent/), [Ars Technica: the official fix](https://arstechnica.com/gaming/2021/03/developers-to-update-gta-online-to-address-poor-load-times-after-community-fix/)

## Check yourself

1. A report says "average response time: 300 ms". What would you ask next?
2. p95 is 2 seconds and there were 1,000 requests. About how many took longer than 2 seconds?

<details>
<summary>Show answers</summary>

1. What are p95 and p99? What was the error rate? How many users were active?
2. About 50, because 5% of 1,000 is 50.

</details>
