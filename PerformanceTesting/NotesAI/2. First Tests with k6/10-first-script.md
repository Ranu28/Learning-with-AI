# 10. Your first k6 script

> **In one line:** A script tells one pretend user what to do. k6 repeats it for as many users, and for as long, as you want.

Previous: [Get ready: k6 and the practice shop](09-get-ready.md) | [Terminology](../Terminology.md) | Next: [Smoke test with checks](11-smoke-test.md)

## The simple idea

A script is like a small list that you give to a helper: "Open the home page. Wait one second. Start again."

You can give the same list to 1 helper or to 100 helpers. In k6, a helper is called a **virtual user** (VU). One walk through the list is called an **iteration**.

## The script

This is [first.js](../../practice/first.js) from the practice folder:

```js
// first.js: one pretend user opens the home page, again and again
import http from "k6/http";
import { sleep } from "k6";

export const options = {
  vus: 1,
  duration: "10s",
};

export default function () {
  http.get("http://localhost:3000/");
  sleep(1);
}
```

Every k6 script has the same three parts:

![The script in three coloured parts: what do I need, how much, and what should each user do](images/script-parts.png)

| Line | Meaning |
|---|---|
| `import` | Take two tools out of the k6 box: `http` sends requests, `sleep` waits |
| `vus` and `duration` | One virtual user, for 10 seconds |
| `http.get(...)` | Open this address, and wait for the answer |
| `sleep(1)` | Think time: do nothing for 1 second |

## Run it

The shop must be open in the first terminal. In the second terminal:

```powershell
k6 run first.js
```

After 10 seconds, k6 prints a summary. These are the most important lines:

```console
TOTAL RESULTS

http_req_duration..: avg=2.37ms min=1.34ms med=1.74ms max=6.96ms p(90)=2.95ms p(95)=4.96ms
http_req_failed....: 0.00%  0 out of 10
http_reqs..........: 10     0.996213/s
iterations.........: 10     0.996213/s
vus................: 1      min=1       max=1
```

| Line | In simple words |
|---|---|
| `http_req_duration` | Response time. 95% of the answers came within 4.96 ms. `med` is the median, or p50 |
| `http_req_failed` | Failed requests: 0 out of 10 |
| `http_reqs` | 10 requests, which is about 1 per second |
| `iterations` | The list was finished 10 times |
| `vus` | 1 virtual user |

Your numbers will be a little different. That is normal.

## More users, same script

You can change the size of a test without opening the file:

```powershell
k6 run --vus 5 --duration 10s first.js
```

What you type here is stronger than what is written in `options`. Our run made 50 requests: 5 users × 10 seconds × 1 request per second.

## What does sleep really do?

We removed the line `sleep(1)` and ran the test again:

| | With `sleep(1)` | Without it |
|---|---|---|
| Virtual users | 1 | 1 |
| Time | 10 seconds | 10 seconds |
| Requests | **10** | **12,047** |

One user without pauses did the work of about 1,200 users with pauses. No real person clicks that fast. So keep the pause in every script.

## Seconds or milliseconds?

k6 uses both, so look at the unit of every number:

| Where | Example | It means |
|---|---|---|
| `sleep(1)` | A pause | 1 **second** |
| `duration: "10s"` | The length of a test | The unit is written: `s`, `m` or `h` |
| `"p(95)<500"` | A goal for response time | 500 **milliseconds** |

A typical mistake is `sleep(500)`. It does not wait for half a second. It waits for more than 8 minutes.

## Three messages that every beginner sees

| Message | Reason | What to do |
|---|---|---|
| `The term 'k6' is not recognized` | Windows cannot find k6 | Install it, then close VS Code and open it again |
| `the target machine actively refused it` | The shop is not open | Start `node shop.js` in the first terminal |
| `Line 4:1 Unexpected token }` | A typing mistake in the script | Look at line 4 and the line before it. Often a bracket is missing |

Look closely at what k6 says when the shop is closed:

```console
http_req_duration....: avg=0s min=0s med=0s max=0s    p(90)=0s p(95)=0s
http_req_failed......: 100.00% 10 out of 10
```

A response time of 0 seconds! This is the "fastest" test in the whole course, and every single request failed. So always look at the errors **before** you look at the speed.

## Real-world incident

### The Mars orbiter and the wrong unit (1999)

- **What happened:** NASA's Mars Climate Orbiter travelled for more than nine months, and was lost on the day it arrived. It should have passed Mars at a height of 226 km. The real height was only about 57 km, too low to survive.
- **Why:** One program wrote its numbers in pound-seconds. The program that read them expected the metric unit, newton-seconds. So the values were wrong by a factor of 4.45. People had noticed small differences during the flight, but nobody cleared them up in time.
- **Lesson:** A number without its unit is only half of the information. Check the unit of every number that goes into a test, and of every number that comes out.
- **Source:** [NASA, report of the investigation board](https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf)

## Check yourself

1. A script has `vus: 3`, `duration: "20s"` and `sleep(1)`. The page answers almost immediately. About how many requests will k6 send?
2. What does `sleep(500)` do?
3. The summary shows a response time of 0 ms. Is that good?

<details>
<summary>Show answers</summary>

1. About 60: 3 users × 20 seconds × 1 request per second.
2. It waits for 500 seconds, which is more than 8 minutes. For half a second, write `sleep(0.5)`.
3. Probably not. Look at `http_req_failed` first. The system may not have answered at all.

</details>
