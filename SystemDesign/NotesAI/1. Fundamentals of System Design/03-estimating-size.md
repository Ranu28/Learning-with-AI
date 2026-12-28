# 3. Estimating size

> **In one line:** A few simple sums tell you whether you need one computer or a hundred, before you build anything.

Previous: [The journey of a request](02-journey-of-a-request.md) | [Terminology](../Terminology.md) | Next: [Scaling and load balancing](04-scaling-and-load-balancing.md)

## The simple idea

You are cooking for a party. You do not need to know that exactly 47 people will eat 312 grams each. You need to know whether to buy food for 5, 50 or 500.

It is the same for systems. The answer only has to be **roughly right**. People call this a "back-of-the-envelope" estimate, because it fits on the back of an envelope.

## Three numbers to find

| Number | Question | It helps you decide |
|---|---|---|
| **Requests per second** | How busy is it? | How many servers |
| **Storage** | How much data do we keep? | Which database, how many disks |
| **Bandwidth** | How much data travels per second? | Network, and whether to use a CDN |

## Handy numbers

| Fact | Round number |
|---|---|
| Seconds in a day | 86,400, so use **100,000** |
| 1 million requests per day | About **10 per second** |
| 1,000 KB | 1 MB |
| 1,000 MB | 1 GB |
| 1,000 GB | 1 TB (about one laptop disk) |

Rounding 86,400 up to 100,000 is not lazy. It lets you do the sum in your head, and the mistake is small compared with your guess about the users.

## Example: a photo app

We expect:

- 1 million people use it every day.
- Each person looks at 20 photos a day.
- One person in ten uploads one photo a day. A photo is 2 MB.

![From 1 million daily users to 200 views per second, 1 upload per second and 200 GB per day](images/photo-app-estimate.png)

**1. Requests per second**

- Views: 1 million × 20 = 20 million per day. Divide by 100,000 = **200 per second**.
- Uploads: 1 million ÷ 10 = 100,000 per day. Divide by 100,000 = **1 per second**.

**2. The busy hour**

People do not spread out evenly. They sleep at night and open the app in the evening. A common guess is that the peak is 3 times the average: 200 × 3 = **600 views per second**. When you have real data, use that instead of the guess.

**3. Storage**

- 100,000 photos × 2 MB = 200 GB per day.
- In one year: 200 GB × 365 = **73 TB**.
- With three copies, for safety: **219 TB**.

**4. Bandwidth**

- 200 views per second × 2 MB = **400 MB per second**.
- If we make a small 200 KB version for phones: **40 MB per second**.

## What do the numbers tell us?

The sums are only useful if they lead to a decision:

| We found | So we decide |
|---|---|
| 200 views for each upload | Make reading fast first. Use a cache ([topic 5](05-caching-and-cdns.md)) |
| Only 1 upload per second | One database can handle the uploads |
| 73 TB of photos each year | Keep photos in file storage, not in the database |
| Small versions need 10 times less bandwidth | Make small versions when a photo is uploaded |

## Look at growth, not only at today

![Storage over five years, for one copy and for three copies](images/storage-growth.png)

On the first day, everything fits on one disk. After five years, three copies need more than 1,000 TB, and that is without a single new user. Data usually grows even when the number of users does not.

## Common mistakes

| Mistake | Better |
|---|---|
| Counting everyone who has an account | Count the people who use it each day |
| Using only the average | Also calculate the busy time |
| Mixing up bits and bytes | 1 byte = 8 bits. Networks are often sold in bits |
| Writing "231.48 per second" | Write "about 200". Too many digits hide that it is a guess |

## Real-world example

### A good example: YouTube and Gangnam Style (2014)

- **What happened:** The music video "Gangnam Style" was watched more than 2,147,483,647 times. That was the largest number YouTube's view counter could hold.
- **Why:** The counter used a **32-bit integer**, a whole number stored in 32 zeros and ones. "We never thought a video would be watched in numbers greater than a 32-bit integer", YouTube wrote.
- **What went well:** Google said that its engineers had seen this coming a couple of months earlier and had prepared the system. The new counter can hold more than 9 quintillion views. That is a 9 followed by 18 zeros.
- **Lesson:** Ask two questions about every number that you store: how large can it get, and when will it get there? Then set a warning long before that day.
- **Source:** [BBC News](https://www.bbc.com/news/world-asia-30288542)

## Check yourself

1. An app gets 50 million requests per day. About how many is that per second?
2. A chat app has 2 million daily users. Each person sends 50 messages of 100 bytes. How much new data is that per day?
3. Your estimate says 180 requests per second and a colleague's says 230. Who is wrong?

<details>
<summary>Show answers</summary>

1. 50 million ÷ 100,000 = about 500 per second on average. The busy hour could be about 1,500.
2. 2 million × 50 = 100 million messages. 100 million × 100 bytes = 10,000 million bytes = 10 GB per day.
3. Probably nobody. Both numbers lead to the same design. It would matter if one said 200 and the other said 20,000.

</details>
