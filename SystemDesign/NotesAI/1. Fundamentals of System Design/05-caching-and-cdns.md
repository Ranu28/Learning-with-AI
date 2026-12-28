# 5. Caching and CDNs

> **In one line:** Keep a copy of popular answers in a fast place nearby, so that you do not have to do the same slow work again.

Previous: [Scaling and load balancing](04-scaling-and-load-balancing.md) | [Terminology](../Terminology.md) | Next: [Choosing and growing a database](06-choosing-a-database.md)

## The simple idea

You keep milk in your fridge. Without a fridge, you would walk to the shop for every cup of tea.

- The **fridge** is the cache: small, close and fast.
- The **shop** is the database: large, further away and slower.
- The **date on the milk** tells you when to throw it away and buy fresh milk.

## Hit or miss

![A cache hit is answered by the cache in 1 ms. A cache miss also goes to the database and takes 51 ms](images/cache-hit-miss.png)

- **Cache hit:** the answer is in the cache. Fast.
- **Cache miss:** it is not there. Ask the database, and keep a copy for the next person.

The **hit rate** is the share of requests that are hits. Suppose the cache needs 1 ms and the database 50 ms, and there are 1,000 requests per second:

| Hit rate | Average time | Requests that reach the database |
|---|---|---|
| 0% (no cache) | 50 ms | 1,000 per second |
| 90% | 6 ms | 100 per second |
| 99% | 1.5 ms | 10 per second |

Look at the last column. From 90% to 99% sounds like a small step, but the database gets **ten times less** work. It is also true the other way round: if the hit rate falls from 99% to 90%, the database suddenly gets ten times more.

## Why a small cache is enough

People do not ask for everything equally. A few products, songs or posts get most of the attention.

![Simulated chart: the hit rate rises quickly with a small cache, then flattens](images/cache-size-hit-rate.png)

In this simulation, a cache with room for only 10% of the products answers about 7 of every 10 requests. When it is full, it removes the product that nobody has asked for in the longest time. This rule is called **LRU**, "least recently used".

## The hard part: old copies

A shop changes a price from 10 to 12, but the cache still says 10. A copy that is out of date is called **stale**.

| Method | How it works | Good for |
|---|---|---|
| **TTL** (time to live) | Each copy has an end time, such as 60 seconds | Data that may be a little old, such as a view count |
| **Delete on change** | When the data changes, remove the copy | Data that should be fresh, such as a price |

Many systems use both. The TTL is the safety net if a delete is forgotten.

> **Tip:** Ask, "What is the worst thing that happens if this is one minute old?" For a view count: nothing. For a bank balance: do not trust the cache for that decision.

## Try it yourself

Save this as `cache.cjs`. `slowDatabase` pretends to be a database that needs 50 ms. The TTL is one second.

```js
const wait = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

function slowDatabase(id) { wait(50); return `Product ${id}`; }

const cache = new Map();
function getProduct(id) {
  const saved = cache.get(id);
  if (saved && saved.expires > Date.now()) return { from: "cache", value: saved.value };
  const value = slowDatabase(id);
  cache.set(id, { value, expires: Date.now() + 1000 });
  return { from: "database", value };
}

function show(label) {
  const start = performance.now();
  const { from, value } = getProduct(7);
  console.log(`${label}: ${value} from the ${from}, ${(performance.now() - start).toFixed(1)} ms`);
}

show("First visit");
show("Second visit");
wait(1100);
show("After the TTL");
```

This is what it printed when we ran it with `node cache.cjs`:

```text
First visit: Product 7 from the database, 52.0 ms
Second visit: Product 7 from the cache, 0.0 ms
After the TTL: Product 7 from the database, 50.9 ms
```

## A CDN is a cache close to the user

A **CDN** (content delivery network) is a group of servers in many cities. Each one keeps copies of your pictures, videos and other files.

A user in Sydney gets the photo from a server in Sydney, not from Europe. The trip is short, and your own servers have less to do. Netflix, for example, keeps its videos on its own CDN with servers around the world.

## When the cache makes things worse

A popular item reaches its end time. At that moment, 5,000 people ask for it, all of them miss, and all of them go to the database together. This is called a **cache stampede**.

Two simple protections:

- Let only the **first** request go to the database. The others wait for its answer.
- Give copies slightly different end times, such as 55 to 65 seconds, so that they do not all end together.

## Real-world incidents

### Facebook and the endless loop (2010)

- **What happened:** Facebook was down for about two and a half hours. The company called it its worst outage in more than four years.
- **Why:** An automatic system replaced wrong values in the cache with values from the database. One day, the value *in the database* was wrong. Every client tried to fix it, and hundreds of thousands of requests per second hit the database. Each error made clients delete the copy in the cache, which caused even more requests. To break the loop, Facebook had to switch off the site.
- **Lesson:** A cache protects the database. Check what happens to the database when the cache is empty or wrong.
- **Source:** [Engineering at Meta](https://engineering.fb.com/2010/09/23/uncategorized/more-details-on-today-s-outage/)

### Fastly, a CDN used by many sites (2021)

- **What happened:** On 8 June 2021, 85% of Fastly's network returned errors, so websites that used it broke as well. Fastly noticed within one minute, and 95% of the network was normal again within 49 minutes.
- **Why:** An update in May contained a hidden bug. Weeks later, one customer changed a valid setting, and that woke up the bug.
- **Lesson:** If every request passes through one company, that company is part of your system. Decide what your site should do when it fails.
- **Source:** [Fastly](https://www.fastly.com/blog/summary-of-june-8-outage)

## Check yourself

1. The hit rate is 95% and there are 2,000 requests per second. How many reach the database?
2. Which would you keep in a cache for ten minutes: a list of countries, or the number of concert seats left?
3. Why should the copies not all end at the same moment?

<details>
<summary>Show answers</summary>

1. 5% of 2,000 = 100 requests per second.
2. The list of countries. It almost never changes. The number of seats changes all the time, and an old number would disappoint buyers.
3. Many requests would miss together and overload the database. That is a cache stampede.

</details>
