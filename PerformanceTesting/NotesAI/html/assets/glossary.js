window.GLOSSARY = [
 {
  "t": "API",
  "m": "A way for programs to talk to each other",
  "h": "",
  "l": ""
 },
 {
  "t": "Arrival rate",
  "m": "How many new users or requests come in per second",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Auto-scaling",
  "m": "Adding or removing servers automatically when the load changes",
  "h": "03-types-of-performance-tests.html#spike-testing",
  "l": "Topic 3"
 },
 {
  "t": "Availability",
  "m": "The share of time a service is working, such as 99.9%",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "Average",
  "m": "All values added together and divided by how many there are. Hides extreme values.",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Baseline",
  "m": "Saved results that you compare later results with",
  "h": "06-testing-process.html",
  "l": "Topic 6"
 },
 {
  "t": "Bottleneck",
  "m": "The slowest part, which limits the whole system",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Breakpoint test",
  "m": "Adding load until the system fails, to find its exact limit",
  "h": "03-types-of-performance-tests.html#breakpoint-testing",
  "l": "Topic 3"
 },
 {
  "t": "Cache",
  "m": "A fast store for recently used data, so the work is not repeated",
  "h": "",
  "l": ""
 },
 {
  "t": "Capacity",
  "m": "The most load a system can handle and still meet its goals",
  "h": "01-what-is-performance-testing.html",
  "l": "Topic 1"
 },
 {
  "t": "Cascading failure",
  "m": "One part fails and causes others to fail, like dominoes",
  "h": "",
  "l": ""
 },
 {
  "t": "Check",
  "m": "A small test of one answer, such as \"the page shows the price\". k6 counts how many checks pass.",
  "h": "11-smoke-test.html",
  "l": "Topic 11"
 },
 {
  "t": "CI (continuous integration)",
  "m": "A service that runs your tests automatically after every change",
  "h": "16-run-automatically.html",
  "l": "Topic 16"
 },
 {
  "t": "Closed workload",
  "m": "A fixed number of users, each waiting for a reply before sending the next request",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Cold cache",
  "m": "An empty cache, for example after a restart. The first requests are slower.",
  "h": "04-workload-modelling.html#slack-on-the-first-working-day-of-the-year-2021",
  "l": "Topic 4"
 },
 {
  "t": "Concurrent users",
  "m": "People using the system at the same time",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Connection pool",
  "m": "A limited set of ready-to-use database connections shared by all requests. When all are in use, others wait.",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Coordinated omission",
  "m": "A measuring mistake: when the system is slow, the tool sends fewer requests, so the worst waits are never recorded",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Correlation",
  "m": "Taking a value from one answer, such as a link or an order number, and using it in the next request",
  "h": "12-realistic-users.html",
  "l": "Topic 12"
 },
 {
  "t": "CPU",
  "m": "The part of a computer that does the calculating",
  "h": "",
  "l": ""
 },
 {
  "t": "DNS",
  "m": "The internet's phone book. It turns names into addresses that computers use.",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Downtime",
  "m": "Time when the service is not working",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "Dropped iteration",
  "m": "A visit that k6 wanted to start but could not, because no virtual user was free",
  "h": "15-find-the-limit.html",
  "l": "Topic 15"
 },
 {
  "t": "Endurance test",
  "m": "Another name for a soak test",
  "h": "03-types-of-performance-tests.html#soak-testing-endurance-testing",
  "l": "Topic 3"
 },
 {
  "t": "Environment",
  "m": "The complete setup where software runs: servers, settings and data",
  "h": "06-testing-process.html",
  "l": "Topic 6"
 },
 {
  "t": "Error rate",
  "m": "Percentage of requests that fail",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Executor",
  "m": "The k6 setting that decides how the load is created, such as a fixed number of users, or a fixed number of new visits per second",
  "h": "15-find-the-limit.html",
  "l": "Topic 15"
 },
 {
  "t": "Exit code",
  "m": "A number that a program leaves behind when it stops. 0 means that everything is fine.",
  "h": "16-run-automatically.html",
  "l": "Topic 16"
 },
 {
  "t": "Game day",
  "m": "A planned rehearsal of a big event or failure",
  "h": "03-types-of-performance-tests.html#a-good-example-hotstar-live-cricket-2019",
  "l": "Topic 3"
 },
 {
  "t": "GitHub Actions",
  "m": "The CI service of GitHub. It runs the steps of a workflow file on a fresh computer.",
  "h": "16-run-automatically.html",
  "l": "Topic 16"
 },
 {
  "t": "Graceful degradation",
  "m": "Turning off less important features so the important ones keep working",
  "h": "03-types-of-performance-tests.html#a-good-example-hotstar-live-cricket-2019",
  "l": "Topic 3"
 },
 {
  "t": "Headroom",
  "m": "Spare capacity kept for surprises",
  "h": "15-find-the-limit.html",
  "l": "Topic 15"
 },
 {
  "t": "Horizontal scaling",
  "m": "Adding more machines (scale out)",
  "h": "03-types-of-performance-tests.html#scalability-testing",
  "l": "Topic 3"
 },
 {
  "t": "Index (database)",
  "m": "Like the index of a book. It finds data without reading everything.",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Iteration",
  "m": "One complete run of a test script by one virtual user",
  "h": "10-first-script.html",
  "l": "Topic 10"
 },
 {
  "t": "k6",
  "m": "A free tool that plays the part of many users. You write its tests in JavaScript.",
  "h": "09-get-ready.html",
  "l": "Topic 9"
 },
 {
  "t": "Knee",
  "m": "The point where response time starts to rise quickly",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Latency",
  "m": "Waiting time until the first piece of the reply arrives. Some tools define it differently.",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Little's Law",
  "m": "People inside = arrival rate × time each person stays",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Load",
  "m": "The amount of work the system is asked to do",
  "h": "",
  "l": ""
 },
 {
  "t": "Load balancer",
  "m": "Shares incoming requests between several servers",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Load generator",
  "m": "The machine or tool that creates the pretend users",
  "h": "08-common-mistakes-and-checklist.html",
  "l": "Topic 8"
 },
 {
  "t": "Load test",
  "m": "Testing with the expected normal and peak number of users",
  "h": "03-types-of-performance-tests.html#load-testing",
  "l": "Topic 3"
 },
 {
  "t": "localhost",
  "m": "A name that always means \"this computer\"",
  "h": "09-get-ready.html",
  "l": "Topic 9"
 },
 {
  "t": "Median",
  "m": "The middle value. The same as p50.",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Memory leak",
  "m": "A program keeps taking memory and never gives it back",
  "h": "03-types-of-performance-tests.html#soak-testing-endurance-testing",
  "l": "Topic 3"
 },
 {
  "t": "Metric",
  "m": "Something you measure as a number",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Millisecond (ms)",
  "m": "One thousandth of a second",
  "h": "",
  "l": ""
 },
 {
  "t": "Monitoring",
  "m": "Watching the health of a system while it runs",
  "h": "06-testing-process.html",
  "l": "Topic 6"
 },
 {
  "t": "Node.js",
  "m": "A program that runs JavaScript outside the browser. The practice shop needs it.",
  "h": "09-get-ready.html",
  "l": "Topic 9"
 },
 {
  "t": "Non-functional requirement (NFR)",
  "m": "A rule about how well a system works, such as speed or security, not what it does",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "Open workload",
  "m": "New users keep arriving, no matter how slow the system is",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Outage",
  "m": "A period when a service is down",
  "h": "",
  "l": ""
 },
 {
  "t": "p50, p95, p99",
  "m": "The time that 50%, 95% or 99% of requests stayed within",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Pacing",
  "m": "A fixed time between the start of one iteration and the start of the next, used to control the load",
  "h": "",
  "l": ""
 },
 {
  "t": "Peak load",
  "m": "The busiest level you expect",
  "h": "03-types-of-performance-tests.html#load-testing",
  "l": "Topic 3"
 },
 {
  "t": "Percentile",
  "m": "See p50, p95, p99",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Postmortem",
  "m": "A written explanation of what went wrong and how to prevent it",
  "h": "",
  "l": ""
 },
 {
  "t": "Production",
  "m": "The live system that real users use",
  "h": "06-testing-process.html",
  "l": "Topic 6"
 },
 {
  "t": "Profiling",
  "m": "Measuring which parts of the code use the most time or memory",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Query",
  "m": "A question sent to a database",
  "h": "",
  "l": ""
 },
 {
  "t": "Queue",
  "m": "Requests waiting for their turn",
  "h": "01-what-is-performance-testing.html",
  "l": "Topic 1"
 },
 {
  "t": "Ramp-down",
  "m": "Removing users gradually at the end of a test",
  "h": "13-load-test.html",
  "l": "Topic 13"
 },
 {
  "t": "Ramp-up",
  "m": "Adding users gradually at the start of a test",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Regression",
  "m": "Something that was fine before and became worse after a change",
  "h": "16-run-automatically.html",
  "l": "Topic 16"
 },
 {
  "t": "Release",
  "m": "A new version of a system that is given to its users",
  "h": "16-run-automatically.html",
  "l": "Topic 16"
 },
 {
  "t": "Request",
  "m": "One message asking a system to do something",
  "h": "",
  "l": ""
 },
 {
  "t": "Resource usage",
  "m": "How much CPU, memory, disk and network is being used",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Response time",
  "m": "Time from sending the request until the full reply arrives",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "RPS",
  "m": "Requests per second. A way to measure throughput.",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Saturation",
  "m": "A resource is completely full, so new work must wait",
  "h": "07-bottlenecks-and-results.html",
  "l": "Topic 7"
 },
 {
  "t": "Scalability",
  "m": "The ability to handle more load by adding resources",
  "h": "03-types-of-performance-tests.html#scalability-testing",
  "l": "Topic 3"
 },
 {
  "t": "Script",
  "m": "The file that tells each virtual user what to do",
  "h": "10-first-script.html",
  "l": "Topic 10"
 },
 {
  "t": "Server",
  "m": "A computer that answers requests",
  "h": "",
  "l": ""
 },
 {
  "t": "SLA",
  "m": "A promise to customers, with a penalty if it is broken",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "SLI",
  "m": "The value you actually measured",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "SLO",
  "m": "The target you set for yourself",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "Smoke test",
  "m": "A very small test to check that everything basically works",
  "h": "03-types-of-performance-tests.html#smoke-testing",
  "l": "Topic 3"
 },
 {
  "t": "Soak test",
  "m": "Normal load for many hours, to find slow-growing problems",
  "h": "03-types-of-performance-tests.html#soak-testing-endurance-testing",
  "l": "Topic 3"
 },
 {
  "t": "Spike test",
  "m": "A sudden, very large jump in users",
  "h": "03-types-of-performance-tests.html#spike-testing",
  "l": "Topic 3"
 },
 {
  "t": "Stage",
  "m": "One part of a load test, such as \"go up to 60 users in 30 seconds\"",
  "h": "13-load-test.html",
  "l": "Topic 13"
 },
 {
  "t": "Status code",
  "m": "A number at the start of every answer: 200 is OK, 404 is not found, 503 is too busy",
  "h": "11-smoke-test.html",
  "l": "Topic 11"
 },
 {
  "t": "Steady state",
  "m": "The part of a test where the load is constant. Measure here.",
  "h": "06-testing-process.html",
  "l": "Topic 6"
 },
 {
  "t": "Stress test",
  "m": "Load above the expected peak, to see how the system behaves",
  "h": "03-types-of-performance-tests.html#stress-testing",
  "l": "Topic 3"
 },
 {
  "t": "Tag",
  "m": "A label on a request, so that the results can be grouped by page",
  "h": "12-realistic-users.html",
  "l": "Topic 12"
 },
 {
  "t": "Tail latency",
  "m": "The slowest few requests, such as those beyond p99",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Terminal",
  "m": "A window where you type commands",
  "h": "09-get-ready.html",
  "l": "Topic 9"
 },
 {
  "t": "Test data",
  "m": "The words, products and accounts that the virtual users work with",
  "h": "12-realistic-users.html",
  "l": "Topic 12"
 },
 {
  "t": "Think time",
  "m": "The pause while a person reads or types",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Thread",
  "m": "One worker inside a program. More threads can do more things at once, up to a limit.",
  "h": "03-types-of-performance-tests.html#aws-kinesis-outage-2020",
  "l": "Topic 3"
 },
 {
  "t": "Threshold",
  "m": "A pass or fail limit set in the test tool",
  "h": "11-smoke-test.html",
  "l": "Topic 11"
 },
 {
  "t": "Throughput",
  "m": "How much work is finished per second",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Thundering herd",
  "m": "A huge number of requests rushing in at the same moment",
  "h": "07-bottlenecks-and-results.html#robinhood-and-the-thundering-herd-2020",
  "l": "Topic 7"
 },
 {
  "t": "Timeout",
  "m": "Giving up after waiting too long",
  "h": "",
  "l": ""
 },
 {
  "t": "Transaction",
  "m": "A group of steps measured together, such as \"log in\" or \"check out\"",
  "h": "",
  "l": ""
 },
 {
  "t": "TTFB",
  "m": "Time to first byte. The wait until the first piece of the reply arrives.",
  "h": "02-key-metrics.html",
  "l": "Topic 2"
 },
 {
  "t": "Uptime",
  "m": "Time when the service is working",
  "h": "05-goals-sli-slo-sla.html",
  "l": "Topic 5"
 },
 {
  "t": "Vertical scaling",
  "m": "Using a bigger machine (scale up)",
  "h": "03-types-of-performance-tests.html#scalability-testing",
  "l": "Topic 3"
 },
 {
  "t": "Virtual user (VU)",
  "m": "A pretend user created by the testing tool",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 },
 {
  "t": "Volume test",
  "m": "Testing with a very large amount of data",
  "h": "03-types-of-performance-tests.html#volume-testing",
  "l": "Topic 3"
 },
 {
  "t": "Warm-up",
  "m": "A short period at the start that lets caches fill before you measure",
  "h": "",
  "l": ""
 },
 {
  "t": "Web dashboard",
  "m": "A page with live charts of a running k6 test",
  "h": "14-read-the-results.html",
  "l": "Topic 14"
 },
 {
  "t": "Workflow",
  "m": "A file with the steps that a CI service should run",
  "h": "16-run-automatically.html",
  "l": "Topic 16"
 },
 {
  "t": "Workload model",
  "m": "A description of who uses the system, what they do and how often",
  "h": "04-workload-modelling.html",
  "l": "Topic 4"
 }
];
