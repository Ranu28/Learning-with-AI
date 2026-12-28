# 6. The performance testing process

> **In one line:** Set a goal, copy real behaviour, measure, fix one thing, and measure again.

Previous: [Goals, SLI, SLO and SLA](05-goals-sli-slo-sla.md) | [Terminology](../Terminology.md) | Next: [Bottlenecks and reading results](07-bottlenecks-and-results.md)

![Eight steps from setting goals to fixing and retesting](images/testing-process.png)

## The eight steps

### Step 1. Set goals

Agree with the business on what "fast enough" means. Use the five-part goal from [topic 5](05-goals-sli-slo-sla.md).

### Step 2. Model the users

Decide who does what, how often, and how many people there are at the busiest time. See [topic 4](04-workload-modelling.md).

### Step 3. Prepare

| Prepare | What to check |
|---|---|
| **Environment** | As close to production (the live system) as possible: same settings, similar servers |
| **Test data** | Realistic amount and variety. A database with 100 rows is not like one with 10 million. |
| **Monitoring** | You can see CPU, memory, database and errors *during* the test |
| **Permission** | Everyone affected knows about the test, including outside services you call |

> **Important:** Only test systems you own or have clear permission to test. A load test on someone else's site can look like an attack, and may be illegal.

### Step 4. Write scripts

Teach the tool to behave like a user: open a page, pause, search, pause, pay. Use different accounts and products. If every virtual user searches for the same item, the system may answer from its memory (cache) and look faster than it really is.

Popular tools:

| Tool | How you write tests |
|---|---|
| Apache JMeter | Mostly by clicking in a window |
| Grafana k6 | JavaScript |
| Gatling | Java, Kotlin, Scala or JavaScript |
| Locust | Python |

### Step 5. Run a smoke test

Use 1 or 2 users for a few minutes. Check that the pages returned are the *right* pages, not error pages.

### Step 6. Run the real test

Increase users slowly, hold the load steady, then decrease. Watch the monitoring while it runs. Do not change anything else during the test.

Run the same test more than once. If the results are very different each time, find out why before you trust any of them.

### Step 7. Analyse

Compare the results with the goals and find the slowest part. See [topic 7](07-bottlenecks-and-results.md).

### Step 8. Fix and retest

Change **one thing**, then run the *same* test again. If you change five things and it gets faster, you will not know which one helped, or whether one of them made it worse.

Keep the results as your **baseline**, so that you can compare the next release with it.

## A simple report

Managers rarely read graphs. Start with the answer:

```text
Result:        FAILED. Checkout is too slow at peak load.
Goal:          95% of checkouts within 2 seconds, 600 users
Measured:      95% within 4.8 seconds, 0.3% errors
Reason:        The order search in the database reads the whole table
What to do:    Add an index, then run the same test again
Risk if not:   Slow or failed payments on busy days
```

(These are example numbers.)

## Real-world scenarios

### Shopify starts in April for a sale in November (2025)

- **What they did:** Shopify ran five full-size tests between April and October. The first two compared performance with the previous year. The next three increased traffic to the forecast for the new year. Their tool copies real behaviour such as browsing, adding to the cart and checking out, and sends traffic from three cloud regions in the US and Europe.
- **What they gained:** They found errors, checkout queues and routing problems, with months left to fix them.
- **Lesson:** Performance testing is a repeated cycle, not one big test at the end.
- **Source:** [Shopify Engineering](https://shopify.engineering/bfcm-readiness-2025)

### HealthCare.gov tests the night before (2013)

- **What happened:** The [HealthCare.gov launch](03-types-of-performance-tests.md#healthcaregov-launch-2013) shows the opposite. Performance tests were still running the night before the opening, and the team was still changing the configuration.
- **Lesson:** The test did its job and gave a clear warning. But a warning one day before launch leaves no time for steps 7 and 8. Plan time for *fixing*, not only for testing.
- **Source:** [House Oversight Committee](https://oversight.house.gov/release/aca-testing-bulletin-healthcare-gov-handle-1100-users-day-launch/)

## Check yourself

1. Why should you change only one thing between two tests?
2. Your test environment has an almost empty database. Why is that a problem?

<details>
<summary>Show answers</summary>

1. So you know exactly what caused the difference.
2. Searching a small table is always fast. The same search may be very slow with the real amount of data, so the test hides the problem.

</details>
