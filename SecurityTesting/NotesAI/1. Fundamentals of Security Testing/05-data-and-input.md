# 5. Data and input

> **In one line:** Check what people send, and return only what they need and may see.

Previous: [Identity and permissions](04-identity-and-permissions.md) | [Terminology](../Terminology.md) | Next: [Planning defensive tests](06-planning-defensive-tests.md)

## The simple idea

If someone asks to borrow zero books, the librarian asks them to enter a real number of books. The receipt shows the titles and due dates, not the combination to the safe.

## Two rules to test

1. **Validate input:** Decide what is allowed. In this fictional library, someone can renew a whole number of books from one to five. Try one and five as allowed examples, then zero and six as examples the app should refuse. Check that a refusal leaves the records unchanged. The server must apply the rule.
2. **Return only needed data:** A due-date response needs the date, not a password or other **secret**. A secret is a private value that grants access. Keep secrets out of responses, test records and logs.

Validation checks whether a value makes sense. It does not replace a permission check. [OWASP's input validation guide](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html) explains the difference.

## Real example

### A good example: GitHub secret scanning (2023)

- **What happened:** GitHub made secret scanning alerts widely available for public projects on its service.
- **Why:** Secrets can be published by mistake, and an alert can help the owner respond.
- **Lesson:** Keep secrets out of code and reports. If a real secret is exposed, have the owner revoke or replace it; deleting the text is not enough.
- **Source:** [GitHub announcement](https://blog.github.com/news-insights/product-news/secret-scanning-alerts-are-now-available-and-free-for-all-public-repositories/)

## Check yourself

<details>
<summary>Which values check both sides of the upper limit in this example?</summary>
Five should pass; six should be refused.
</details>

<details>
<summary>If a number is valid, does that prove the person can renew the books?</summary>
No. The app still has to check permission.
</details>
