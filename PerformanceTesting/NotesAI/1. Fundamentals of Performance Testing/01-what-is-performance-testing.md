# 1. What is performance testing?

> **In one line:** Performance testing checks whether a system stays fast and stable while people are using it, especially when many people use it at the same time.

[Home](../README.md) | [Terminology](../Terminology.md) | Next: [Key metrics](02-key-metrics.md)

## The simple idea

Think of a small shop with one cashier who can serve 5 people per minute.

- If about 3 or 4 people arrive each minute, the queue stays short.
- If 7 people arrive each minute, the queue grows, and it **keeps growing** for as long as the rush lasts.

![Two shop queues: one stays short, the other keeps growing](images/queue-overload.gif)

The cashier in the red queue did not become slower or make a mistake. There was simply more work than one cashier could do. Computer systems behave the same way: the cashier is the server, and the customers are requests.

Performance testing means creating that rush **on purpose, in a safe place**, so you see the queue before your real users do.

## How is it different from functional testing?

| | Functional testing | Performance testing |
|---|---|---|
| Main question | Does it work? | Does it still work well when it is busy? |
| Example | "When I press Pay, is the order created?" | "When 5,000 people press Pay together, does each order finish within 2 seconds?" |
| Number of users | Usually one | One to many thousands |
| Result | Pass or fail | Numbers: speed, errors, capacity |

A feature can pass every functional test and still fail on its first busy day.

## What are we trying to find out?

| Goal | Question it answers |
|---|---|
| **Speed** | How long does a user wait? |
| **Stability** | Does it keep working for hours or days without crashing? |
| **Capacity** | How many users can it handle before it becomes too slow? |
| **Scalability** | If we add more servers, can it handle more users? |

## Why does speed matter so much?

People notice small delays. Usability research gives three useful limits:

| Wait | How it feels |
|---|---|
| 0.1 second | Instant |
| 1 second | Noticeable, but you stay focused |
| 10 seconds | You lose attention and want to do something else |

Source: [Nielsen Norman Group](https://www.nngroup.com/articles/response-times-3-important-limits/)

## Real-world incidents

### Google and the half-second delay (2006)

- **What happened:** Users told Google they wanted more results per page. Google tried showing 30 results instead of 10. Traffic and revenue in the test group dropped by 20%.
- **Why:** The page with 10 results took 0.4 seconds. The page with 30 results took 0.9 seconds. That extra half second was enough. Amazon saw a similar pattern: adding delays in steps of only 100 milliseconds caused "substantial and costly drops in revenue".
- **Lesson:** A page can be correct, contain what users asked for, and still lose customers because it is slow.
- **Source:** [Greg Linden, a former Amazon engineer, reporting on a talk by Google's Marissa Mayer](https://glinden.blogspot.com/2006/11/marissa-mayer-at-web-20.html)

### Amazon Prime Day crash (2018)

- **What happened:** On one of its biggest sales days of the year, Amazon's site started showing errors almost as soon as the sale opened. Amazon switched to a simpler front page and temporarily blocked international traffic to reduce the load.
- **Why:** According to internal documents seen by CNBC, there were not enough servers for the rush, and staff had to add more by hand. An important internal system that many other services relied on also came under heavy pressure.
- **Lesson:** Even very experienced companies can be caught out by a rush they knew was coming. Test at the size of the event you expect, and then go higher.
- **Source:** [CNBC](https://www.cnbc.com/2018/07/19/amazon-internal-documents-what-caused-prime-day-crash-company-scramble.html)

## Common beliefs that are wrong

| Belief | Reality |
|---|---|
| "It is fast on my laptop, so it is fine." | You are one user with a small amount of data. |
| "We will test performance at the end." | Big performance problems often need design changes, which are expensive to make late. |
| "Performance testing means trying to crash the system." | That is only one type. Most tests check normal busy days. |
| "We can just add more servers." | This only helps if servers are the problem. See [the AWS Kinesis incident](03-types-of-performance-tests.md#aws-kinesis-outage-2020). |

## Check yourself

1. A login page works perfectly for one tester. What do we still not know?
2. In the shop example, why does the red queue never get shorter?

<details>
<summary>Show answers</summary>

1. Whether it stays fast and error-free when many people log in together, and for how long it can keep that up.
2. People arrive faster (7 per minute) than they are served (5 per minute). About 2 more people join the queue every minute until the rush ends or another cashier opens.

</details>
