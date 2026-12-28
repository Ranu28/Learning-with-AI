# 9. Get ready: k6 and the practice shop

> **In one line:** Install k6, open a small practice shop on your own computer, and always know which system you are testing.

Previous: [Common mistakes and checklist](<../1. Fundamentals of Performance Testing/08-common-mistakes-and-checklist.md>) | [Terminology](../Terminology.md) | Next: [Your first k6 script](10-first-script.md)

## The simple idea

You learn to drive in an empty car park, not on a busy road. You can make mistakes there, and nobody gets hurt.

In Part 2, your car park is a small **tea shop website** that runs only on your own computer. You can send it a crowd of pretend customers, make it slow, and even break it. Nobody else notices.

![k6 plays the part of many users and sends requests to the practice shop. The shop asks its database, which has 10 connections. Both run on your own computer](images/k6-and-shop.png)

- **k6** plays the part of many users. It sends requests and measures how long each answer takes.
- **The practice shop** answers. Like a real shop, it has to ask a database first.

## Step 1. Install k6

k6 is free. On Windows:

1. Download the [official installer](https://dl.k6.io/msi/k6-latest-amd64.msi) and run it.
2. Close VS Code completely and open it again, so that it can find k6.
3. Open a terminal with **Terminal > New Terminal**, and check that k6 answers:

```powershell
k6 version
```

```console
k6.exe v2.4.0 (commit/dd9395906d, go1.26.11, windows/amd64)
```

These notes were tested with version 2.4.0. A newer version 2 is fine too. For Mac and Linux, follow the [k6 installation page](https://grafana.com/docs/k6/latest/set-up/install-k6/).

The shop needs [Node.js](https://nodejs.org). If `node --version` shows a number, you already have it.

## Step 2. Open the practice shop

All files for Part 2 are in the folder [PerformanceTesting/practice](https://github.com/Ranu28/Learning-with-AI/tree/main/PerformanceTesting/practice). In VS Code, right-click that folder and choose **Open in Integrated Terminal**. Then type:

```powershell
node shop.js
```

```console
The tea shop is open: http://localhost:3000   (Ctrl+C to stop)
```

Open `http://localhost:3000` in your browser. Search for `ginger`, click a tea and put it in the cart.

![The home page of the practice tea shop, with a search box and three popular teas](images/practice-shop.png)

> **Important:** Leave this terminal open. When you close it, the shop closes too. For k6, open a second terminal in the same way.

## What is inside the shop

| Page | What it does | Work for the database |
|---|---|---|
| Home | Shows the welcome text | None |
| Search | Finds teas by name | 250 ms |
| Product | Shows one tea and its price | 25 ms |
| Cart | Saves your choice | 25 ms |
| Pay | Waits for the bank, then saves the order | 25 ms |

The database can answer **10 questions at the same time**, like a shop with 10 cashiers. When all 10 are busy, the next question waits in a queue. In topic 15, you will fill this queue on purpose.

> **Note:** The database is only pretend. It waits, but it does not really search. That is why your results will be close to the results in these notes, even on a different computer.

While visitors are in the shop, its terminal shows a line every 5 seconds:

```console
12:05:45     55 requests/s   database:  4.7 of 10 busy   longest queue: 1
```

This is the shop's **monitoring**. k6 shows you what the *user* feels. This line shows you what happens *inside*. You need both.

## Which system am I testing?

The most important line in every script is the address.

| Address | What it is | May I test it? |
|---|---|---|
| `localhost:3000` | Your own computer. **localhost** always means "this computer" | Yes |
| A test copy at work | Not used by customers | Yes, when the team agrees |
| The live system | Real customers are using it | Only with clear permission and a plan |
| Somebody else's website | Not yours | **No** |

Read the address before every run. It takes five seconds, and it can save you a very bad day.

## Real-world incident

### Hawaii and the missile alert (2018)

- **What happened:** On 13 January 2018, people in Hawaii received an official warning on their phones: a missile was on its way. There was no missile. The correction came 38 minutes later.
- **Why:** The office was only having a practice drill. The officer at the computer thought that the danger was real, and sent the real alert. The software did not help him to notice: "Test missile alert" and "Missile alert" were in the same menu, and the question "Are you sure that you want to send this Alert?" was the same for both.
- **Lesson:** A test system and a live system should look different. Check your target before you start, and do not depend on one person paying attention.
- **Source:** [FCC, the US communications authority](https://docs.fcc.gov/public/attachments/DOC-350119A1.pdf)

## Check yourself

1. What does `localhost` mean?
2. Why do you need two terminals?
3. A friend says, "Let's try k6 on a famous shopping website. They have big servers and will not notice." What do you answer?

<details>
<summary>Show answers</summary>

1. "This computer". Nobody else can reach your practice shop.
2. The shop must keep running in the first one, while k6 runs in the second one.
3. No. It is somebody else's system. A load test without permission can look like an attack and may be illegal, even if nothing breaks.

</details>
