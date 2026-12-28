window.GLOSSARY = [
 {
  "t": "API",
  "m": "A list of things that one program may ask another program to do",
  "h": "02-journey-of-a-request.html#what-is-an-api",
  "l": "Topic 2"
 },
 {
  "t": "App server",
  "m": "The computer that runs the code of the app",
  "h": "02-journey-of-a-request.html",
  "l": "Topic 2"
 },
 {
  "t": "Asynchronous",
  "m": "Done later, while you continue with something else",
  "h": "08-queues-and-failure.html",
  "l": "Topic 8"
 },
 {
  "t": "Availability",
  "m": "The share of time that a system works, such as 99.9%",
  "h": "08-queues-and-failure.html#everything-fails-sometimes",
  "l": "Topic 8"
 },
 {
  "t": "Back-of-the-envelope estimate",
  "m": "A quick, rough sum that shows the size of a problem",
  "h": "03-estimating-size.html",
  "l": "Topic 3"
 },
 {
  "t": "Backup",
  "m": "A saved copy of the data from an earlier time",
  "h": "07-copies-and-consistency.html#a-copy-is-not-a-backup",
  "l": "Topic 7"
 },
 {
  "t": "Bandwidth",
  "m": "How much data can travel per second",
  "h": "03-estimating-size.html",
  "l": "Topic 3"
 },
 {
  "t": "Bit and byte",
  "m": "A bit is one zero or one. A byte is 8 bits, enough for one simple letter",
  "h": "03-estimating-size.html",
  "l": "Topic 3"
 },
 {
  "t": "Cache",
  "m": "A small, fast store with copies of popular answers",
  "h": "05-caching-and-cdns.html",
  "l": "Topic 5"
 },
 {
  "t": "Cache hit, cache miss",
  "m": "Hit: the answer was in the cache. Miss: it was not",
  "h": "05-caching-and-cdns.html#hit-or-miss",
  "l": "Topic 5"
 },
 {
  "t": "Cache stampede",
  "m": "Many requests miss the cache at once and overload the database",
  "h": "05-caching-and-cdns.html#when-the-cache-makes-things-worse",
  "l": "Topic 5"
 },
 {
  "t": "CAP theorem",
  "m": "When copies cannot talk to each other, you must choose between correct data and being available",
  "h": "07-copies-and-consistency.html#when-the-connection-breaks-the-cap-choice",
  "l": "Topic 7"
 },
 {
  "t": "CDN",
  "m": "Content delivery network: servers in many cities with copies of your files",
  "h": "05-caching-and-cdns.html#a-cdn-is-a-cache-close-to-the-user",
  "l": "Topic 5"
 },
 {
  "t": "Chaos engineering",
  "m": "Breaking parts on purpose to check that the system survives",
  "h": "08-queues-and-failure.html#a-good-example-netflix-breaks-its-own-servers-2016",
  "l": "Topic 8"
 },
 {
  "t": "Circuit breaker",
  "m": "Stops asking a broken service for a while",
  "h": "08-queues-and-failure.html#five-ways-to-survive-a-failure",
  "l": "Topic 8"
 },
 {
  "t": "Client",
  "m": "The device or program that asks, such as your phone",
  "h": "02-journey-of-a-request.html",
  "l": "Topic 2"
 },
 {
  "t": "Consistency",
  "m": "Everyone sees the same, latest data",
  "h": "07-copies-and-consistency.html",
  "l": "Topic 7"
 },
 {
  "t": "Consistent hashing",
  "m": "A way to divide data so that little has to move when you add a server",
  "h": "06-choosing-a-database.html#adding-a-fifth-shard",
  "l": "Topic 6"
 },
 {
  "t": "Data centre",
  "m": "A building full of servers",
  "h": "",
  "l": ""
 },
 {
  "t": "Database",
  "m": "The place where data is kept safely and can be searched",
  "h": "06-choosing-a-database.html",
  "l": "Topic 6"
 },
 {
  "t": "Dead letter queue",
  "m": "A separate place for messages that fail again and again",
  "h": "08-queues-and-failure.html#doing-the-same-thing-twice",
  "l": "Topic 8"
 },
 {
  "t": "DNS",
  "m": "Turns a name such as photos.example into an IP address",
  "h": "02-journey-of-a-request.html",
  "l": "Topic 2"
 },
 {
  "t": "Eventual consistency",
  "m": "The copies will agree soon, but not at once",
  "h": "07-copies-and-consistency.html#two-kinds-of-consistency",
  "l": "Topic 7"
 },
 {
  "t": "Failover",
  "m": "Switching to a spare part when the main one breaks",
  "h": "07-copies-and-consistency.html#github-and-the-43-seconds-2018",
  "l": "Topic 7"
 },
 {
  "t": "Functional requirement",
  "m": "Something that people can do with the system",
  "h": "01-what-is-system-design.html#start-with-two-lists",
  "l": "Topic 1"
 },
 {
  "t": "Graceful degradation",
  "m": "One feature is missing, but the rest still works",
  "h": "08-queues-and-failure.html#five-ways-to-survive-a-failure",
  "l": "Topic 8"
 },
 {
  "t": "Hash",
  "m": "A number calculated from a text. The same text always gives the same number",
  "h": "06-choosing-a-database.html#adding-a-fifth-shard",
  "l": "Topic 6"
 },
 {
  "t": "Health check",
  "m": "A regular \"Are you well?\" question to a server",
  "h": "04-scaling-and-load-balancing.html#the-load-balancer",
  "l": "Topic 4"
 },
 {
  "t": "Hit rate",
  "m": "The share of requests that the cache can answer",
  "h": "05-caching-and-cdns.html#hit-or-miss",
  "l": "Topic 5"
 },
 {
  "t": "Horizontal scaling",
  "m": "Adding more servers. Also called scaling out",
  "h": "04-scaling-and-load-balancing.html",
  "l": "Topic 4"
 },
 {
  "t": "Hot spot",
  "m": "One part gets far more work than the others",
  "h": "06-choosing-a-database.html#sharding-splitting-the-data",
  "l": "Topic 6"
 },
 {
  "t": "HTTP",
  "m": "The rules that browsers and servers use to ask and answer",
  "h": "02-journey-of-a-request.html#what-does-a-request-look-like",
  "l": "Topic 2"
 },
 {
  "t": "Idempotent",
  "m": "Doing it twice gives the same result as doing it once",
  "h": "08-queues-and-failure.html#doing-the-same-thing-twice",
  "l": "Topic 8"
 },
 {
  "t": "Index",
  "m": "A sorted list that helps a database find rows quickly",
  "h": "06-choosing-a-database.html#an-index-the-fastest-improvement",
  "l": "Topic 6"
 },
 {
  "t": "IP address",
  "m": "The number that computers use to find each other",
  "h": "02-journey-of-a-request.html",
  "l": "Topic 2"
 },
 {
  "t": "Key and value",
  "m": "A label and the thing stored under it",
  "h": "06-choosing-a-database.html#sql-and-nosql",
  "l": "Topic 6"
 },
 {
  "t": "Latency",
  "m": "How long one request waits for its answer",
  "h": "01-what-is-system-design.html",
  "l": "Topic 1"
 },
 {
  "t": "Least connections",
  "m": "Send the next request to the server with the fewest open requests",
  "h": "04-scaling-and-load-balancing.html#the-load-balancer",
  "l": "Topic 4"
 },
 {
  "t": "Load balancer",
  "m": "Shares requests between servers and avoids broken ones",
  "h": "04-scaling-and-load-balancing.html#the-load-balancer",
  "l": "Topic 4"
 },
 {
  "t": "LRU",
  "m": "Least recently used: when the cache is full, remove what nobody has used for the longest time",
  "h": "05-caching-and-cdns.html#why-a-small-cache-is-enough",
  "l": "Topic 5"
 },
 {
  "t": "Message queue",
  "m": "A line of jobs that workers take out and do",
  "h": "08-queues-and-failure.html#a-message-queue",
  "l": "Topic 8"
 },
 {
  "t": "Microservices",
  "m": "Many small apps that work together",
  "h": "01-what-is-system-design.html#real-world-examples",
  "l": "Topic 1"
 },
 {
  "t": "Monolith",
  "m": "One app that contains all the features",
  "h": "01-what-is-system-design.html#real-world-examples",
  "l": "Topic 1"
 },
 {
  "t": "Non-functional requirement",
  "m": "How well the system must work, such as how fast",
  "h": "01-what-is-system-design.html#start-with-two-lists",
  "l": "Topic 1"
 },
 {
  "t": "NoSQL",
  "m": "Databases that do not use classic tables",
  "h": "06-choosing-a-database.html#sql-and-nosql",
  "l": "Topic 6"
 },
 {
  "t": "Object storage",
  "m": "A service for keeping files, such as photos and videos",
  "h": "06-choosing-a-database.html#sql-and-nosql",
  "l": "Topic 6"
 },
 {
  "t": "Partition",
  "m": "A broken connection, so that servers cannot talk to each other",
  "h": "07-copies-and-consistency.html#when-the-connection-breaks-the-cap-choice",
  "l": "Topic 7"
 },
 {
  "t": "Peak",
  "m": "The busiest time",
  "h": "03-estimating-size.html",
  "l": "Topic 3"
 },
 {
  "t": "Primary",
  "m": "The database server that accepts all changes",
  "h": "07-copies-and-consistency.html#why-make-copies",
  "l": "Topic 7"
 },
 {
  "t": "Queue",
  "m": "A line where work waits for its turn",
  "h": "08-queues-and-failure.html",
  "l": "Topic 8"
 },
 {
  "t": "Quorum",
  "m": "Enough copies must answer, for example 2 of 3",
  "h": "07-copies-and-consistency.html#asking-more-than-one-copy",
  "l": "Topic 7"
 },
 {
  "t": "Rate limiting",
  "m": "Allowing only a fixed number of requests per person",
  "h": "09-example-link-shortener.html#step-7-what-could-go-wrong",
  "l": "Topic 9"
 },
 {
  "t": "Read your own writes",
  "m": "You always see your own changes at once",
  "h": "07-copies-and-consistency.html#the-delay-between-copies",
  "l": "Topic 7"
 },
 {
  "t": "Redundancy",
  "m": "Having spare parts, so that one may fail",
  "h": "08-queues-and-failure.html#five-ways-to-survive-a-failure",
  "l": "Topic 8"
 },
 {
  "t": "Replica",
  "m": "A live copy of the data on another server",
  "h": "07-copies-and-consistency.html#why-make-copies",
  "l": "Topic 7"
 },
 {
  "t": "Replication",
  "m": "Keeping copies of data on several servers",
  "h": "07-copies-and-consistency.html#why-make-copies",
  "l": "Topic 7"
 },
 {
  "t": "Replication lag",
  "m": "The time until a change reaches the copies",
  "h": "07-copies-and-consistency.html#the-delay-between-copies",
  "l": "Topic 7"
 },
 {
  "t": "Request and response",
  "m": "The question to a server, and its answer",
  "h": "02-journey-of-a-request.html",
  "l": "Topic 2"
 },
 {
  "t": "Requirement",
  "m": "Something that the system must do or be",
  "h": "01-what-is-system-design.html#start-with-two-lists",
  "l": "Topic 1"
 },
 {
  "t": "Retry",
  "m": "Trying again after a failure",
  "h": "08-queues-and-failure.html#five-ways-to-survive-a-failure",
  "l": "Topic 8"
 },
 {
  "t": "Round robin",
  "m": "Servers take turns: A, B, C, A, B, C",
  "h": "04-scaling-and-load-balancing.html#the-load-balancer",
  "l": "Topic 4"
 },
 {
  "t": "Scalability",
  "m": "The system can handle more when you add resources",
  "h": "04-scaling-and-load-balancing.html",
  "l": "Topic 4"
 },
 {
  "t": "Server",
  "m": "The computer that answers requests",
  "h": "02-journey-of-a-request.html",
  "l": "Topic 2"
 },
 {
  "t": "Shard",
  "m": "One part of the data, on its own server",
  "h": "06-choosing-a-database.html#sharding-splitting-the-data",
  "l": "Topic 6"
 },
 {
  "t": "Shard key",
  "m": "The value that decides which shard a row belongs to",
  "h": "06-choosing-a-database.html#sharding-splitting-the-data",
  "l": "Topic 6"
 },
 {
  "t": "Single point of failure",
  "m": "One part whose failure stops everything",
  "h": "08-queues-and-failure.html#everything-fails-sometimes",
  "l": "Topic 8"
 },
 {
  "t": "SQL",
  "m": "The language for asking questions to databases with tables",
  "h": "06-choosing-a-database.html#sql-and-nosql",
  "l": "Topic 6"
 },
 {
  "t": "Stale",
  "m": "Out of date",
  "h": "05-caching-and-cdns.html#the-hard-part-old-copies",
  "l": "Topic 5"
 },
 {
  "t": "Stateless",
  "m": "The server keeps nothing about you between requests",
  "h": "04-scaling-and-load-balancing.html#servers-should-not-remember-you",
  "l": "Topic 4"
 },
 {
  "t": "Status code",
  "m": "A number that tells how a request went, such as 200 or 404",
  "h": "02-journey-of-a-request.html#what-does-a-request-look-like",
  "l": "Topic 2"
 },
 {
  "t": "Strong consistency",
  "m": "After a change, everyone sees the new value at once",
  "h": "07-copies-and-consistency.html#two-kinds-of-consistency",
  "l": "Topic 7"
 },
 {
  "t": "Synchronous",
  "m": "You wait until it is finished",
  "h": "07-copies-and-consistency.html#wait-for-the-copies-or-not",
  "l": "Topic 7"
 },
 {
  "t": "Timeout",
  "m": "Stop waiting after a set time",
  "h": "08-queues-and-failure.html#five-ways-to-survive-a-failure",
  "l": "Topic 8"
 },
 {
  "t": "Trade-off",
  "m": "You gain one thing and give up another",
  "h": "01-what-is-system-design.html#every-choice-has-a-price",
  "l": "Topic 1"
 },
 {
  "t": "Transaction",
  "m": "A group of steps where all happen or none",
  "h": "06-choosing-a-database.html#transactions-all-or-nothing",
  "l": "Topic 6"
 },
 {
  "t": "TTL",
  "m": "Time to live: how long a copy may be used",
  "h": "05-caching-and-cdns.html#the-hard-part-old-copies",
  "l": "Topic 5"
 },
 {
  "t": "Vertical scaling",
  "m": "Using a bigger server. Also called scaling up",
  "h": "04-scaling-and-load-balancing.html",
  "l": "Topic 4"
 },
 {
  "t": "Worker",
  "m": "A program that takes jobs from a queue and does them",
  "h": "08-queues-and-failure.html#a-message-queue",
  "l": "Topic 8"
 }
];
