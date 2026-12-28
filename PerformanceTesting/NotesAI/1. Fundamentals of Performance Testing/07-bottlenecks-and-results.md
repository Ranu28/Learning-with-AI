# 7. Bottlenecks and reading results

> **In one line:** One part always limits the whole system. Your job is to find that part.

Previous: [The testing process](06-testing-process.md) | [Terminology](../Terminology.md) | Next: [Common mistakes and checklist](08-common-mistakes-and-checklist.md)

## What is a bottleneck?

When you pour water from a bottle, the narrow neck decides how fast it comes out. A bigger bottle does not help.

![Pipeline that narrows from 1,000 per second at the load balancer to 100 per second at the database](images/bottleneck.png)

In this picture, doubling the web servers changes nothing. The database still lets only 100 requests per second through. If you fix the database, the *next* narrowest part (the app servers, at 300) becomes the new bottleneck. That is normal, and it is why testing is a cycle.

## The most useful chart to learn

This animation gradually adds users to a simple modelled system.

![Animation: throughput rises then flattens, while response time stays low then climbs](images/knee-curve.gif)

| Zone | Requests per second | Response time | Meaning |
|---|---|---|---|
| **Comfortable** (green) | Goes up with users | Low | Healthy. Work here. |
| **Knee** (orange) | Growing more slowly | Starts to rise | Close to the limit. Set your warnings here. |
| **Overloaded** (red) | Flat | Climbs with every user | Extra users only make the queue longer |

In this model, going from 200 to 300 users adds **no** extra completed work. It only doubles the response time from 1 second to 2 seconds. Real systems can behave even worse, with errors and crashes in the red zone.

## Where to look

| What you see | Possible reason | Where to look next |
|---|---|---|
| CPU close to 100% | Heavy calculations, inefficient code | Profile the code |
| Memory keeps growing and never drops | Memory leak | Run a longer soak test |
| CPU low, but responses slow | Waiting for a database, another service or a lock | Slow query log, connection pools, outside services |
| Requests per second go flat | A limit has been reached | Which resource is full at that moment? |
| Errors start suddenly at a fixed number of users | A configured limit, such as maximum connections | Configuration settings |
| Slow only for the first few minutes | Empty caches | Compare with later results |

These are starting points, not proof. Confirm the reason with data before changing anything.

## How to find the bottleneck

1. Find the moment when the response time starts to rise.
2. Look at every part of the system at that **same moment**.
3. Find what is full or waiting: CPU, memory, disk, network, connections or threads.
4. Fix that one thing.
5. Run the same test again.

## Real-world incidents

### GitHub database overload (2022)

- **What happened:** GitHub had several outages in March 2022. On 16 March, users could not save changes, such as pushing code or updating issues, for more than five hours.
- **Why:** At peak time, one shared database had too much work and some of its queries were inefficient. The system reached its **maximum number of connections**, so new requests could not get in. As part of the fix, GitHub added an index, which helps a database find data without reading everything.
- **Lesson:** Many separate features used the same database, so one bottleneck stopped them all. A slow query may look harmless on a quiet day and still cause an outage at peak load.
- **Source:** [GitHub blog](https://github.blog/news-insights/company-news/an-update-on-recent-service-disruptions/)

### Slack and the misleading CPU number (2021)

- **What happened:** During the [January 2021 outage](04-workload-modelling.md#slack-on-the-first-working-day-of-the-year-2021), CPU usage on Slack's web servers went **down**. The automatic system decided that fewer servers were needed and began *removing* them.
- **Why:** The servers were not relaxed. They were stuck waiting for a slow network, and waiting uses very little CPU. Soon afterwards the system tried to add 1,200 servers in about 15 minutes, which overloaded the service that sets up new servers.
- **Lesson:** Low CPU does not always mean healthy. Check what the system is waiting for.
- **Source:** [Slack Engineering](https://slack.engineering/slacks-outage-on-january-4th-2021/)

### Robinhood and the "thundering herd" (2020)

- **What happened:** The trading app Robinhood went down in March 2020, during a period of very active markets.
- **Why:** The company said that record activity put its systems under stress. This caused a "thundering herd", which is when a huge number of requests rush in together. That broke its DNS, the system computers use to find each other by name.
- **Lesson:** The part that breaks may not be the part you were watching. Include supporting services, such as DNS and login, in your tests and monitoring.
- **Source:** [Robinhood](https://robinhood.com/us/en/newsroom/an-update-from-robinhoods-founders/)

## Check yourself

1. In the bottleneck picture, the company buys twice as many app servers. What happens to the total?
2. Users complain that the app is slow, but CPU is only 15%. What do you check?

<details>
<summary>Show answers</summary>

1. Nothing changes. The database still allows only 100 requests per second.
2. What the system is waiting for: slow database queries, a full connection pool, another service or the network.

</details>
