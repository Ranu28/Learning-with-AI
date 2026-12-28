# 8. Common mistakes and checklist

> **In one line:** Most bad performance tests fail because they were unrealistic, not because the tool was wrong.

Previous: [Bottlenecks and reading results](07-bottlenecks-and-results.md) | [Terminology](../Terminology.md) | Next: [Get ready: k6 and the practice shop](<../2. First Tests with k6/09-get-ready.md>)

## Mistakes beginners often make

| Mistake | Why it is a problem | Do this instead |
|---|---|---|
| Testing without a goal | Nobody can say if it passed | Write a clear goal first ([topic 5](05-goals-sli-slo-sla.md)) |
| Reporting only the average | It hides the slowest users | Report p95 and p99 ([topic 2](02-key-metrics.md)) |
| No think time | Virtual users act like robots | Add realistic pauses ([topic 4](04-workload-modelling.md)) |
| Every user does the same thing with the same data | The cache answers, so results look too good | Use varied accounts, products and searches |
| A tiny test database | Searches are fast only because there is little data | Use a realistic amount of data |
| Ignoring errors | Error pages are fast and make the speed look good | Check the error rate and the page content |
| The testing computer is overloaded | You measure your own laptop, not the system | Watch the CPU and network of the testing machine too |
| Starting with a huge test | If it fails, you do not know why | Smoke test first, then increase slowly |
| Changing many things at once | You cannot tell what helped | One change, then retest |
| Testing once, just before launch | There is no time to fix anything | Test early and repeat |
| Testing without permission | It can harm others and may be illegal | Get written approval first |

## Real-world incidents

### Disney+ launch day (2019)

- **What happened:** Many users could not connect when Disney+ launched. It gained 10 million sign-ups by the next day.
- **Why:** The first explanation was that demand was higher than expected. A week later, a Disney executive said the problem was in how **part of the app had been designed**, not a shortage of cloud capacity, and that they would rewrite it.
- **Lesson:** "Too many users" is often only what *reveals* a design problem. Look for the real cause before buying more servers.
- **Source:** [CNBC](https://www.cnbc.com/2019/11/20/disney-exec-explains-why-disney-plus-crashed-on-its-first-day.html), [USA Today](https://www.usatoday.com/story/tech/2019/11/21/disney-plus-error-blamed-on-coding-problems/4263783002/)

### Slack loses its own dashboards (2021)

- **What happened:** During the [January 2021 outage](04-workload-modelling.md#slack-on-the-first-working-day-of-the-year-2021), Slack's engineers also lost the dashboards they needed to find the problem.
- **Why:** The dashboards depended on the *same* network that was failing. Also, the service that sets up new servers had been load tested before, but this event was **bigger than those tests**.
- **Lesson:** Keep monitoring separate from the system it watches, and repeat your tests as the system grows. An old test result does not cover today's size.
- **Source:** [Slack Engineering](https://slack.engineering/slacks-outage-on-january-4th-2021/)

## Checklist

You can copy this for each test.

**Before**
- [ ] The goal is written down: action, time, percentage, load, allowed errors
- [ ] User behaviour is based on real data
- [ ] The environment and the amount of data are close to production
- [ ] Monitoring is working
- [ ] Permission is given and affected teams know the time of the test
- [ ] The smoke test passed

**During**
- [ ] Load increases gradually
- [ ] Error rate and response time are being watched
- [ ] The testing machine itself is not overloaded
- [ ] Someone can stop the test quickly if it causes harm

**After**
- [ ] p95, p99, throughput and error rate are recorded
- [ ] Results are compared with the goal and the baseline
- [ ] The bottleneck is identified with evidence
- [ ] One change is made, and the same test is repeated
- [ ] A short report is shared, starting with pass or fail

## Final self-test

If you can answer these without looking, you know the fundamentals.

1. What is the difference between load, stress and spike testing?
2. Why is p95 more useful than the average?
3. What does think time do?
4. Throughput is flat and response time is climbing. What does that tell you?
5. What is the difference between an SLO and an SLA?

<details>
<summary>Show answers</summary>

1. Load tests the expected level. Stress goes above it. A spike jumps up suddenly.
2. The average hides slow requests. p95 shows the time that 95% of requests stayed within.
3. It copies the pauses of real people, so the load is realistic.
4. The system has reached its limit. New requests are only waiting in a queue.
5. An SLO is your own target. An SLA is a promise to customers with a penalty if you miss it.

</details>
