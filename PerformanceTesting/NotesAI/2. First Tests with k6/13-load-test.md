# 13. Your first load test

> **In one line:** Send the crowd of a normal busy hour, hold it steady, and let the thresholds say pass or fail.

Previous: [Make the test act like real users](12-realistic-users.md) | [Terminology](../Terminology.md) | Next: [Read the results](14-read-the-results.md)

## The simple idea

Before a new restaurant opens, the owner invites friends for a practice evening. They arrive in small groups until every table is taken. Then everybody stays for a while, and the owner watches: can the kitchen keep up?

A load test has the same three phases:

1. **Ramp-up:** users join little by little.
2. **Steady:** the number of users stays the same. This is where you measure.
3. **Ramp-down:** the users leave.

## From visits to virtual users

The owner of the tea shop says, "In our busiest hour, we expect 54,000 visits." How many virtual users is that?

| Step | Calculation | Result |
|---|---|---|
| Visits in the busiest hour | from the owner | 54,000 |
| Visits per second | 54,000 ÷ 3,600 | 15 |
| Length of one visit | measured in [topic 12](12-realistic-users.md#try-one-visit-first) | about 4 seconds |
| Virtual users | 15 × 4 | **60** |

This is Little's Law from topic 4: new visits per second × the time that each visit takes.

> **Note:** Our virtual users only pause for about a second. Real visitors stay for minutes, so many more of them are in the shop at the same time. But for the shop, the important number is the same: 15 new visits per second.

## The script

[load.js](../../practice/load.js) does not repeat what a visitor does. It takes the finished visit from `visitor.js`:

```js
// load.js: the busiest hour of a normal day
import visit from "./visitor.js";

export const options = {
  stages: [
    { duration: "30s", target: 60 }, // ramp-up: from 0 to 60 users
    { duration: "2m", target: 60 },  // steady: stay at 60
    { duration: "10s", target: 0 },  // ramp-down
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],                    // less than 1% errors
    checks: ["rate>0.99"],                             // more than 99% right pages
    "http_req_duration{name:Search}": ["p(95)<500"],   // 95% within 500 ms
    "http_req_duration{name:Product}": ["p(95)<200"],  // 95% within 200 ms
  },
};

export default visit;
```

The thresholds are the goals of the business, written for a computer. Topic 5 explains how to choose them.

## Run it

Start the healthy shop with `node shop.js`, and then:

```powershell
k6 run load.js
```

It takes 2 minutes and 40 seconds. Watch the first terminal too. There, the shop tells you how busy its database is.

![Measured chart: the number of users goes up to 60 and stays there. The response time of the search stays flat at about 250 ms, far below the goal of 500 ms](images/load-test-run.png)

```console
  █ THRESHOLDS

    checks
    ✓ 'rate>0.99' rate=100.00%

    http_req_duration{name:Product}
    ✓ 'p(95)<200' p(95)=28.45ms

    http_req_duration{name:Search}
    ✓ 'p(95)<500' p(95)=253.43ms

    http_req_failed
    ✓ 'rate<0.01' rate=0.00%
```

Four green ticks: the shop **passed**.

## Was the test itself right?

Check this before you celebrate. In the steady part, 60 users made a visit of 3.74 seconds each:

> 60 users ÷ 3.74 seconds = 16 visits per second

The plan was 15, so the test really created the load that we wanted. In the same minutes, the terminal of the shop said:

```console
12:05:45     55 requests/s   database:  4.7 of 10 busy   longest queue: 1
```

Less than half of the database is busy. There is still room for more visitors.

## Save your baseline

Write the result down, for example in your own `Notes` folder. When there is a new version of the shop, run the same test again and fill in the next column.

| | First version | Next version |
|---|---|---|
| Date | 28 December 2026 | |
| Load | 60 users | 60 users |
| Search (p95) | 253 ms | ? |
| Product (p95) | 28 ms | ? |
| Errors | 0% | ? |

## Other shapes, same visitor

For a stress, spike or soak test, you need no new script. Only the stages change, and you can type them in the command:

```powershell
# Stress: go above the plan, step by step
k6 run --stage 20s:60 --stage 40s:60 --stage 20s:120 --stage 40s:120 --stage 20s:180 --stage 40s:180 --stage 10s:0 load.js

# Spike: from 20 to 200 users in 5 seconds
k6 run --stage 20s:20 --stage 5s:200 --stage 40s:200 --stage 5s:20 --stage 40s:20 load.js

# Soak: a normal load for 8 hours
k6 run --stage 1m:60 --stage 8h:60 --stage 1m:0 load.js
```

`20s:60` means "go to 60 users within 20 seconds".

![Measured charts of a stress test and a spike test. With 180 or 200 users, searches need more than a second. After the spike, the shop is fast again within seconds](images/stress-and-spike.png)

| Test | What we saw |
|---|---|
| Stress | 60 users: fast. 120 users: slower, but still within the goal. 180 users: searches need more than 1 second |
| Spike | During the rush, searches needed up to 1.7 seconds. Seconds after the rush, the shop was fast again |
| Soak | We did not run this one for 8 hours, so there is no result to show |

## Real-world scenarios

### A good example: Roblox opens its doors in small steps (2021)

- **What they did:** After an outage of 73 hours, Roblox did not let all 50 million players in at once. First they let in a small part of the players. Then they opened a little more, in steps of about 10%. After every step, they looked at the database, the cache and the stability of the whole system.
- **What they gained:** No flood of players hit the system while its caches were still empty. On Sunday at 16:45, everybody could play again.
- **Lesson:** This is a ramp-up with real people. Go up in steps, look after every step, and continue only when everything is healthy.
- **Source:** [Roblox](https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021)

### The Australian census goes offline (2016)

- **What happened:** On 9 August 2016, millions of families in Australia had to fill in the census form, many of them online. In the evening the website went offline. It stayed closed for almost two days.
- **Why:** The normal crowd was not the problem. At 7 pm, the site handled 7,167 forms per minute, as planned. Then somebody attacked it with a rather small flood of requests. The team restarted the network equipment, and one part came back without its settings. Nobody had tested this restart before.
- **Lesson:** A load test answers only one question: "Can we handle the expected crowd?" Practise the bad day too: an attack, a restart, a broken part.
- **Source:** [Parliament of Australia](https://www.aph.gov.au/Parliamentary_Business/Committees/Senate/Economics/2016Census/Report/c06)

## Check yourself

1. A shop expects 36,000 visits in its busiest hour. In your test, one visit takes 6 seconds. How many virtual users do you need?
2. Why do all the tests use the same `visitor.js`?
3. All thresholds have a green tick, but k6 made only half of the visits that you planned. Can you report "passed"?

<details>
<summary>Show answers</summary>

1. 36,000 ÷ 3,600 = 10 visits per second. 10 × 6 = 60 virtual users.
2. A visitor does the same things in every test. Only the size of the crowd changes. When the shop changes, you repair one file.
3. No. The shop was tested with half of the load. Find out why, and run the test again.

</details>
