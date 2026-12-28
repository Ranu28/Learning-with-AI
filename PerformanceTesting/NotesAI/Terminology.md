# Terminology

Short, simple meanings in alphabetical order. Press `Ctrl+F` to search, or jump to a letter:

[A](#a) | [B](#b) | [C](#c) | [D](#d) | [E](#e) | [G](#g) | [H](#h) | [I](#i) | [K](#k) | [L](#l) | [M](#m) | [N](#n) | [O](#o) | [P](#p) | [Q](#q) | [R](#r) | [S](#s) | [T](#t) | [U](#u) | [V](#v) | [W](#w)

[Home](README.md)

## Learn these ten first

| Term | Simple meaning |
|---|---|
| **Response time** | How long the user waits for the full reply |
| **Throughput** | How much work is finished per second |
| **Concurrent users** | People using the system at the same time |
| **Error rate** | Percentage of requests that fail |
| **Percentile (p95, p99)** | The time that 95% or 99% of requests stayed within |
| **Virtual user** | A pretend user created by the testing tool |
| **Think time** | The pause while a person reads or types |
| **Ramp-up** | Adding users gradually |
| **Bottleneck** | The slowest part, which limits everything else |
| **Baseline** | Saved results that you compare later results with |

## A

| Term | Simple meaning | Learn more |
|---|---|---|
| **API** | A way for programs to talk to each other | |
| **Arrival rate** | How many new users or requests come in per second | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Auto-scaling** | Adding or removing servers automatically when the load changes | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#spike-testing>) |
| **Availability** | The share of time a service is working, such as 99.9% | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **Average** | All values added together and divided by how many there are. Hides extreme values. | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |

## B

| Term | Simple meaning | Learn more |
|---|---|---|
| **Baseline** | Saved results that you compare later results with | [Topic 6](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Bottleneck** | The slowest part, which limits the whole system | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Breakpoint test** | Adding load until the system fails, to find its exact limit | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#breakpoint-testing>) |

## C

| Term | Simple meaning | Learn more |
|---|---|---|
| **Cache** | A fast store for recently used data, so the work is not repeated | |
| **Capacity** | The most load a system can handle and still meet its goals | [Topic 1](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md>) |
| **Cascading failure** | One part fails and causes others to fail, like dominoes | |
| **Check** | A small test of one answer, such as "the page shows the price". k6 counts how many checks pass. | [Topic 11](<2. First Tests with k6/11-smoke-test.md>) |
| **CI (continuous integration)** | A service that runs your tests automatically after every change | [Topic 16](<2. First Tests with k6/16-run-automatically.md>) |
| **Closed workload** | A fixed number of users, each waiting for a reply before sending the next request | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Cold cache** | An empty cache, for example after a restart. The first requests are slower. | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md#slack-on-the-first-working-day-of-the-year-2021>) |
| **Concurrent users** | People using the system at the same time | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Connection pool** | A limited set of ready-to-use database connections shared by all requests. When all are in use, others wait. | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Coordinated omission** | A measuring mistake: when the system is slow, the tool sends fewer requests, so the worst waits are never recorded | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Correlation** | Taking a value from one answer, such as a link or an order number, and using it in the next request | [Topic 12](<2. First Tests with k6/12-realistic-users.md>) |
| **CPU** | The part of a computer that does the calculating | |

## D

| Term | Simple meaning | Learn more |
|---|---|---|
| **DNS** | The internet's phone book. It turns names into addresses that computers use. | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Downtime** | Time when the service is not working | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **Dropped iteration** | A visit that k6 wanted to start but could not, because no virtual user was free | [Topic 15](<2. First Tests with k6/15-find-the-limit.md>) |

## E

| Term | Simple meaning | Learn more |
|---|---|---|
| **Endurance test** | Another name for a soak test | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#soak-testing-endurance-testing>) |
| **Environment** | The complete setup where software runs: servers, settings and data | [Topic 6](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Error rate** | Percentage of requests that fail | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Executor** | The k6 setting that decides how the load is created, such as a fixed number of users, or a fixed number of new visits per second | [Topic 15](<2. First Tests with k6/15-find-the-limit.md>) |
| **Exit code** | A number that a program leaves behind when it stops. 0 means that everything is fine. | [Topic 16](<2. First Tests with k6/16-run-automatically.md>) |

## G

| Term | Simple meaning | Learn more |
|---|---|---|
| **Game day** | A planned rehearsal of a big event or failure | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#a-good-example-hotstar-live-cricket-2019>) |
| **GitHub Actions** | The CI service of GitHub. It runs the steps of a workflow file on a fresh computer. | [Topic 16](<2. First Tests with k6/16-run-automatically.md>) |
| **Graceful degradation** | Turning off less important features so the important ones keep working | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#a-good-example-hotstar-live-cricket-2019>) |

## H

| Term | Simple meaning | Learn more |
|---|---|---|
| **Headroom** | Spare capacity kept for surprises | [Topic 15](<2. First Tests with k6/15-find-the-limit.md>) |
| **Horizontal scaling** | Adding more machines (scale out) | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#scalability-testing>) |

## I

| Term | Simple meaning | Learn more |
|---|---|---|
| **Index (database)** | Like the index of a book. It finds data without reading everything. | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Iteration** | One complete run of a test script by one virtual user | [Topic 10](<2. First Tests with k6/10-first-script.md>) |

## K

| Term | Simple meaning | Learn more |
|---|---|---|
| **k6** | A free tool that plays the part of many users. You write its tests in JavaScript. | [Topic 9](<2. First Tests with k6/09-get-ready.md>) |
| **Knee** | The point where response time starts to rise quickly | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |

## L

| Term | Simple meaning | Learn more |
|---|---|---|
| **Latency** | Waiting time until the first piece of the reply arrives. Some tools define it differently. | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Little's Law** | People inside = arrival rate × time each person stays | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Load** | The amount of work the system is asked to do | |
| **Load balancer** | Shares incoming requests between several servers | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Load generator** | The machine or tool that creates the pretend users | [Topic 8](<1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md>) |
| **Load test** | Testing with the expected normal and peak number of users | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#load-testing>) |
| **localhost** | A name that always means "this computer" | [Topic 9](<2. First Tests with k6/09-get-ready.md>) |

## M

| Term | Simple meaning | Learn more |
|---|---|---|
| **Median** | The middle value. The same as p50. | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Memory leak** | A program keeps taking memory and never gives it back | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#soak-testing-endurance-testing>) |
| **Metric** | Something you measure as a number | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Millisecond (ms)** | One thousandth of a second | |
| **Monitoring** | Watching the health of a system while it runs | [Topic 6](<1. Fundamentals of Performance Testing/06-testing-process.md>) |

## N

| Term | Simple meaning | Learn more |
|---|---|---|
| **Node.js** | A program that runs JavaScript outside the browser. The practice shop needs it. | [Topic 9](<2. First Tests with k6/09-get-ready.md>) |
| **Non-functional requirement (NFR)** | A rule about *how well* a system works, such as speed or security, not *what* it does | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |

## O

| Term | Simple meaning | Learn more |
|---|---|---|
| **Open workload** | New users keep arriving, no matter how slow the system is | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Outage** | A period when a service is down | |

## P

| Term | Simple meaning | Learn more |
|---|---|---|
| **p50, p95, p99** | The time that 50%, 95% or 99% of requests stayed within | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Pacing** | A fixed time between the start of one iteration and the start of the next, used to control the load | |
| **Peak load** | The busiest level you expect | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#load-testing>) |
| **Percentile** | See p50, p95, p99 | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Postmortem** | A written explanation of what went wrong and how to prevent it | |
| **Production** | The live system that real users use | [Topic 6](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Profiling** | Measuring which parts of the code use the most time or memory | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |

## Q

| Term | Simple meaning | Learn more |
|---|---|---|
| **Query** | A question sent to a database | |
| **Queue** | Requests waiting for their turn | [Topic 1](<1. Fundamentals of Performance Testing/01-what-is-performance-testing.md>) |

## R

| Term | Simple meaning | Learn more |
|---|---|---|
| **Ramp-down** | Removing users gradually at the end of a test | [Topic 13](<2. First Tests with k6/13-load-test.md>) |
| **Ramp-up** | Adding users gradually at the start of a test | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Regression** | Something that was fine before and became worse after a change | [Topic 16](<2. First Tests with k6/16-run-automatically.md>) |
| **Release** | A new version of a system that is given to its users | [Topic 16](<2. First Tests with k6/16-run-automatically.md>) |
| **Request** | One message asking a system to do something | |
| **Resource usage** | How much CPU, memory, disk and network is being used | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Response time** | Time from sending the request until the full reply arrives | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **RPS** | Requests per second. A way to measure throughput. | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |

## S

| Term | Simple meaning | Learn more |
|---|---|---|
| **Saturation** | A resource is completely full, so new work must wait | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md>) |
| **Scalability** | The ability to handle more load by adding resources | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#scalability-testing>) |
| **Script** | The file that tells each virtual user what to do | [Topic 10](<2. First Tests with k6/10-first-script.md>) |
| **Server** | A computer that answers requests | |
| **SLA** | A promise to customers, with a penalty if it is broken | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **SLI** | The value you actually measured | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **SLO** | The target you set for yourself | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |
| **Smoke test** | A very small test to check that everything basically works | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#smoke-testing>) |
| **Soak test** | Normal load for many hours, to find slow-growing problems | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#soak-testing-endurance-testing>) |
| **Spike test** | A sudden, very large jump in users | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#spike-testing>) |
| **Stage** | One part of a load test, such as "go up to 60 users in 30 seconds" | [Topic 13](<2. First Tests with k6/13-load-test.md>) |
| **Status code** | A number at the start of every answer: 200 is OK, 404 is not found, 503 is too busy | [Topic 11](<2. First Tests with k6/11-smoke-test.md>) |
| **Steady state** | The part of a test where the load is constant. Measure here. | [Topic 6](<1. Fundamentals of Performance Testing/06-testing-process.md>) |
| **Stress test** | Load above the expected peak, to see how the system behaves | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#stress-testing>) |

## T

| Term | Simple meaning | Learn more |
|---|---|---|
| **Tag** | A label on a request, so that the results can be grouped by page | [Topic 12](<2. First Tests with k6/12-realistic-users.md>) |
| **Tail latency** | The slowest few requests, such as those beyond p99 | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Terminal** | A window where you type commands | [Topic 9](<2. First Tests with k6/09-get-ready.md>) |
| **Test data** | The words, products and accounts that the virtual users work with | [Topic 12](<2. First Tests with k6/12-realistic-users.md>) |
| **Think time** | The pause while a person reads or types | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Thread** | One worker inside a program. More threads can do more things at once, up to a limit. | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#aws-kinesis-outage-2020>) |
| **Threshold** | A pass or fail limit set in the test tool | [Topic 11](<2. First Tests with k6/11-smoke-test.md>) |
| **Throughput** | How much work is finished per second | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |
| **Thundering herd** | A huge number of requests rushing in at the same moment | [Topic 7](<1. Fundamentals of Performance Testing/07-bottlenecks-and-results.md#robinhood-and-the-thundering-herd-2020>) |
| **Timeout** | Giving up after waiting too long | |
| **Transaction** | A group of steps measured together, such as "log in" or "check out" | |
| **TTFB** | Time to first byte. The wait until the first piece of the reply arrives. | [Topic 2](<1. Fundamentals of Performance Testing/02-key-metrics.md>) |

## U

| Term | Simple meaning | Learn more |
|---|---|---|
| **Uptime** | Time when the service is working | [Topic 5](<1. Fundamentals of Performance Testing/05-goals-sli-slo-sla.md>) |

## V

| Term | Simple meaning | Learn more |
|---|---|---|
| **Vertical scaling** | Using a bigger machine (scale up) | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#scalability-testing>) |
| **Virtual user (VU)** | A pretend user created by the testing tool | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
| **Volume test** | Testing with a very large amount of data | [Topic 3](<1. Fundamentals of Performance Testing/03-types-of-performance-tests.md#volume-testing>) |

## W

| Term | Simple meaning | Learn more |
|---|---|---|
| **Warm-up** | A short period at the start that lets caches fill before you measure | |
| **Web dashboard** | A page with live charts of a running k6 test | [Topic 14](<2. First Tests with k6/14-read-the-results.md>) |
| **Workflow** | A file with the steps that a CI service should run | [Topic 16](<2. First Tests with k6/16-run-automatically.md>) |
| **Workload model** | A description of who uses the system, what they do and how often | [Topic 4](<1. Fundamentals of Performance Testing/04-workload-modelling.md>) |
