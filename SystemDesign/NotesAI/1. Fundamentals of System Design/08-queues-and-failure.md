# 8. Queues and planning for failure

> **In one line:** Let slow work wait in a line, and design every part as if it will break one day, because it will.

Previous: [Copies of data and consistency](07-copies-and-consistency.md) | [Terminology](../Terminology.md) | Next: [Example: design a link shortener](09-example-link-shortener.md)

## The simple idea

In a busy café, you order, pay and get a number. You do not stand at the till while the coffee is made, so the next person can order at once. The papers with the orders wait in a row for the kitchen.

That row is a **queue**. It gives two advantages:

- Taking orders stays fast, even when the kitchen is slow.
- If the coffee machine stops for five minutes, the orders are not lost. They wait.

## A message queue

A **message queue** is that row of orders for software. One part puts messages in. Other parts, called **workers**, take them out and do the work.

When you upload a video, the app does this:

| At once, while you wait | Later, through the queue |
|---|---|
| Save the file | Make smaller versions |
| Say "Upload finished" | Send messages to your followers |
| | Check for forbidden content |

Doing work later is called **asynchronous** work.

> Ask for every step: "Must the user wait for this?" If not, it can go into a queue.

## A queue absorbs a rush

![Animation: 600 orders per second arrive for one minute, the workers finish 200 per second, and the queue grows and then empties](images/queue-buffer.gif)

In this example, the workers finish 200 orders per second. Normally 100 arrive. Then there is a rush of 600 per second for one minute.

- **During the rush:** the queue grows by 600 − 200 = 400 per second. After 60 seconds, 24,000 orders are waiting.
- **After the rush:** it shrinks by 200 − 100 = 100 per second. After 240 seconds, or four minutes, it is empty.

No order was lost, and no worker was overloaded. Some people waited longer for their email.

A queue helps with a **short** rush. If more work arrives than you can finish *all day*, the queue grows for ever. Then you need more workers.

## Doing the same thing twice

A worker finishes a job but crashes before it can say "done". The queue gives the job to another worker, and it is done again. For a small picture, that is harmless. For a payment, the customer pays twice.

So make the job **idempotent**: doing it twice gives the same result as doing it once. For example, give each payment a number, and check whether that number was already paid.

If a message fails again and again, move it to a **dead letter queue**, a separate place where a person can look at it. Otherwise it blocks the others.

## Everything fails sometimes

If five parts in a row must *all* work, and each works 99.9% of the time, the whole chain works 99.5% of the time. In a 30-day month, that is 3 hours and 36 minutes of trouble instead of 43 minutes.

Two copies side by side have the opposite effect:

![Five parts in a row are less available than one part. Two parts side by side are more available](images/availability-chain.png)

These sums assume that the parts fail independently. In real life they often share something, such as power, a network or the same bug, so the real number is lower.

A part whose failure stops everything is a **single point of failure**. To find them, look at your drawing, cover one box with your hand and ask: "Does it still work?"

## Five ways to survive a failure

| Method | What it does | Everyday version |
|---|---|---|
| **Spare parts** (redundancy) | Have at least two of everything important | A spare tyre |
| **Timeout** | Stop waiting after a set time | "If nobody answers in ten rings, hang up" |
| **Retry with a growing pause** | Try again after 1, 2, 4, 8 seconds, plus a small random time | Call again later, not every second |
| **Circuit breaker** | After many errors, stop asking for a while | A fuse that switches off the power |
| **Graceful degradation** | Leave out one feature and keep the rest | "No dessert today", but the restaurant is open |

Be careful with retries. When a service is struggling and everyone tries again at once, it gets even more work and cannot recover. The growing pause and the random time prevent this.

## Real-world incidents

### Slack and the queue that was too full (2016)

- **What happened:** Slack had a serious outage. New messages and notifications depend on its job queue, and the queue was stuck.
- **Why:** The database became slow, so jobs took longer. Jobs arrived faster than they were finished, until the queue had filled all its memory. *Taking a job out* also needed a little free memory, so the queue stayed stuck even after the database was well again. People had to repair it by hand.
- **What they did:** They put another system, Kafka, in front. It keeps waiting jobs on disk, where there is much more space than in memory.
- **Lesson:** Every queue has a limit. Decide what happens when it is full, and set a warning for its length.
- **Source:** [Slack Engineering](https://slack.engineering/scaling-slacks-job-queue/) (written in December 2017 about an outage "about a year ago")

### Amazon S3 and one wrong input (2017)

- **What happened:** Amazon S3 stores files for a large number of websites. On 28 February 2017, it stopped working for about four hours in one important region. Other Amazon services that use it had problems too.
- **Why:** An engineer wanted to switch off a few servers, but one part of the command was wrong, and far more servers were switched off. The systems had to be restarted completely. That had not been done in the large regions for many years, and it took longer than expected.
- **Also:** For the first two hours, Amazon could not update its own status page, because the page needed S3.
- **What they changed:** The tool now removes servers slowly, and refuses to go below a safe number.
- **Lesson:** People make typing mistakes, so tools must have limits. Practise the full restart before you need it.
- **Source:** [Amazon Web Services](https://aws.amazon.com/message/41926/)

### A good example: Netflix breaks its own servers (2016)

- **What happened:** Netflix has a program called Chaos Monkey. It chooses servers at random and switches them off, in the real system that customers use. It works only in office hours, when engineers can react quickly.
- **Why:** Engineers know that any server can disappear, so they design for it from the start. In larger exercises, Netflix pretends that a whole region has failed.
- **What users see:** If a less important service fails, there is a simple replacement. For example, if personal ratings are not available, Netflix can show a sensible standard value.
- **Lesson:** You only know that your plan for failure works after you have tried it.
- **Source:** [Netflix engineers in IEEE Software](https://arxiv.org/abs/1702.05843)

## Check yourself

1. A user creates an account. Which can wait in a queue: saving the account or sending the welcome email?
2. 500 jobs arrive per second, and the workers finish 300 per second. How long is the queue after 10 seconds? Will a queue solve the problem if this goes on all day?
3. Why should an app not try again immediately, a hundred times?

<details>
<summary>Show answers</summary>

1. The email. The account must be saved before you say "Welcome".
2. It grows by 200 per second, so 2,000 jobs are waiting. No. The queue would grow all day. You need more workers or faster jobs.
3. The other service probably has a problem already. Thousands of extra requests stop it from recovering. Wait a little longer each time, with a small random difference.

</details>
