# 4. Scaling and load balancing

> **In one line:** When one server is not enough, buy a bigger one or add more of them, and put a "receptionist" in front to share the work.

Previous: [Estimating size](03-estimating-size.md) | [Terminology](../Terminology.md) | Next: [Caching and CDNs](05-caching-and-cdns.md)

## The simple idea

A restaurant has one cook, and the queue is getting long. The owner can:

- hire a faster cook with a bigger stove, or
- hire three more cooks.

The first is scaling **up**. The second is scaling **out**.

![Scaling up replaces a server with a bigger one. Scaling out adds more servers of the same size](images/scale-up-or-out.png)

| | Scaling up (vertical) | Scaling out (horizontal) |
|---|---|---|
| What you do | Use a bigger server | Use more servers |
| Good | Simple. The code stays the same | Can grow very far. If one fails, the others continue |
| Bad | There is a largest size. If it fails, everything stops | Needs a load balancer, and servers that can replace each other |
| Start here when | The system is small | One server is not enough, or it must never stop |

Scaling up first is often the right choice. It is the least work.

## The load balancer

With four servers, somebody must decide who gets the next request. That is the job of the **load balancer**. It works like the person at a restaurant door who takes each guest to a free table.

![Animation: requests are shared by three servers. One server fails, and the load balancer sends its requests to the other two](images/load-balancer.gif)

It has two jobs:

1. **Share the work**, so that no server is overloaded.
2. **Check the health** of each server. It asks "Are you well?" every few seconds, and stops sending requests to a server that does not answer.

How does it choose?

| Method | Rule | Good when |
|---|---|---|
| **Round robin** | Take turns: A, B, C, A, B, C | Requests need about the same work |
| **Least connections** | Choose the server with the fewest open requests | Some requests take much longer |
| **Hashing** | The same user always goes to the same server | A server keeps something useful for that user |

## Servers should not remember you

Imagine that server A keeps your shopping basket in its own memory. Your next click goes to server B, and the basket is empty.

So keep shared information **outside** the servers, in a database or a shared cache. A server that keeps nothing about you between requests is called **stateless**.

> Any server can answer any request. Then you can add, remove or replace servers at any time.

## How many servers do we need?

In [topic 3](03-estimating-size.md) the photo app needed about 600 views per second at the busiest time. Suppose that a test shows one server can handle 200 per second.

1. 600 ÷ 200 = 3 servers. But then each one is 100% busy, and queues grow.
2. Plan for about 70% busy: 200 × 0.7 = 140 per server. 600 ÷ 140 = 4.3, so **5 servers**.
3. Add one spare, so that one can fail: **6 servers**.

Do not guess the 200. Measure it with a load test, as explained in the Performance Testing notes.

## Try it yourself

This small program starts three servers and a load balancer on your own computer. Save it as `balancer.cjs`.

```js
const http = require("http");

const app = name => http.createServer((req, res) => res.end(`Hello from ${name}\n`));
const servers = { 3001: app("server A"), 3002: app("server B"), 3003: app("server C") };
for (const port in servers) servers[port].listen(port);

const ports = Object.keys(servers);
let turn = 0;
const balancer = http.createServer((req, res) => {
  const tryNext = attempts => {
    if (attempts === 0) { res.statusCode = 503; return res.end("No server available\n"); }
    const port = ports[turn++ % ports.length];
    http.get({ port, path: req.url, agent: false }, reply => reply.pipe(res))
      .on("error", () => tryNext(attempts - 1));
  };
  tryNext(ports.length);
});
balancer.listen(3000);

async function visit(times) {
  for (let i = 0; i < times; i++) {
    const reply = await fetch("http://localhost:3000");
    console.log(reply.status, (await reply.text()).trim());
  }
}

setTimeout(async () => {
  await visit(4);
  console.log("--- server B stops ---");
  servers[3002].close();
  await visit(4);
  [balancer, servers[3001], servers[3003]].forEach(s => { s.close(); s.closeAllConnections(); });
}, 200);
```

This is what it printed when we ran it with `node balancer.cjs`:

```console
200 Hello from server A
200 Hello from server B
200 Hello from server C
200 Hello from server A
--- server B stops ---
200 Hello from server C
200 Hello from server A
200 Hello from server C
200 Hello from server A
```

After server B stops, every visitor still gets the answer 200. Nobody notices. A real load balancer does the same with more care. Never use this small one for a real website.

## The load balancer can fail too

If there is only one load balancer and it stops, everything stops. A part like that is called a **single point of failure**. Real systems have at least two, and the second one takes over. [Topic 8](08-queues-and-failure.md) has more about this.

## Real-world example

### A good example: Stack Overflow with a few servers (2016)

- **What happened:** On 9 February 2016, Stack Overflow, a very popular question site for programmers, received 209 million requests. That is about 2,400 per second on average.
- **What they used:** 11 web servers, 4 database servers and 2 cache servers were among the main parts. The team had made the code so fast that **one** web server was enough. They had tested that by accident a few times. They kept more, so that every part had a replacement.
- **Lesson:** Make the work smaller before you add servers. And extra servers are not only for speed. They are there for the day when one fails.
- **Source:** [Nick Craver, an engineer at Stack Overflow](https://nickcraver.com/blog/2016/02/17/stack-overflow-the-architecture-2016-edition/)

## Check yourself

1. You have one large server, and it is powerful enough. Why might you still want two?
2. Users say, "I must log in again after every second click." There are two servers. What could be wrong?
3. One server handles 100 requests per second, and the peak is 350. You want each server to be at most 70% busy, plus one spare. How many do you need?

<details>
<summary>Show answers</summary>

1. If the only server fails, or needs an update, the whole service stops.
2. The login is probably saved inside one server. The load balancer sends every second click to the other one, which does not know the user. Keep logins in a shared place.
3. 70% of 100 = 70 per server. 350 ÷ 70 = 5, plus one spare = 6.

</details>
