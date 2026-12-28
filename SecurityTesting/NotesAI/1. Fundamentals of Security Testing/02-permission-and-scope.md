# 2. Permission and scope

> **In one line:** Know what you can test, and when you must stop, before you start.

Previous: [What is security testing?](01-what-is-security-testing.md) | [Terminology](../Terminology.md) | Next: [Web requests and HTTPS](03-web-requests-and-https.md)

## The simple idea

A teacher lends you the key to one classroom so you can check the windows. That does not give you permission to enter the staff room.

## Write the scope down

**Scope** means the limits of the test. In this course, the example library and its data are fictional. The exercise runs offline and does not send requests to a website.

- Name the owner and get clear permission.
- List the systems, accounts, actions and times that are allowed.
- Use made-up data and agree on who receives results.
- Set a **stop condition**: for example, if real user data appears, stop, do not copy it, and notify the agreed contact.

> **Important:** A public website is not an invitation to test it.

## Real example

### A good example: US Department of Justice disclosure policy

- **What happened:** The department publishes a policy that says which security research it considers authorized and how to report results.
- **Why:** It wants to learn about weaknesses while protecting users and keeping services running.
- **Lesson:** Read the exact limits before assuming permission. This policy is an example to read, not a practice target.
- **Source:** [Department of Justice disclosure policy](https://www.justice.gov/jmd/vulnerability-disclosure-policy)

## Check yourself

<details>
<summary>The team approved the test copy. Does that include the live site?</summary>
No. Permission is limited to the systems that were agreed.
</details>

<details>
<summary>What should you do if real customer data appears?</summary>
Stop, avoid copying or sharing the data, and notify the agreed contact.
</details>
