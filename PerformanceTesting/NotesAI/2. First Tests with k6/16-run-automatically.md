# 16. Run your tests automatically

> **In one line:** Let a computer run the smoke test after every change, so that you find a broken or slow version before your users do.

Previous: [Find the limit and fix the slow part](15-find-the-limit.md) | [Terminology](../Terminology.md) | [Home](../README.md)

## The simple idea

A smoke alarm works while you sleep. You do not have to remember it.

A test that somebody has to start by hand will be forgotten. It usually happens in the busiest week, exactly when you need the test most. So let a computer do it.

## How does a program know that a test failed?

A program does not look for green ticks. It reads the **exit code**, the number that k6 leaves behind:

| Exit code | Meaning |
|---|---|
| 0 | Everything is fine |
| 99 | A threshold failed |
| 107 | There is a mistake in the script |

There are more numbers, but the rule is simple: 0 means "continue", and everything else means "stop and look". You can use it in your own terminal:

```powershell
k6 run smoke.js
if ($LASTEXITCODE -eq 0) { "OK, continue" } else { "Stop, and look at the test" }
```

## A helper that tests every change

A service that runs your tests after every change is called **CI** (continuous integration). This project is on GitHub, so it uses the CI service there, **GitHub Actions**. It is free for public projects.

![After every change, GitHub starts a fresh computer, opens the shop and runs the smoke test. Exit code 0 means continue, 99 means stop and repair](images/automatic-test.png)

The steps are written in a **workflow** file. This is the main part of the real file, [practice-smoke-test.yml](https://github.com/Ranu28/Learning-with-AI/blob/main/.github/workflows/practice-smoke-test.yml):

```yaml
name: Practice smoke test

on:
  workflow_dispatch:
  push:
    paths:
      - "PerformanceTesting/practice/**"

jobs:
  smoke-test:
    runs-on: ubuntu-latest
    steps:
      - name: Copy the project
        uses: actions/checkout@v7
      - name: Install k6
        uses: grafana/setup-k6-action@v1
      - name: Open the shop
        run: node shop.js &
      - name: Run the smoke test
        run: k6 run smoke.js
```

| Part | Question | Answer |
|---|---|---|
| `on` | When? | When a practice file changes, or when you press the button **Run workflow** |
| `runs-on` | Where? | On a fresh Linux computer at GitHub |
| `steps` | What? | Copy the project, install k6, open the shop, run the smoke test |

When k6 ends with 99, the last step fails, and GitHub shows a red cross. Our first run was green and needed 1 minute and 12 seconds. You can see every run on the [Actions page](https://github.com/Ranu28/Learning-with-AI/actions/workflows/practice-smoke-test.yml).

**Try it yourself:** in `smoke.js`, change the word `Ginger` to `Coffee`, and run it on your computer. The check fails, and `$LASTEXITCODE` is 99. Then change it back.

> **Note:** Many people share the free computers of a CI service, so their speed can change. They are good for the question "Does it work?" For exact times, use a computer that does nothing else.

## Which test, and when?

| Test | When | How long |
|---|---|---|
| Smoke | After every change | About a minute |
| Load | Every night, or before every release | Minutes to an hour |
| Limit and stress | Before a big event, and after big changes | About an hour |
| Soak | Before a big release | Many hours |

A test after every change has to be short. If people must wait too long, somebody will switch it off.

## Many small steps in the wrong direction

A **release** is a new version for the users. Imagine that every release makes a page only 5% slower:

![Simulated chart: every release is only 5% slower than the one before. After ten releases, the page needs 326 ms and not 200 ms](images/small-steps.png)

Nobody notices 5%. But after ten releases, the page is 63% slower. The goal of 300 ms is only missed at release 9. By then, there are nine changes to search through.

So use two alarms:

1. **A fixed goal:** "95% of searches within 500 ms." This is your threshold.
2. **A comparison with the baseline:** "Not more than 10% slower than the result that we saved." It rings much earlier.

When something becomes worse after a change, testers call it a **regression**.

## From the tea shop to your own project

- [ ] I have permission, and a test system that no customer uses
- [ ] I changed the address in `visitor.js`, and the visit does what real visitors do
- [ ] My checks look for words from my own pages
- [ ] The smoke test passed, then the load test, then the limit test
- [ ] I saved the baseline
- [ ] The smoke test runs automatically after every change

## Real-world scenario

### A good example: Meta finds very small slow-downs (2024)

- **What they do:** Meta, the company behind Facebook and Instagram, has millions of servers. A system called FBDetect watches about 800,000 measurements all the time, such as waiting times and CPU use. It finds changes in the code that make something slower, even if the difference is as small as 0.005%.
- **What they gain:** Small slow-downs happen often. The authors write that, without this system, they would waste millions of servers every year.
- **Lesson:** You do not need 0.005%. But the idea works for everybody: compare automatically after every change, and find a slow-down while it is still small.
- **Source:** [Research paper from Meta (PDF)](https://tangchq74.github.io/FBDetect-SOSP24.pdf)

## Final self-test

If you can answer these without looking, you can test a real system.

1. Why does a smoke test check the text of a page, and not only the status code?
2. You expect 20 visits per second, and one visit takes 5 seconds in your test. How many virtual users do you need?
3. The home page is fast, but all pages that use the database are slow. The CPU has almost nothing to do. What do you check first?
4. What does exit code 99 tell the next program?
5. Why is a fixed goal alone not enough?

<details>
<summary>Show answers</summary>

1. An error page can also have status 200, and it is often faster than the right page.
2. 20 × 5 = 100 virtual users.
3. The connections of the database. Probably all of them are busy, and the requests are waiting in a queue.
4. A threshold failed. The next step should not start.
5. Many small slow-downs stay below the goal for a long time. A comparison with the baseline finds each of them early.

</details>
