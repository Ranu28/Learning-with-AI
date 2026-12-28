# 11. Smoke test with checks

> **In one line:** Before any big test, one or two users check that the important pages work and show the right content.

Previous: [Your first k6 script](10-first-script.md) | [Terminology](../Terminology.md) | Next: [Make the test act like real users](12-realistic-users.md)

## The simple idea

You cooked for 200 guests. Before you serve the food, you taste one spoon. If the salt is missing, you find out with one spoon, not with 200 plates.

A smoke test is that spoon. It does not ask, "Is it fast with many users?" It asks, "Does it work at all, and is my script right?"

## Is it the right page?

Every answer from a server starts with a **status code**:

| Code | Meaning |
|---|---|
| 200 | OK |
| 404 | This page does not exist |
| 500 | Something broke inside the server |
| 503 | The server is too busy, or closed for the moment |

But the code alone is not enough. A server can say "200, everything is OK" and still show the text "Sorry, something went wrong". So look at two things: the code **and** the text on the page.

In k6, this is called a **check**. This part is from [smoke.js](../../practice/smoke.js):

```js
const product = http.get("http://localhost:3000/products/17");
check(product, {
  "product: status is 200": (r) => r.status === 200,
  "product: shows the right tea": (r) => r.body.includes("Ginger Tea 100 g"),
});
```

`r` is the answer from the server. `r.status` is the code, and `r.body` is the text of the page.

## Checks count, thresholds decide

When a check fails, k6 only counts it and continues. The test does not fail. For a clear pass or fail, you need a **threshold**:

```js
export const options = {
  vus: 2,
  duration: "1m",
  thresholds: {
    checks: ["rate==1"],              // every check must pass
    http_req_duration: ["p(95)<500"], // 95% of answers within 500 ms
  },
};
```

| | Check | Threshold |
|---|---|---|
| Question | Is this one answer right? | Is the whole test good enough? |
| Example | The page shows "Ginger Tea 100 g" | 95% of answers within 500 ms |
| When it fails | k6 counts it and continues | The test is marked as failed |

**Rule to remember:** without a threshold, there is no pass or fail.

## Run it on the healthy shop

```powershell
k6 run smoke.js
```

After one minute:

```console
  █ THRESHOLDS

    checks
    ✓ 'rate==1' rate=100.00%

    http_req_duration
    ✓ 'p(95)<500' p(95)=27.76ms

  █ TOTAL RESULTS

    ✓ home: status is 200
    ✓ home: shows the welcome text
    ✓ product: status is 200
    ✓ product: shows the right tea
```

## Now break the shop

Imagine that somebody installed a new version last night, and it has a mistake. Stop the shop with `Ctrl+C`, start the broken version, and run the smoke test again:

```powershell
node shop.js --problem
```

```console
  █ THRESHOLDS

    checks
    ✗ 'rate==1' rate=75.00%

    http_req_duration
    ✓ 'p(95)<500' p(95)=1.55ms

  █ TOTAL RESULTS

    ✓ home: status is 200
    ✓ home: shows the welcome text
    ✓ product: status is 200
    ✗ product: shows the right tea
      ↳  0% — ✓ 0 / ✗ 60
```

The status code still says 200. Only the check of the text finds the problem.

Look at the speed too. The error page is much **faster** than the real page, because the shop does not ask the database any more:

![Bar chart of measured times. The right product page needs 27 ms, the wrong page with the error text only 1 ms](images/fast-but-wrong.png)

If you look only at speed and status codes, the broken shop looks better than the healthy one.

## Pass or fail for a program

You read the summary. Other programs read the **exit code**, a number that every program leaves behind when it stops.

```powershell
k6 run smoke.js
$LASTEXITCODE
```

`0` means passed. `99` means that a threshold failed. In topic 16, a computer will use this number to decide on its own.

## What belongs in a smoke test?

- The pages that must always work, such as home, search and pay
- 1 or 2 users, for 1 to 5 minutes
- A check of the text on every page
- At least one threshold

Run it after every new version, and before every bigger test.

## Real-world incident

### Steam shows pages of other people (2015)

- **What happened:** On Christmas Day 2015, some visitors of the game store Steam saw pages that were made for *other* users, such as their account page. This may have happened to the pages of about 34,000 users.
- **Why:** The store was under attack, with far more traffic than usual. To protect the servers, a partner company switched on caching, which means that saved copies of pages were sent out. One setting was wrong. It also saved the personal pages of users who were logged in, and showed them to other people.
- **Lesson:** Speed and status codes do not tell you that a page belongs to somebody else. When you change something to make a system faster, check that every user still gets the *right* page.
- **Source:** [Valve, the company behind Steam](https://store.steampowered.com/news/19852/)

## Check yourself

1. What is the difference between a check and a threshold?
2. A product page answers in 1 ms with status 200. Why can this be bad news?
3. Why do you run the smoke test before the load test, and not after it?

<details>
<summary>Show answers</summary>

1. A check looks at one answer. A threshold looks at the whole test and decides pass or fail.
2. It may be an error page. Error pages are often faster than real ones. Check the text.
3. If a page or the script is broken, the results of the big test are useless. The smoke test finds that in one minute.

</details>
