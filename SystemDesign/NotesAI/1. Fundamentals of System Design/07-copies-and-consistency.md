# 7. Copies of data and consistency

> **In one line:** Copies keep your data safe and fast to read, but for a short time the copies can disagree, and you must decide where that is acceptable.

Previous: [Choosing and growing a database](06-choosing-a-database.md) | [Terminology](../Terminology.md) | Next: [Queues and planning for failure](08-queues-and-failure.md)

## The simple idea

A teacher writes the homework on the board. Three pupils copy it. Then the teacher changes "page 10" to "page 12".

For a moment, somebody's notebook still says page 10. If you ask that pupil, you get an old answer. The pupil is not lying. The change has not arrived yet.

Databases with copies have exactly this problem.

## Why make copies?

Keeping copies on several servers is called **replication**. Each copy is a **replica**.

| Reason | What it gives you |
|---|---|
| Safety | If one server breaks, another has the data |
| More reads | Three servers can answer three times as many questions |
| Less distance | A copy in Asia is close to users in Asia |

The most common plan has one **primary** that accepts all changes. It sends them to the **replicas**, which only answer reads.

## The delay between copies

![Animation: a new profile name is saved in the primary at once, but reaches the two replicas later. A read in between shows the old name](images/replication-lag.gif)

The delay is called **replication lag**. It is often a fraction of a second, but it can be much longer when the system is busy.

This is how users notice it: you change your name, the page reloads, and the old name is back. A moment later it is right.

A common solution is **read your own writes**: for a short time after you change something, *your* reads go to the primary. Other people can wait a second.

## Wait for the copies, or not?

| | Do not wait (asynchronous) | Wait (synchronous) |
|---|---|---|
| "Saved!" appears | When the primary has it | When a replica has it too |
| Speed | Fast | Slower |
| If the primary breaks right now | The last changes can be lost | They are safe on the replica |

## Two kinds of consistency

| Kind | Promise | Good for |
|---|---|---|
| **Strong consistency** | After a change, everyone sees the new value | Money, tickets, stock |
| **Eventual consistency** | The copies will agree soon, but not at once | Likes, views, profile pictures |

You can use both in one app. Ask for each piece of data: "What goes wrong if somebody sees an old value for five seconds?"

## When the connection breaks: the CAP choice

You have copies in two cities, and the cable between them breaks. Both are working, but they cannot talk to each other. Now a customer wants to buy the last ticket.

![When two data centres cannot talk, you either refuse the order and stay consistent, or accept it and risk selling the ticket twice](images/cap-choice.png)

You have two options, and no third one:

- **Refuse** until the connection is back. The data stays correct, but the customer cannot buy. You chose **consistency**.
- **Accept** the order. The customer is happy, but the other city may sell the same ticket. You chose **availability**.

This is the idea of the **CAP theorem**. The letters mean consistency, availability and partition tolerance. A **partition** is the broken connection. The choice only appears *while* the connection is broken. On normal days you can have both.

## Asking more than one copy

There is also a middle way. Suppose that there are 3 copies. A change must reach 2 of them, and each read asks 2 of them. Then at least one of the two you ask must have the newest value, because 2 + 2 is more than 3.

This is called a **quorum**. If one copy is down, the other two can still do the work.

## A copy is not a backup

If you delete everything by mistake, the replicas copy your mistake at once.

| | Replica | Backup |
|---|---|---|
| What it is | A live copy | A saved copy from an earlier time |
| Protects against | A broken server | Mistakes, bugs and attacks |

You need both. And a backup only counts after you have **tested that you can restore it**.

## Real-world incidents

### GitHub and the 43 seconds (2018)

- **What happened:** The connection to GitHub's main data centre on the US East Coast was lost for 43 seconds. After that, GitHub had problems for 24 hours and 11 minutes. People saw old information.
- **Why:** During those seconds, an automatic system made databases on the West Coast the new primaries. But the East Coast had saved a few seconds of changes that had not been copied yet. Now each side had changes that the other did not have, so GitHub could not simply switch back.
- **What they chose:** GitHub put correct data before a fast repair. It restored from backups and compared the data. No user data was lost.
- **Lesson:** Switching to a copy automatically is useful, but it needs a rule for changes that have not been copied yet. Also decide *before* the bad day which is more important: correct data or being available.
- **Source:** [GitHub](https://github.blog/2018-10-30-oct21-post-incident-analysis/)

### GitLab deletes the wrong database (2017)

- **What happened:** An engineer at GitLab was repairing a database copy late in the evening. The deletion that was meant for the copy ran on the **primary**. It was stopped after a second or two, but about 300 GB was already gone. GitLab.com was down for many hours. About six hours of changes were lost, including roughly 5,000 comments and 700 new accounts.
- **Why:** The replica could not help, because it had just been emptied for the repair. Then the team found that the daily backups did not exist. The backup job had been failing, and the warning emails had never arrived. A snapshot from about six hours before, made by chance for a test, saved the rest.
- **Lesson:** Test your backups by restoring one. "No error message" does not mean that it works.
- **Source:** [GitLab](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)

## Check yourself

1. You change your profile picture, reload, and see the old one. A few seconds later it is right. What is this called?
2. Which consistency would you choose for the number of likes, and which for the last seat on a plane?
3. "We have three replicas, so we do not need backups." What do you answer?

<details>
<summary>Show answers</summary>

1. Replication lag. Your read went to a replica that did not have the change yet.
2. Eventual consistency for likes. Strong consistency for the seat, because two people cannot sit in it.
3. Replicas copy mistakes too. If somebody deletes a table, it disappears from all of them. A backup lets you go back in time.

</details>
