# 3. Types of performance tests

> **In one line:** Each test type is a different question. You choose the type by asking, "What am I worried about?"

Previous: [Key metrics](02-key-metrics.md) | [Terminology](../Terminology.md) | Next: [Workload modelling](04-workload-modelling.md)

![Eight small charts showing the load shape of each test type](images/test-types.png)

## Quick comparison

| Type | Question | Users | Duration |
|---|---|---|---|
| [Smoke](#smoke-testing) | Does it work at all? | 1 to 2 | 1 to 5 minutes |
| [Load](#load-testing) | Can it handle a normal busy day? | Expected normal and peak | 5 to 60 minutes |
| [Stress](#stress-testing) | What happens above the peak? | More than expected | 5 to 60 minutes |
| [Spike](#spike-testing) | Can it survive a sudden rush? | Very high, very suddenly | A few minutes |
| [Soak](#soak-testing-endurance-testing) | Is it still healthy hours later? | Normal | Hours or days |
| [Volume](#volume-testing) | Can it cope with much more data? | Normal | Depends on the data |
| [Scalability](#scalability-testing) | Do more servers serve more users? | Increasing in steps | Depends on the steps |
| [Breakpoint](#breakpoint-testing) | Where exactly does it break? | Increasing until it fails | Until it breaks |

These durations are common starting points, not strict rules. Names also differ between teams, so ask what people mean when they say "stress test". Based partly on the [Grafana k6 test type guide](https://grafana.com/docs/k6/latest/testing-guides/test-types/).

---

## Smoke testing

**Everyday example:** Starting the car and checking the dashboard before a long trip.

**Purpose**
- Check that the test scripts run without errors.
- Check that the system works under very small load.
- Collect first numbers to compare with later (a baseline).
- Catch obvious problems before spending time and money on bigger tests.

**Characteristics**
- **Users:** 1 to 2
- **Duration:** 1 to 5 minutes
- **Load pattern:** small and constant
- **When to run:** after each deployment and before every bigger test

### Cloudflare outage (2019)

- **What happened:** Websites that use Cloudflare showed errors all over the world for 27 minutes.
- **Why:** A new security rule contained a badly written text-matching pattern. It used so much CPU that the servers had nothing left for real traffic. The rule had passed its tests, but Cloudflare explained that the tests "didn't have a way of identifying excessive CPU consumption". The rule was also released everywhere at once.
- **Lesson:** Even a small, quick test should look at CPU and response time, not only at "correct or not correct". Cloudflare added performance checks to its tests afterwards.
- **Source:** [Cloudflare blog](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)

---

## Load testing

**Everyday example:** Checking that a restaurant can handle a normal Friday night with every table full.

**Purpose**
- Confirm the system meets its speed goals at **expected normal and peak** load.
- See how it behaves when many people use it at the same time.
- Find slow parts before users do.
- Check that a new release is not slower than the previous one.

**Characteristics**
- **Users:** the number you expect on normal and busy days
- **Duration:** 5 to 60 minutes
- **Load pattern:** increase step by step, hold steady, then decrease
- **When to run:** before releases and regularly after that

### HealthCare.gov launch (2013)

- **What happened:** The United States opened a national website for buying health insurance. It had serious problems from the first day. Only **six people** managed to enrol on day one, and 248 by the end of day two.
- **Why:** Officials expected about 60,000 people at the same time, and about 250,000 came. But the day *before* launch, a test of a key part of the site could only reach **1,100 users** before it became too slow. A later government review also found weak leadership and data records that were far larger than they needed to be.
- **Lesson:** The visitor numbers were not the only problem. The test result was far below even the *expected* load, and it arrived too late to act on. Load test early enough to fix what you find.
- **Source:** [House Oversight Committee](https://oversight.house.gov/release/aca-testing-bulletin-healthcare-gov-handle-1100-users-day-launch/), [ABC News](https://abcnews.go.com/blogs/politics/2013/10/memo-reveals-only-6-people-signed-up-for-obamacare-on-first-day), [Inspector General review](https://oig.hhs.gov/documents/evaluation/2981/OEI-06-14-00350-Complete%20Report.pdf)

---

## Stress testing

**Everyday example:** Loading a shelf with more than its rated weight to see whether it bends slowly or collapses at once.

**Purpose**
- See what happens **above** the expected peak.
- Check whether it fails gently (slower, clear messages) or badly (crashes, lost data).
- Check whether it recovers by itself when the load drops.

**Characteristics**
- **Users:** above the expected peak
- **Duration:** 5 to 60 minutes
- **Load pattern:** increase in steps past the peak, then decrease and watch the recovery
- **When to run:** before big events, or when growth is hard to predict

### Pokémon GO launch (2016)

- **What happened:** The team planned for a certain amount of traffic and prepared a worst case of about 5 times that amount. Real traffic reached **50 times** the original target. Within 15 minutes of the first launch, it was already far above expectations.
- **Why:** The game became popular much faster than anyone predicted. Google engineers worked with the game's team to add a lot of extra capacity.
- **Lesson:** Your "worst case" is only a guess. A stress test tells you what will happen if the guess is wrong.
- **Source:** [Google Cloud blog](https://cloud.google.com/blog/products/containers-kubernetes/bringing-pokemon-go-to-life-on-google-cloud)

---

## Spike testing

**Everyday example:** A quiet café when three tour buses stop outside at the same moment.

**Purpose**
- Check whether the system survives a sudden, very large rush.
- Check whether automatic scaling reacts quickly enough.
- Check that everything returns to normal afterwards.

**Characteristics**
- **Users:** a jump from low to very high within seconds or minutes
- **Duration:** a few minutes
- **Load pattern:** quiet, sudden jump, quiet again
- **When to run:** before ticket sales, TV adverts, exam results, flash sales or live sport

**Why spikes are special:** new servers need time to start. If the rush arrives faster than servers can start, users see errors (the red area).

![Two charts: scaling after the rush starts causes failures, adding servers before the rush does not](images/spike-vs-autoscaling.gif)

### Coinbase Super Bowl advert (2022)

- **What happened:** Coinbase showed a TV advert with only a moving QR code. The site reportedly received about **20 million hits in one minute** and went down. Reports put the disruption at up to an hour.
- **Why:** Millions of viewers scanned the same code at the same moment. The rush did not build up slowly.
- **Lesson:** When marketing plans a big moment, the performance team needs to know about it and run a spike test first.
- **Source:** [Nasdaq](https://www.nasdaq.com/articles/coinbases-super-bowl-ad-was-so-successful-that-it-crashed-the-platform)

### A good example: Hotstar live cricket (2019)

- **What happened:** Hotstar streamed the India and New Zealand World Cup match to **25.3 million people at the same time**.
- **How they did it:** They added servers *before* the match instead of relying on automatic scaling. New servers could not start fast enough, and sometimes the cloud provider did not have enough of the needed servers available. They practised with "game days", which are full rehearsals with simulated traffic. They also had a "panic mode" that turns off less important features so the video keeps playing.
- **Lesson:** If you know when the rush is coming, prepare before it and rehearse.
- **Source:** [Hotstar slides, AWS re:Invent 2019](https://d1.awsstatic.com/events/reinvent/2019/Scaling_Hotstar.com_for_25_million_concurrent_viewers_CMY302.pdf), [summary by Anurag Wagh](https://anuragwagh.com/blog/hotstar-ipl-25-million-concurrent-viewers-engineering)

---

## Soak testing (endurance testing)

**Everyday example:** A tap that drips slowly. After one minute the sink looks fine. After two days the floor is wet.

**Purpose**
- Find problems that only appear after a long time.
- Find memory leaks, full disks, growing log files and connections that are never closed.
- Check that speed stays the same after many hours.

**Characteristics**
- **Users:** normal load
- **Duration:** hours or days
- **Load pattern:** constant
- **When to run:** before major releases, and for systems that rarely restart

In this example, the program loses 50 MB of memory every hour. A one-hour test looks fine, but the program crashes after 40 hours.

![Chart of memory slowly rising until a crash after 40 hours](images/soak-memory-leak.png)

### Boeing 787 and the 248-day limit (2015)

- **What happened:** The US aviation authority ordered airlines to regularly switch off the electrical power on Boeing 787 aircraft.
- **Why:** A counter inside the software that controls the generators would run out of space after **248 days** of continuous power. All the main generator controllers could then shut down together, and the aircraft could lose its AC electrical power, even during a flight.
- **Lesson:** Some problems depend on *time*, not on the number of users. Ask, "What happens if nobody ever restarts this?"
- **Source:** [US Federal Register](https://www.federalregister.gov/documents/2015/05/01/2015-10066/airworthiness-directives-the-boeing-company-airplanes)

### Patriot missile system (1991)

- **What happened:** A Patriot air defence system in Dhahran, Saudi Arabia, failed to track an incoming missile. 28 American soldiers were killed.
- **Why:** A tiny error in how the software calculated time grew larger the longer the system ran. It had been running for more than **100 hours**, so the system was looking in the wrong part of the sky. Problems had already been noticed after 8 hours of running. The corrected software arrived one day after the attack.
- **Lesson:** Small errors add up. Test for at least as long as the system will really run.
- **Source:** [US Government Accountability Office report](https://www.gao.gov/pdf/product/215614)

---

## Volume testing

**Everyday example:** Finding one paper in a folder of 20 is easy. Finding it in a room of 2 million is not.

**Purpose**
- Check behaviour with a very large amount of **data**, not users.
- Find slow searches, size limits and storage problems.

**Characteristics**
- **Users:** normal load
- **Data:** the amount you expect to have in one, two or more years
- **When to run:** before importing large data sets, and when data grows quickly

### Missing COVID-19 results in England (2020)

- **What happened:** **15,841** positive test results were left out of the daily figures, and passing them on for contact tracing was delayed.
- **Why:** The official statement said some files were larger than the maximum size the loading process could handle. The BBC reported that an old Excel file format was used, which holds only about 65,000 rows.
- **Lesson:** Find the size limits of every step, and make sure the system reports an error loudly when a limit is reached.
- **Source:** [UK Government statement](https://www.gov.uk/government/news/phe-statement-on-delayed-reporting-of-covid-19-cases), [Digital Health, including the BBC's findings](https://www.digitalhealth.net/2020/10/how-using-excel-may-have-caused-thousands-of-unreported-covid-cases/)

### Basecamp runs out of numbers (2018)

- **What happened:** For almost five hours, Basecamp users could read their projects but could not add or change anything.
- **Why:** Every activity gets a number in the database. The column could only count up to **2,147,483,647**, and Basecamp reached that number.
- **Lesson:** Nothing was wrong with the number of users. The *data* had grown past a hidden limit. Test with future data sizes, and set alerts before limits are reached.
- **Source:** [Basecamp's own explanation](https://signalvnoise.com/svn3/postmortem-on-the-read-only-outage-of-basecamp-on-november-9th-2018/)

---

## Scalability testing

**Everyday example:** Opening a second checkout should serve about twice as many customers. If both cashiers share one card machine, it will not.

**Purpose**
- Check whether adding servers really adds capacity.
- Find the point where adding more no longer helps.
- Plan costs for future growth.

**Characteristics**
- **Users and servers:** both increase in steps
- **Load pattern:** add load, measure, add servers, measure again
- **When to run:** before growth, or when planning a budget

Two ways to scale:

- **Vertical scaling (scale up):** use a bigger machine.
- **Horizontal scaling (scale out):** use more machines.

### AWS Kinesis outage (2020)

- **What happened:** Kinesis, an Amazon cloud service that other services depend on, failed in one large region. It was fully back to normal only at 10:23 PM Pacific time that night.
- **Why:** Engineers **added** servers. Each server had to keep a connection thread open to *every other* server, so adding servers gave all of them more work. All the servers went over a limit in the operating system.
- **Lesson:** More servers can make things worse. Test the *act of scaling*, not only the final size. As a first fix, Amazon moved to **fewer, larger** servers.
- **Source:** [AWS summary](https://aws.amazon.com/message/11201/)

---

## Breakpoint testing

**Everyday example:** Adding one book at a time to a bag until the handle breaks, so you know the real limit.

**Purpose**
- Find the exact maximum capacity.
- Find out *which part* fails first.
- Decide when to send warnings or add servers.

**Characteristics**
- **Users:** increase slowly until the system fails or misses its goals
- **Duration:** as long as needed
- **When to run:** occasionally, and only where failure is safe

**Stress or breakpoint?** A stress test asks, "How does it behave above the peak?" A breakpoint test asks, "What is the exact number where it stops working?"

### A good example: Shopify and Black Friday (2025)

- **What happened:** Shopify ran five very large tests between April and October to prepare for the Black Friday weekend. It slowly increased traffic to find its breaking points. The last test reached **200 million requests per minute**.
- **What they found:** In the first two tests, important operations returned errors and checkout queues built up. The fourth test hit limits that triggered an unplanned switch to backup systems.
- **Lesson:** Those failures were a success, because they happened months early, during a test, and not on Black Friday.
- **Source:** [Shopify Engineering](https://shopify.engineering/bfcm-readiness-2025)

---

## In which order should I run them?

1. **Smoke**: always first.
2. **Load**: does it meet the goals on a normal busy day?
3. **Stress** and **spike**: what if it is busier than expected?
4. **Soak**: does it last?
5. **Volume, scalability and breakpoint**: when you plan for growth.

If the load test fails, fix that first. A stress test on a system that cannot handle a normal day tells you very little.

## Check yourself

Which test type fits best?

1. A university publishes exam results at exactly 10:00.
2. An app gets slower each day until someone restarts it.
3. A company will import 10 years of old customer records.
4. You have just changed one line in your test script.

<details>
<summary>Show answers</summary>

1. Spike test. Everyone arrives at the same moment.
2. Soak test. It could be a memory leak.
3. Volume test. The amount of data changes, not the number of users.
4. Smoke test. Check that the script still works before a bigger test.

</details>
