# Terminology

Short, simple meanings in alphabetical order. Press `Ctrl+F` to search, or jump to a letter:

[A](#a) | [B](#b) | [C](#c) | [D](#d) | [E](#e) | [F](#f) | [G](#g) | [H](#h) | [I](#i) | [K](#k) | [L](#l) | [M](#m) | [N](#n) | [O](#o) | [P](#p) | [Q](#q) | [R](#r) | [S](#s) | [T](#t) | [V](#v) | [W](#w)

[Home](README.md)

## Learn these ten first

| Term | Simple meaning |
|---|---|
| **Client** | The device or program that asks, such as your phone |
| **Server** | The computer that answers |
| **Request** | One question or order sent to a server |
| **Database** | The place where data is kept safely |
| **Load balancer** | Shares requests between servers |
| **Cache** | A small, fast store with copies of popular answers |
| **Queue** | A line where work waits for its turn |
| **Replica** | A live copy of the data on another server |
| **Scalability** | The system can handle more when you add resources |
| **Trade-off** | You gain one thing and give up another |

## A

| Term | Simple meaning | Learn more |
|---|---|---|
| **API** | A list of things that one program may ask another program to do | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md#what-is-an-api>) |
| **App server** | The computer that runs the code of the app | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md>) |
| **Asynchronous** | Done later, while you continue with something else | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md>) |
| **Availability** | The share of time that a system works, such as 99.9% | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#everything-fails-sometimes>) |

## B

| Term | Simple meaning | Learn more |
|---|---|---|
| **Back-of-the-envelope estimate** | A quick, rough sum that shows the size of a problem | [Topic 3](<1. Fundamentals of System Design/03-estimating-size.md>) |
| **Backup** | A saved copy of the data from an earlier time | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#a-copy-is-not-a-backup>) |
| **Bandwidth** | How much data can travel per second | [Topic 3](<1. Fundamentals of System Design/03-estimating-size.md>) |
| **Bit and byte** | A bit is one zero or one. A byte is 8 bits, enough for one simple letter | [Topic 3](<1. Fundamentals of System Design/03-estimating-size.md>) |

## C

| Term | Simple meaning | Learn more |
|---|---|---|
| **Cache** | A small, fast store with copies of popular answers | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md>) |
| **Cache hit, cache miss** | Hit: the answer was in the cache. Miss: it was not | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#hit-or-miss>) |
| **Cache stampede** | Many requests miss the cache at once and overload the database | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#when-the-cache-makes-things-worse>) |
| **CAP theorem** | When copies cannot talk to each other, you must choose between correct data and being available | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#when-the-connection-breaks-the-cap-choice>) |
| **CDN** | Content delivery network: servers in many cities with copies of your files | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#a-cdn-is-a-cache-close-to-the-user>) |
| **Chaos engineering** | Breaking parts on purpose to check that the system survives | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#a-good-example-netflix-breaks-its-own-servers-2016>) |
| **Circuit breaker** | Stops asking a broken service for a while | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#five-ways-to-survive-a-failure>) |
| **Client** | The device or program that asks, such as your phone | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md>) |
| **Consistency** | Everyone sees the same, latest data | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md>) |
| **Consistent hashing** | A way to divide data so that little has to move when you add a server | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#adding-a-fifth-shard>) |

## D

| Term | Simple meaning | Learn more |
|---|---|---|
| **Data centre** | A building full of servers | |
| **Database** | The place where data is kept safely and can be searched | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md>) |
| **Dead letter queue** | A separate place for messages that fail again and again | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#doing-the-same-thing-twice>) |
| **DNS** | Turns a name such as photos.example into an IP address | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md>) |

## E

| Term | Simple meaning | Learn more |
|---|---|---|
| **Eventual consistency** | The copies will agree soon, but not at once | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#two-kinds-of-consistency>) |

## F

| Term | Simple meaning | Learn more |
|---|---|---|
| **Failover** | Switching to a spare part when the main one breaks | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#github-and-the-43-seconds-2018>) |
| **Functional requirement** | Something that people can do with the system | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md#start-with-two-lists>) |

## G

| Term | Simple meaning | Learn more |
|---|---|---|
| **Graceful degradation** | One feature is missing, but the rest still works | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#five-ways-to-survive-a-failure>) |

## H

| Term | Simple meaning | Learn more |
|---|---|---|
| **Hash** | A number calculated from a text. The same text always gives the same number | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#adding-a-fifth-shard>) |
| **Health check** | A regular "Are you well?" question to a server | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md#the-load-balancer>) |
| **Hit rate** | The share of requests that the cache can answer | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#hit-or-miss>) |
| **Horizontal scaling** | Adding more servers. Also called scaling out | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md>) |
| **Hot spot** | One part gets far more work than the others | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sharding-splitting-the-data>) |
| **HTTP** | The rules that browsers and servers use to ask and answer | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md#what-does-a-request-look-like>) |

## I

| Term | Simple meaning | Learn more |
|---|---|---|
| **Idempotent** | Doing it twice gives the same result as doing it once | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#doing-the-same-thing-twice>) |
| **Index** | A sorted list that helps a database find rows quickly | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#an-index-the-fastest-improvement>) |
| **IP address** | The number that computers use to find each other | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md>) |

## K

