# 6. Planning defensive tests

> **In one line:** Turn each protection rule into a small check with an expected result.

Previous: [Data and input](05-data-and-input.md) | [Terminology](../Terminology.md) | Next: [Logs and findings](07-logs-and-findings.md)

## The simple idea

To check a library door, write down who should get in and who should not. Testing only the people who should get in leaves half the rule unchecked.

## From rule to evidence

1. **Name the rule:** Only the reader named on a private record may read it.
2. **Pick made-up cases:** The owner is allowed. A different reader and someone who is not signed in are denied.
3. **Write the expected result first:** A denial must not include the private record.
4. **Record what you observed:** A failing check is worth investigating. If you did not run a check, mark it as untested.

## Try it offline

Use Node.js to run these checks on an in-memory permission rule. They do not start a web server or connect to one. From the learning library's root folder, run:

```powershell
node --test 'SecurityTesting\NotesAI\source\library-rules.test.mjs'
```

Expect three passing checks. This tests a small function, not a real app. On a real project you would also verify that all the places that return private records use the same rule.

## Real example

### A good example: OWASP verification standard (2025)

- **What happened:** The Open Worldwide Application Security Project (OWASP) published version 5.0.0 of its Application Security Verification Standard.
- **Why:** Developers and testers benefit from written requirements they can refer to and check.
- **Lesson:** Use a written requirement for each check. A result such as “looks secure” is not specific enough.
- **Source:** [OWASP verification standard](https://asvs.owasp.org/)

## Check yourself

<details>
<summary>Why should you write the expected result before you run a test?</summary>
It gives you a clear rule for deciding whether the result is right.
</details>

<details>
<summary>Does the offline check prove an entire web app is safe?</summary>
No. It checks one rule in isolation.
</details>
