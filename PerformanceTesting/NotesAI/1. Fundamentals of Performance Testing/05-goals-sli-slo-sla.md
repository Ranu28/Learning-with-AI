# 5. Goals: SLI, SLO and SLA

> **In one line:** Decide what "fast enough" means *before* the test. Otherwise nobody can say whether it passed.

Previous: [Workload modelling](04-workload-modelling.md) | [Terminology](../Terminology.md) | Next: [The testing process](06-testing-process.md)

## The simple idea

"The site should be fast" is not a goal, because two people can look at the same result and disagree. A pizza shop that promises "delivery within 30 minutes" has a clear goal. Everyone knows whether it was met.

| Unclear | Clear |
|---|---|
| "Search must be fast." | "95% of searches finish within 1 second, with 600 users at the same time." |
| "It should not crash." | "Fewer than 0.1% of requests fail during a 1-hour peak test." |
| "It must support many users." | "Checkout handles 50 orders per second and stays within its speed goal." |

**A good goal has five parts:**

1. Which action? *(checkout)*
2. How fast? *(within 2 seconds)*
3. For how many requests? *(95%)*
4. Under which load? *(600 users at the same time)*
5. How many errors are allowed? *(less than 0.1%)*

## SLI, SLO and SLA

![Three boxes: SLI is the measurement, SLO is the target, SLA is the contract](images/sli-slo-sla.png)

| Term | Full name | Simple meaning | Pizza example |
|---|---|---|---|
| **SLI** | Service Level Indicator | What we measured | "96% of pizzas arrived within 30 minutes." |
| **SLO** | Service Level Objective | The target we set for ourselves | "We aim for 95%." |
| **SLA** | Service Level Agreement | A promise to customers, with a penalty | "If it is late, your pizza is free." |

**Quick trick:** ask, "What happens if we miss it?" If the answer is a penalty, it is an SLA. If not, it is probably an SLO.

Teams usually make the SLO stricter than the SLA. That way they get an early warning before the contract is broken.

## What do the "nines" mean?

Availability is the share of time that a service works. Small differences in the number are large differences in real life:

| Availability | Allowed downtime in a 30-day month |
|---|---|
| 99% | 7 hours 12 minutes |
| 99.9% | 43 minutes |
| 99.95% | 22 minutes |
| 99.99% | 4 minutes |

Each extra nine is much harder and more expensive to reach. Choose what your users really need.

## Real-world scenarios

### Amazon EC2: an SLA with real penalties

- **What it is:** Amazon rents servers through a service called EC2. Its public agreement promises at least 99.99% monthly uptime for customers who spread their servers over more than one location in a region.
- **What happens if they miss it:** Customers can claim part of their bill back as credit.

| Monthly uptime | Credit |
|---|---|
| Below 99.99% | 10% |
| Below 99.0% | 30% |
| Below 95.0% | 100% |

- **Lesson:** An SLA turns performance into money. Also read the details: here the customer has to *ask* for the credit, and it does not cover the business the customer lost.
- **Source:** [Amazon Compute SLA](https://aws.amazon.com/compute/sla/) (version dated 25 May 2022)

### Google switches off its own service on purpose

- **What happened:** Google has an internal service called Chubby. It was so reliable that other teams started to assume it would *never* fail. When it did fail, their services failed as well.
- **What they did:** If Chubby has had no real outage in a quarter, Google **deliberately takes it down** for a short time, while still meeting its SLO.
- **Lesson:** A goal is also a message to others about what to expect. If you are always much better than your goal, people will start to rely on it.
- **Source:** [Google SRE Book, chapter 4](https://sre.google/sre-book/service-level-objectives/)

## Check yourself

1. Improve this goal: "Login should be quick."
2. A team aims for 99.9% but gives its customers no penalty or refund. Is that an SLO or an SLA?

<details>
<summary>Show answers</summary>

1. For example: "95% of logins finish within 1 second with 1,000 users at the same time, and fewer than 0.1% fail."
2. An SLO. Nothing happens under a contract if they miss it.

</details>
