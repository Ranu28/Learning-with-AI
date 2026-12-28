# 7. Logs and findings

> **In one line:** Record enough to explain what happened without sharing private data, then report each problem so the owner can act on it.

Previous: [Planning defensive tests](06-planning-defensive-tests.md) | [Terminology](../Terminology.md) | Next: [Checking a fix](08-checking-a-fix.md)

## The simple idea

When a reader's card is refused at the staff office door, the library can write in a book: "10:42, card 17, staff door, refused". That note helps staff spot a problem later. It should never say the card's PIN.

An app **log** is the same kind of book: a record of events the app observed. When you test, logs help you answer "did the protection actually happen, and would anyone notice?"

![An unsafe log line copies secrets; a safe one records only what is needed](images/safe-log-entry.png)

## What a good app records

The OWASP Logging Cheat Sheet lists events worth recording. For a beginner, these four matter most:

| Event | Library example |
|---|---|
| Sign-in success and failure | Reader 17 signed in; reader 17 typed a wrong password three times |
| Access denied | Reader 17 asked for reader 42's history and was refused |
| Input that broke the rules | A due date of "yesterday-ish" was rejected |
| Higher-risk actions | A staff member changed someone's permissions |

Each entry should answer: **when**, **who** (a label, not a password), **what was tried**, and **what the app decided**.

## What must stay out of logs

- Passwords and **access tokens** (values that grant access, like a sign-in pass the app hands out).
- Full private records, such as someone's whole borrowing history.
- Anything you would not want a staff member without permission to read. Logs are often seen by more people than the data itself.

A test for this is simple: sign in with a made-up account using an unusual test password, such as `Purple-Test-Password-7`. Then search the logs you are allowed to read for that text. It should not appear anywhere.

## Turning a result into a finding

A **finding** is one problem you found, written so that someone else can understand and repeat it. **Evidence** is the information that supports a finding. **Impact** is the harm the problem could cause.

Here is a fictional finding:

```text
Finding: Refused requests are not logged
Where: Borrowing history page, test environment
Steps: Signed in as test reader A, asked for test reader B's history
Expected: Request refused and one safe log entry written
Observed: Request refused, but no log entry appeared
Impact: Staff might miss someone repeatedly trying to read other histories
Severity: Medium
Next check: Confirm one entry appears and contains no private data
```

A missing entry may also mean you looked in the wrong place. State what you actually checked and what you have not confirmed.

## How serious is it?

**Severity** is how urgently a finding needs attention. Teams often judge it from two questions: how easy is it to cause, and how bad is the harm?

| Example | Easy to cause? | Harm | Severity |
|---|---|---|---|
| Any reader can read any other reader's history | Yes | Private data exposed | High |
| Refusals are not logged | Not a direct attack | Attacks may go unnoticed | Medium |
| An error page shows the app's version number | Yes | Gives small hints to an attacker | Low |

These ratings are examples. Many teams use a formal scale, but the two questions above are the core idea.

## Report it privately

Send security findings only to the people who own the system, using the channel they asked for. Do not post them publicly before the owner has fixed them. For example, Apache's logging project asks people to report security problems privately by email and to report one finding per message.

## Real examples

### Facebook (2019)

- **What happened:** During a routine security review in January 2019, Facebook found that some user passwords had been stored in a readable format in its internal data storage systems. It estimated that hundreds of millions of Facebook Lite users and tens of millions of other Facebook users were affected, and later added millions of Instagram users.
- **Why:** Its sign-in system was designed to make passwords unreadable, but some passwords were still kept in readable form internally. A later update said additional logs of Instagram passwords were found.
- **Lesson:** Test that secrets never reach logs, even internal ones. Facebook said it found no evidence that anyone abused or improperly accessed them, but the passwords should never have been readable.
- **Source:** [Meta newsroom: Keeping Passwords Secure](https://about.fb.com/news/2019/03/keeping-passwords-secure/)

### A good example: OWASP logging guidance

- **What happened:** OWASP publishes free guidance on which events an app should record, and which data to leave out.
- **Why:** A web server log alone may not record why the app made a particular decision, such as refusing access.
- **Lesson:** Check both sides: the important event is recorded, and the entry contains no secrets.
- **Source:** [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

## Check yourself

<details>
<summary>What belongs in a report: the test account label or its password?</summary>
The test account label. Leave out the password.
</details>

<details>
<summary>Does one denied action prove an attack happened?</summary>
No. The denial is one recorded event. Someone may simply have made a mistake. You need more evidence, such as many denials in a row.
</details>

<details>
<summary>How can you check that passwords do not end up in the logs?</summary>
Sign in with a made-up account and an unusual test password, then search the logs you may read for that text. It should not appear.
</details>

<details>
<summary>Why should a finding include "Expected" and "Observed"?</summary>
So that someone else can see exactly what went wrong and repeat the check.
</details>
