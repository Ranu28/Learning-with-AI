# 6. Choosing and growing a database

> **In one line:** Choose a database by the questions you will ask it, help it with indexes, and split the data only when one computer is no longer enough.

Previous: [Caching and CDNs](05-caching-and-cdns.md) | [Terminology](../Terminology.md) | Next: [Copies of data and consistency](07-copies-and-consistency.md)

## The simple idea

You can keep papers in two ways:

- In a **filing cabinet** with fixed forms. Every form has the same fields, and it is easy to find "all customers in Pune who bought shoes".
- In **labelled boxes**. You can put anything in a box, and you find it very quickly *if you know the label*.

Databases have the same two styles.

## SQL and NoSQL

| | SQL (relational) | NoSQL (many kinds) |
|---|---|---|
| Looks like | Tables with rows and columns | Often a key with a value, or a document |
| Strong at | Questions that combine data, and strict rules | Huge amounts of simple reads and writes |
| Example use | Orders, payments, bookings | Chat messages, sessions, sensor data |
| Examples | PostgreSQL, MySQL, SQLite | Redis, MongoDB, Cassandra |

> **Tip:** If you are not sure, start with a SQL database. It answers questions that you have not thought of yet, and it can handle more than most new apps need.

Large files, such as photos and videos, usually go into **object storage**, a service made for files. The database keeps only the address of the file.

## Transactions: all or nothing

You send 100 to a friend. The bank must do two things: take 100 from you, and give 100 to your friend. If the power fails in between, the money must not disappear.

A **transaction** groups steps, so that either all of them happen or none of them does. SQL databases are very good at this. That is why they are the usual choice for money and bookings.

## An index: the fastest improvement

Finding a word in a book without an index means reading every page. An index at the back tells you the page at once. A database **index** does the same.

![Without an index the database reads every row. With an index it needs about 20 steps for a million rows](images/index-lookup.png)

### Try it yourself

This program makes a million users in memory and looks for one of them. Save it as `index.cjs`.

```js
const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync(":memory:");

db.exec("CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, city TEXT)");
const add = db.prepare("INSERT INTO users (email, city) VALUES (?, ?)");
db.exec("BEGIN");
for (let i = 1; i <= 1_000_000; i++) add.run(`user${i}@example.com`, "Pune");
db.exec("COMMIT");

function find(label) {
  const query = "SELECT id FROM users WHERE email = 'user900000@example.com'";
  const start = performance.now();
  const row = db.prepare(query).get();
  const time = (performance.now() - start).toFixed(2);
  console.log(`${label}: found user ${row.id} in ${time} ms`);
  console.log("  Plan:", db.prepare("EXPLAIN QUERY PLAN " + query).get().detail);
}

find("Without an index");
db.exec("CREATE INDEX users_email ON users (email)");
find("With an index");
```

This is what it printed when we ran it with `node index.cjs`:

```console
Without an index: found user 900000 in 55.22 ms
  Plan: SCAN users
With an index: found user 900000 in 0.06 ms
  Plan: SEARCH users USING COVERING INDEX users_email (email=?)
```

`SCAN` means that it read the table row by row. `SEARCH` means that it used the index. On this computer the index was about 900 times faster. Your numbers will differ.

An index is not free. It uses space, and every new row must also be added to each index. So add an index for the questions that you ask often, not for every column.

## When one database is not enough

Try the steps in this order. Each one is more work than the one before.

| Step | What you do | It helps with |
|---|---|---|
| 1 | Add missing indexes and fix slow queries | Almost everything |
| 2 | Add a cache ([topic 5](05-caching-and-cdns.md)) | Too many reads |
| 3 | Use a bigger server | Everything, up to a limit |
| 4 | Add copies that answer reads ([topic 7](07-copies-and-consistency.md)) | Too many reads |
| 5 | Split the data: sharding | Too many writes, or too much data |

## Sharding: splitting the data

One phone book is too thick, so you make four: A to F, G to L, and so on. Each part is a **shard**, and each shard is on its own server.

![Users are divided over four database shards by a rule](images/sharding.png)

The most important decision is the **shard key**: the value that decides where a row goes.

| Shard key for a chat app | What happens |
|---|---|
| Country | Bad. One big country fills one shard, and the others stay empty |
| Date | Bad. Everybody writes to today's shard |
| User id | Usually better. The users are spread evenly |

A shard that gets far too much work is called a **hot spot**.

Sharding has a high price. A question such as "Who are our ten best customers?" must now ask every shard. Do it only when you need it.

### Adding a fifth shard

The simple rule is "divide the user's number by 4 and use the remainder". When you add a fifth server, the rule changes to 5, and most users belong to a different shard.

We tested this with 100,000 made-up users:

| Rule | Users who must move from 4 to 5 shards |
|---|---|
| Simple remainder | 80% |
| **Consistent hashing** | 19% |

Consistent hashing places the servers and the users on an imaginary circle. Each user belongs to the next server on the circle, so a new server takes over only its own piece.

## Real-world example

### A good example: Discord moves trillions of messages (2023)

- **What happened:** Discord, a chat app, kept its messages in a NoSQL database called Cassandra. At the beginning of 2022 it had 177 servers and trillions of messages, but it was often slow and needed a lot of care.
- **Why:** Messages were divided by channel and time. A channel with hundreds of thousands of people got far more traffic than a small group of friends. That made a hot spot, and other requests to the same servers became slow too.
- **What they did:** First they put a service in front of the database. When many people ask for the same message at the same moment, it asks the database only once. Then they moved everything to another database, ScyllaDB, with 72 servers. They expected the move to take three months, but a better tool did it in days.
- **Lesson:** Popular data creates hot spots in every database. Discord protected the database first and changed it second.
- **Source:** [Discord](https://discord.com/blog/how-discord-stores-trillions-of-messages) (the post is from 2023, the move happened in May 2022)

## Check yourself

1. A shop needs to store orders and payments. Which style would you choose, and why?
2. Searching users by phone number is slow. What do you try first?
3. Why is "date" a bad shard key for a busy chat app?

<details>
<summary>Show answers</summary>

1. SQL. Orders and payments need transactions and strict rules, and people will ask questions that combine customers, orders and products.
2. An index on the phone number. It takes minutes to add. Sharding takes months.
3. All new messages have today's date, so they all go to the same shard. The other shards have nothing to do.

</details>
