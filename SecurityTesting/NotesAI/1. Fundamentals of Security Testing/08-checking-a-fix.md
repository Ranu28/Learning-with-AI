# 8. Checking a fix

> **In one line:** Repeat the failed check, make sure normal use still works, and look for the same problem nearby.

Previous: [Logs and findings](07-logs-and-findings.md) | [Terminology](../Terminology.md) | Next: [Start](../README.md)

## The simple idea

After the library fixes the staff door, you check that it stays shut for readers but still opens for staff. A door that never opens is not a useful fix. And if the back door to the staff office has the same lock, you check that one too.

![Check the blocked case, the allowed case and nearby paths before calling a fix done](images/fix-retest.png)

## Retest both sides

1. **Repeat the original check.** Use the same made-up data and steps from the finding, and record the result.
2. **Check the nearby allowed case.** For the finding in topic 7, make sure the reader can still see their own history, and that the refusal is now logged without private data.
3. **Look for variants.** A **variant** is the same problem in a slightly different place. If one page leaked another reader's history, check the other ways the app returns that history, such as a download or a phone app screen.
4. **Ask what caused it.** The **root cause** is the underlying reason it happened, not just the symptom you saw. "The history page forgot to check the owner" is a symptom. "Each page writes its own permission check" is a root cause.
5. **Keep a regression test.** A **regression test** is a repeatable check that can catch the problem if it returns. The offline check in topic 6 is a small example.
6. **Write down what is still untested.**

## Reading the results

Imagine a made-up app that had two problems before its fix: it showed other readers' histories, and it did not log refusals.

| Check | Before the fix | Good fix | Too strict |
|---|---|---|---|
| Reader A asks for reader B's history | Shown (bad) | Refused | Refused |
| Reader A asks for their own history | Shown | Shown | Refused (bad) |
| Refusal appears in the log | No | Yes | Yes |

Only the middle column passes every check. The "too strict" fix closes the hole but breaks normal use.

## Real examples

### Log4j (2021)

- **What happened:** In December 2021, a serious weakness in Log4j, a widely used Java logging library, was fixed in version 2.15.0. Apache then found that this fix was incomplete in certain non-default configurations, and a second weakness was fixed in version 2.16.0.
- **Why:** The first fix closed the reported path, but another path to a similar problem remained in some setups.
- **Lesson:** After a fix, test variants and unusual settings, not only the exact steps in the original report.
- **Source:** [Apache Logging Services security page (CVE-2021-45046)](https://logging.apache.org/security.html)

### A good example: NIST secure development guidance (2022)

- **What happened:** The US National Institute of Standards and Technology (NIST) published a set of secure development practices.
- **Why:** Teams need ways to reduce security weaknesses and stop them from coming back, not just repair each symptom.
- **Lesson:** Pair each fix with a lasting check and look for the same root cause elsewhere in your own code.
- **Source:** [NIST Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final)

## Check yourself

<details>
<summary>If everyone is now refused access, did the fix work?</summary>
No. The allowed case must still work.
</details>

<details>
<summary>What does a regression test tell you?</summary>
It helps detect the specific old problem if it returns. It does not test everything else.
</details>

<details>
<summary>What lesson does the Log4j 2.15.0 fix teach?</summary>
A fix can close the reported path but miss a variant. Test nearby paths and different settings too.
</details>
