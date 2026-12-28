# 12. Make the test act like real users

> **In one line:** Write one realistic visit, with pauses, different searches and different decisions. Then many users can repeat it.

Previous: [Smoke test with checks](11-smoke-test.md) | [Terminology](../Terminology.md) | Next: [Your first load test](13-load-test.md)

## The simple idea

Think of a film scene in a busy market. If all the actors walk the same way in the same second, it looks false. In a good scene, they stop at different places, and only some of them buy something.

Your virtual users are actors. Give them a story, not only one page.

## One visit to the tea shop

![Ten visitors open the home page, search and open a product. Three of them use the cart, and one pays. There is a pause after every step](images/visitor-journey.png)

In [topic 4](<../1. Fundamentals of Performance Testing/04-workload-modelling.md>), this was called a workload model: who does what, and how often. The numbers for the tea shop are only an example. At work, you find the real ones in web analytics, in server logs or with the business team.

The complete script is [visitor.js](../../practice/visitor.js). Four things make it realistic.

### 1. Pauses that are not all the same

```js
const think = () => sleep(0.5 + Math.random()); // 0.5 to 1.5 seconds
```

`Math.random()` gives a new number between 0 and 1 every time. So every pause is a little different, as in real life.

Real people read for much longer. We use short pauses so that you do not have to wait so long for your results.

### 2. Different data for everyone

```js
// dice(10) gives 0, 1, 2 ... or 9
const dice = (sides) => Math.floor(Math.random() * sides);
const tea = TEAS[dice(10)];
```

The script throws a dice and picks one of ten teas. If everybody searches for the same word, a system may answer from its cache, and looks faster than it really is.

### 3. Click on something that is really there

```js
// one of the 5 links on the search page, for example /products/17
const link = search.html("#results a").eq(dice(5)).attr("href");
const product = http.get(SHOP + link, { tags: { name: "Product" } });
```

A person clicks on a tea that the search has found. The script does the same: it reads the links from the search page and opens one of them.

Taking a value from one answer and using it in the next request is called **correlation**. You will need it often, for example for order numbers or when a user logs in.

### 4. Different decisions

```js
// only 3 of 10 visitors put the tea in the cart
if (dice(10) >= 3) return;
```

`return` ends the visit. The other seven visitors have only looked around, and that is normal.

## Give every page a name

Look at the end of this line:

```js
http.get(`${SHOP}/search?q=${tea}`, { tags: { name: "Search" } });
```

The shop has 50 product pages. Without names, k6 would treat them as 50 different things. With the name `Product`, they all count together, and you can set a goal for each kind of page:

```js
"http_req_duration{name:Search}": ["p(95)<500"]
```

## Try one visit first

```powershell
k6 run --once visitor.js
```

`--once` means one user and one visit. It is the fastest way to find mistakes in a script. When it works, let two users walk around for a minute:

```powershell
k6 run --vus 2 --duration 1m visitor.js
```

```console
✓ home page is right
✓ search finds 5 teas
✓ product page shows a price
✓ tea is in the cart
✓ order is accepted

iteration_duration.............: avg=3.92s   min=2.62s med=3.74s   max=6.03s
iterations.....................: 31     0.504816/s
```

One visit takes **about 4 seconds**. Remember this number. You need it in the next topic.

## Did the actors follow the story?

Always check this. In our load test (topic 13), the virtual users made 2,278 visits:

| Step | Plan | What happened |
|---|---|---|
| Visits | | 2,278 |
| Tea in the cart | 3 of 10 (30%) | 701 (31%) |
| Paid | 1 of 10 (10%) | 235 (10%) |

If these numbers are far away from your plan, repair the script before you believe any response time.

## Real-world scenarios

### Instagram and Justin Bieber (2015)

- **What happened:** In its early years, Instagram sometimes became slow for people all over the world. The reason was often a single person: the singer Justin Bieber.
- **Why:** When he posted a photo, so many people pressed "Like" that the cache could not hold all the likes. The system had to read them from the database, one by one, and the database could not keep up. Later, Instagram repaired this by keeping one ready number of likes for every photo.
- **Lesson:** Real traffic is not shared equally. A few people, products or songs get most of the attention. Put one "superstar" into your test data.
- **Source:** [WIRED](https://www.wired.com/2015/11/how-instagram-solved-its-justin-bieber-problem/)

### Roblox: the right size, but a different mix (2021)

- **What happened:** The game platform Roblox, used by 50 million players every day, was down for 73 hours.
- **Why:** There were two causes. One was a new feature in Consul, a program that Roblox's services depend on. The feature became slow when there was very much reading **and** very much writing at the same time. The company that makes Consul had tested the feature at a similar size. But it had not seen this problem, because its tests did not have the same combination.
- **Lesson:** The right *number* of requests is not enough. The *mix* must be like real life too.
- **Source:** [Roblox](https://about.roblox.com/newsroom/2022/01/roblox-return-to-service-10-28-10-31-2021)

## Check yourself

1. All your virtual users search for "ginger". What can go wrong?
2. Why does the script read the links from the search page, and not always open `/products/17`?
3. The virtual users make 500 visits. About how many of them should pay?

<details>
<summary>Show answers</summary>

1. The answer may come from a cache, so the search looks faster than it is for real users.
2. Real visitors open different products. Also, the script notices when the search shows no links at all.
3. About 50, because 1 of 10 visitors pays.

</details>
