# 2. The journey of a request

> **In one line:** When you tap a button, your request visits several computers, each with its own job, and the answer usually comes back in less than a second.

Previous: [What is system design?](01-what-is-system-design.md) | [Terminology](../Terminology.md) | Next: [Estimating size](03-estimating-size.md)

## The simple idea

You want to send a letter to a friend, but you only know the name. So you look up the address, write the letter, post it, and wait for the reply.

A **request** is that letter, and a **response** is the reply. The device that asks is the **client**: your phone or your web browser. The computer that answers is the **server**.

## Step by step

You open `photos.example` on your phone.

![Your phone asks DNS for the address, then the request goes to the load balancer, app server, cache and database](images/request-journey.png)

| Step | Part | What it does |
|---|---|---|
| 1 | **DNS** | Turns the name `photos.example` into a number, the **IP address** |
| 2 | **Load balancer** | Receives the request and picks a server that is free |
| 3 | **App server** | Runs the code: who are you, and what may you see? |
| 4 | **Cache** | Gives a fast answer if somebody asked for the same thing recently |
| 5 | **Database** | Keeps the data safely, and finds it when the cache does not have it |

Then the answer travels back the same way. Small systems do not have all these parts. One server can do steps 3 and 5 alone.

## What does a request look like?

Most apps use **HTTP**, a set of rules for asking and answering. This is the start of a real answer. We asked the small server from [topic 9](09-example-link-shortener.md) for a short link:

```console
> curl.exe -i http://localhost:3000/1

HTTP/1.1 302 Found
Location: https://example.com/a/very/long/address
```

The number is the **status code**. It tells the client how it went:

| Code | Meaning | Everyday version |
|---|---|---|
| 200 | OK | "Here you are." |
| 302 | Found somewhere else | "Go to this address instead." |
| 404 | Not found | "We do not have that." |
| 500 | Error in the server | "Sorry, something broke here." |
| 503 | Service unavailable | "We cannot help right now. Try later." |

As a rule, codes that start with 4 mean that the request has a problem. Codes that start with 5 mean that the server has a problem.

## What is an API?

An **API** is a list of things that one program may ask another program to do. A restaurant menu is similar: you order from the menu, and you do not walk into the kitchen.

| Request | Meaning |
|---|---|
| `GET /photos/42` | Show me photo 42 |
| `POST /photos` | Save this new photo |
| `DELETE /photos/42` | Remove photo 42 |

Because everyone agrees on the menu, you can rebuild the whole kitchen without changing the app on people's phones.

## Distance costs time

Data in a glass fibre cable travels about 200,000 km per second. That is fast, but it is not free:

| From your phone to a server | One round trip, at best |
|---|---|
| In your city, 50 km away | 0.5 ms |
| In another country, 2,000 km away | 20 ms |
| On the other side of the world, 15,000 km away | 150 ms |

*(ms = millisecond. 1,000 ms = 1 second. These are calculated: twice the distance, divided by the speed. Real trips take longer.)*

One page often needs several round trips, so 150 ms can become a second. No faster server can fix this. Only a server that is **closer** can, and [topic 5](05-caching-and-cdns.md) shows how.

## Real-world incident

### Facebook disappears from the internet (2021)

- **What happened:** On 4 October 2021, Facebook's apps stopped working for people everywhere. The company's own tools failed too, so engineers had to travel to the data centres to repair the problem.
- **Why:** During routine maintenance, a command disconnected all of Facebook's data centres from each other. A checking tool should have stopped it, but the tool had a bug. Facebook's DNS servers saw that they could not reach the data centres, so they stopped announcing where they were. They were still running, but nobody could find them.
- **Lesson:** The first step of the journey is easy to forget. If names cannot be turned into addresses, perfect servers are useless. Also, the tools that you need for a repair should not depend on the thing that is broken.
- **Source:** [Engineering at Meta](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)

## Check yourself

1. What does DNS do?
2. A page shows error 503. Is the problem more likely in your phone or in the service?
3. Your users in Australia say that the app is slow. Your only server is in Europe, and it is not busy. Would a more powerful server help?

<details>
<summary>Show answers</summary>

1. It turns a name that people can remember into the IP address that computers use.
2. In the service. Codes that start with 5 mean a problem on the server side.
3. Probably not. The server is not busy, so the likely cause is the distance. Bring the content closer to the users.

</details>