| Term | Simple meaning | Learn more |
|---|---|---|
| **Key and value** | A label and the thing stored under it | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sql-and-nosql>) |

## L

| Term | Simple meaning | Learn more |
|---|---|---|
| **Latency** | How long one request waits for its answer | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md>) |
| **Least connections** | Send the next request to the server with the fewest open requests | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md#the-load-balancer>) |
| **Load balancer** | Shares requests between servers and avoids broken ones | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md#the-load-balancer>) |
| **LRU** | Least recently used: when the cache is full, remove what nobody has used for the longest time | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#why-a-small-cache-is-enough>) |

## M

| Term | Simple meaning | Learn more |
|---|---|---|
| **Message queue** | A line of jobs that workers take out and do | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#a-message-queue>) |
| **Microservices** | Many small apps that work together | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md#real-world-examples>) |
| **Monolith** | One app that contains all the features | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md#real-world-examples>) |

## N

| Term | Simple meaning | Learn more |
|---|---|---|
| **Non-functional requirement** | How well the system must work, such as how fast | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md#start-with-two-lists>) |
| **NoSQL** | Databases that do not use classic tables | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sql-and-nosql>) |

## O

| Term | Simple meaning | Learn more |
|---|---|---|
| **Object storage** | A service for keeping files, such as photos and videos | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sql-and-nosql>) |

## P

| Term | Simple meaning | Learn more |
|---|---|---|
| **Partition** | A broken connection, so that servers cannot talk to each other | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#when-the-connection-breaks-the-cap-choice>) |
| **Peak** | The busiest time | [Topic 3](<1. Fundamentals of System Design/03-estimating-size.md>) |
| **Primary** | The database server that accepts all changes | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#why-make-copies>) |

## Q

| Term | Simple meaning | Learn more |
|---|---|---|
| **Queue** | A line where work waits for its turn | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md>) |
| **Quorum** | Enough copies must answer, for example 2 of 3 | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#asking-more-than-one-copy>) |

## R

| Term | Simple meaning | Learn more |
|---|---|---|
| **Rate limiting** | Allowing only a fixed number of requests per person | [Topic 9](<1. Fundamentals of System Design/09-example-link-shortener.md#step-7-what-could-go-wrong>) |
| **Read your own writes** | You always see your own changes at once | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#the-delay-between-copies>) |
| **Redundancy** | Having spare parts, so that one may fail | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#five-ways-to-survive-a-failure>) |
| **Replica** | A live copy of the data on another server | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#why-make-copies>) |
| **Replication** | Keeping copies of data on several servers | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#why-make-copies>) |
| **Replication lag** | The time until a change reaches the copies | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#the-delay-between-copies>) |
| **Request and response** | The question to a server, and its answer | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md>) |
| **Requirement** | Something that the system must do or be | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md#start-with-two-lists>) |
| **Retry** | Trying again after a failure | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#five-ways-to-survive-a-failure>) |
| **Round robin** | Servers take turns: A, B, C, A, B, C | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md#the-load-balancer>) |

## S

| Term | Simple meaning | Learn more |
|---|---|---|
| **Scalability** | The system can handle more when you add resources | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md>) |
| **Server** | The computer that answers requests | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md>) |
| **Shard** | One part of the data, on its own server | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sharding-splitting-the-data>) |
| **Shard key** | The value that decides which shard a row belongs to | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sharding-splitting-the-data>) |
| **Single point of failure** | One part whose failure stops everything | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#everything-fails-sometimes>) |
| **SQL** | The language for asking questions to databases with tables | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#sql-and-nosql>) |
| **Stale** | Out of date | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#the-hard-part-old-copies>) |
| **Stateless** | The server keeps nothing about you between requests | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md#servers-should-not-remember-you>) |
| **Status code** | A number that tells how a request went, such as 200 or 404 | [Topic 2](<1. Fundamentals of System Design/02-journey-of-a-request.md#what-does-a-request-look-like>) |
| **Strong consistency** | After a change, everyone sees the new value at once | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#two-kinds-of-consistency>) |
| **Synchronous** | You wait until it is finished | [Topic 7](<1. Fundamentals of System Design/07-copies-and-consistency.md#wait-for-the-copies-or-not>) |

## T

| Term | Simple meaning | Learn more |
|---|---|---|
| **Timeout** | Stop waiting after a set time | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#five-ways-to-survive-a-failure>) |
| **Trade-off** | You gain one thing and give up another | [Topic 1](<1. Fundamentals of System Design/01-what-is-system-design.md#every-choice-has-a-price>) |
| **Transaction** | A group of steps where all happen or none | [Topic 6](<1. Fundamentals of System Design/06-choosing-a-database.md#transactions-all-or-nothing>) |
| **TTL** | Time to live: how long a copy may be used | [Topic 5](<1. Fundamentals of System Design/05-caching-and-cdns.md#the-hard-part-old-copies>) |

## V

| Term | Simple meaning | Learn more |
|---|---|---|
| **Vertical scaling** | Using a bigger server. Also called scaling up | [Topic 4](<1. Fundamentals of System Design/04-scaling-and-load-balancing.md>) |

## W

| Term | Simple meaning | Learn more |
|---|---|---|
| **Worker** | A program that takes jobs from a queue and does them | [Topic 8](<1. Fundamentals of System Design/08-queues-and-failure.md#a-message-queue>) |
