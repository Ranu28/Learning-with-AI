# 1. What is system design?

> **In one line:** System design means deciding which parts a system needs and how they work together, so that it does its job today and can still do it when it grows.

[Home](../README.md) | [Terminology](../Terminology.md) | Next: [The journey of a request](02-journey-of-a-request.md)

## The simple idea

Think of opening a small café. On the first day, one person takes orders, makes coffee and washes cups. That is fine for 20 customers.

With 500 customers a day, the same plan fails. Now you must decide:

- Who takes orders, and who makes coffee?
- Where do orders wait when the kitchen is busy?
- What happens when the coffee machine breaks?
- Do we need a second café in another part of town?

None of these questions is about *how to make coffee*. They are about how the parts fit together. System design asks the same kind of questions about software.

![A small app with everything on one server, next to a larger one with separate parts](images/small-and-large-system.png)

Both pictures show a good design. The left one suits a new app with a few users. The right one suits a busy app. Topics 2 to 8 explain every box in the right picture.

## How is it different from writing code?

| | Writing code | System design |
|---|---|---|
| Main question | How does this feature work? | Which parts do we need, and how do they connect? |
| Example | "Sort the photos by date." | "Where do we keep 36 million new photos each year?" |
| A mistake is | Often quick to fix | Often slow and expensive to change |

## Start with two lists

Before you draw any boxes, write down what the system must do. These are called **requirements**, and there are two kinds.

| Kind | Question | Example for a photo app |
|---|---|---|
| **Functional** | What can people do? | Upload a photo, follow a friend, see new photos |
| **Non-functional** | How well must it work? | Photos open within 1 second. No photo is ever lost |

The second list changes the design the most. "Users can upload a photo" needs one server. "10 million users can upload photos, and none may be lost" needs a very different system.

## Four words you will meet everywhere

| Word | Simple meaning | Café example |
|---|---|---|
| **Scalability** | It can handle more work when you add more resources | A second coffee machine serves more people |
| **Availability** | It is working when people need it | The café is open when the sign says so |
| **Latency** | How long one request waits for its answer | Minutes from order to coffee |
| **Consistency** | Everyone sees the same, latest data | Every menu shows the same price |

## Every choice has a price

A **trade-off** means that you get one good thing and give up another. This is the heart of system design.

| You choose | You gain | You pay with |
|---|---|---|
| Keep copies of data in two cities | It survives a disaster in one city | More money, and copies that can disagree |
| Remember answers instead of working them out again | Speed | Answers that can be out of date |
| Split one app into many small ones | Teams can work separately | More parts that can fail |

> There is no perfect design. There is only a design that fits your requirements.

So a good answer sounds like this: "I chose A because we need X, and I accept problem Y."

## The steps of a design

1. **Ask** what the system must do, and for how many people.
2. **Estimate** the size with simple sums. See [topic 3](03-estimating-size.md).
3. **Draw** the simplest design that could work.
4. **Find** the first part that would break or fill up.
5. **Improve** that part, and say what the improvement costs.
6. **Repeat** steps 4 and 5 until the requirements are met.

[Topic 9](09-example-link-shortener.md) follows these steps for a real example.

## Real-world examples

### Twitter and the president's first tweet (2010)

- **What happened:** The president of Russia visited Twitter's office to send his first tweet in front of the press. Twitter could not keep its site running reliably that summer, so its engineers built a separate site for him to tweet from.
- **Why:** The service was one large app that had not been designed for so many people. Traffic from the football World Cup made it worse. Twitter then rebuilt it as about 200 smaller services that talk to each other. Small services like these are often called **microservices**.
- **Result:** On 3 August 2013, people sent 143,199 tweets in one second. A normal second had about 5,700. The site stayed up.
- **Lesson:** A design that is right for a small product can be wrong for a large one. Changing it later is possible, but it is a big job.
- **Source:** [Wired](https://www.wired.com/2013/09/the-second-coming-of-java/)

### A good example: Shopify keeps one big app (2020)

- **What happened:** Shopify runs online shops for many businesses. Its main app had more than 2.8 million lines of code and hundreds of developers, but the company did not split it into hundreds of small services.
- **What they did:** They kept one app, which is called a **monolith**, and divided the code *inside* it into clear parts, each owned by a team.
- **Lesson:** Twitter and Shopify had growing apps and chose different answers. Copying a famous company is not a design. Start from your own problem.
- **Source:** [Shopify Engineering](https://shopify.engineering/shopify-monolith)

## Common beliefs that are wrong

| Belief | Reality |
|---|---|
| "A good design has many parts." | Each part can fail and needs care. Fewer is better, if it meets the requirements. |
| "We must plan for a billion users now." | Plan for what you expect, and know what you would change next. |
| "There is one correct answer." | Two good designers can choose differently. The reasons matter. |

## Check yourself

1. "The app must answer within 1 second" and "Users can delete a photo". Which one is a functional requirement?
2. A friend builds an app for a school club with 40 members and wants servers in three countries. What would you ask?
3. What is a trade-off?

<details>
<summary>Show answers</summary>

1. "Users can delete a photo", because it says what people can do. The other one says how well the system must work.
2. "Which requirement needs that?" For 40 members in one place, one server and a tested backup are probably enough. Three countries add cost and work.
3. You gain one thing and give up another. For example, a second copy of the data makes it safer, but costs more.

</details>
