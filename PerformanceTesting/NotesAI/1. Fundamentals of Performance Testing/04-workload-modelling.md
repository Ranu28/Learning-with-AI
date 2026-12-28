# 4. Workload modelling: acting like real users

> **In one line:** A test is only useful if its pretend users behave like your real users.

Previous: [Types of performance tests](03-types-of-performance-tests.md) | [Terminology](../Terminology.md) | Next: [Goals, SLI, SLO and SLA](05-goals-sli-slo-sla.md)

## The simple idea

If you want to know whether a bridge is safe for traffic, you do not test it with 1,000 bicycles when trucks will use it. In the same way, 1,000 pretend users who only open the home page tell you nothing about paying.

A **workload model** answers four questions:

1. **Who** uses the system? (visitors, customers, staff, other systems)
2. **What** do they do? (browse, search, pay)
3. **How often** do they do it?
4. **When** is it busiest?

Good places to find the answers are web analytics, server logs, last year's sales reports and the business team.

## Example: an online shop

| Action | Share of requests | Why it matters |
|---|---|---|
| Browse products | 60% | Most common |
| Search | 30% | Heavy work for the database |
| Add to cart | 8% | Saves data |
| Pay | 2% | Rare, but the most important |

Do not leave out the 2%. It is small in traffic but it is where the money comes in.

## Virtual users, think time and ramp-up

![Timeline of three virtual users with waiting time, think time and ramp-up](images/virtual-user-timeline.png)

- **Virtual user:** a pretend user created by the testing tool.
- **Think time:** the pause while a person reads or types. Without it, one virtual user sends requests non-stop and creates far more load than one real person.
- **Ramp-up:** letting users join gradually, so you can see *at which point* the system becomes slow.

## How many users do I need?

There is a simple rule called **Little's Law**. In shop language:

> People inside = people arriving per minute × minutes each person stays

If 10 people enter per minute and each stays 6 minutes, about 60 people are inside.

**Worked example, from business numbers to a test:**

| Step | Calculation | Result |
|---|---|---|
| Visits per day | given by the business | 36,000 |
| Visits in the busiest hour (20% of the day) | 36,000 × 0.20 | 7,200 |
| New visits per second | 7,200 ÷ 3,600 | 2 |
| Each visit lasts 5 minutes (300 seconds) | 2 × 300 | **600 users at the same time** |
| Each visit opens 10 pages | 2 × 10 | **20 pages per second** |

So "36,000 visits per day" does *not* mean 36,000 users at the same time. It means a test with about 600.

You can use the same rule to check your test:

> Requests per second = virtual users ÷ (response time + think time)

500 users ÷ (0.5 s + 9.5 s) = 50 requests per second. If your tool reports something very different, look at the script first.

## Open and closed workloads

| | Closed | Open |
|---|---|---|
| How it works | A fixed number of users. Each one waits for a reply before sending the next request. | New users keep arriving, no matter how slow the system is. |
| Everyday example | 50 employees using an office system | Visitors to a public website |
| When the system slows down | Fewer requests are sent, so the pressure **drops** | Requests keep coming, so the pressure **stays** |

![Chart: when the system slows, closed load drops while open load stays the same](images/open-vs-closed.png)

**Why this matters:** many tools use the closed style by default. If you use it to test a public website, the test becomes gentler exactly when the system is struggling, so the result looks better than real life. Read more in the [k6 documentation](https://grafana.com/docs/k6/latest/using-k6/scenarios/concepts/open-vs-closed/).

## Real-world incidents

### Ticketmaster and Taylor Swift tickets (2022)

- **What happened:** Ticketmaster used a registration system to control who could buy early tickets for the Eras Tour. More than 3.5 million people registered. The site still struggled, many fans had a bad experience, and the public sale was cancelled.
- **Why:** Ticketmaster said a "staggering number of bot attacks", plus fans *without* invitation codes, produced **3.5 billion requests**, which was 4 times its previous peak.
- **Lesson:** The visitors you invite are not the only visitors you get. Include uninvited users, bots and people who keep pressing refresh in your model.
- **Source:** [Ticketmaster](https://business.ticketmaster.com/press-release/taylor-swift-the-eras-tour-onsale-explained/), [NBC News](https://www.nbcnews.com/pop-culture/pop-culture-news/ticketmaster-cancels-public-sale-taylor-swift-tour-citing-high-demand-rcna57758)

### Slack on the first working day of the year (2021)

- **What happened:** Slack went down on 4 January 2021, just as people in the Americas returned to work after the holidays.
- **Why:** Slack went from its quietest time of the year to one of its biggest days almost overnight. Users who had been away also needed to download **more data than usual** on their first connection. Part of the cloud network could not grow fast enough and began losing data.
- **Lesson:** "The same number of users" does not always mean "the same load". What people do after a holiday, a restart or an outage can be much heavier than on a normal day.
- **Source:** [Slack Engineering](https://slack.engineering/slacks-outage-on-january-4th-2021/)

## Check yourself

1. A site gets 5 new visitors per second, and each stays for 2 minutes. How many are there at the same time?
2. Your test has 200 users and no think time. What is wrong with that?

<details>
<summary>Show answers</summary>

1. 5 × 120 seconds = 600 users.
2. Each virtual user sends requests without any pause, so 200 of them create much more load than 200 real people. The result does not tell you how many real users you can support.

</details>
