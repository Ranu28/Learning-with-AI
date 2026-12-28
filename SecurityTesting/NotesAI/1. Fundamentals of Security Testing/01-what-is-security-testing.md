# 1. What is security testing?

> **In one line:** Check that the app protects data and actions, not just that its features work.

Previous: [Start](../README.md) | [Terminology](../Terminology.md) | Next: [Permission and scope](02-permission-and-scope.md)

## The simple idea

A library lends you a book. That is the service working. The librarian also keeps other readers' borrowing histories private. That is a protection working. Web apps need both.

## What you check

| Goal | In the example library app |
|---|---|
| Confidentiality: keep private data private | Only readers with permission can see a borrowing history. |
| Integrity: keep data correct | Only staff with permission can correct a return date. |
| Availability: keep the service usable | The library can restore records after a failure. |

A **control** is a protection, such as the staff permission rule. A **vulnerability** is a weakness that could cause harm. **Risk** combines the likelihood of harm and how bad it would be. Start by naming what needs protection, then write one testable rule for it.

## Real incident

### Twilio (2022)

- **What happened:** Twilio reported unauthorized access to some customer data.
- **Why:** A deceptive message campaign, called phishing, tricked some employees into sharing sign-in details.
- **Lesson:** Check how a sign-in system protects customers even when one part of the sign-in process fails.
- **Source:** [Twilio incident report](https://www.twilio.com/en-us/blog/archive/2022/august-2022-social-engineering-attack)

## Check yourself

<details>
<summary>Which goal protects a borrowing history from being read by the wrong person?</summary>
Confidentiality.
</details>

<details>
<summary>Does checking that a reader can sign in prove their records are private?</summary>
No. Signing in and keeping private records from other people are different rules.
</details>
