# Security Testing Notes

Learn to check whether a web app protects people and their data. No coding or security experience is needed to start.

**Prefer the website with videos?** Open [the learning site](html/index.html).

## Part 1: Fundamentals

| # | Topic | After reading, you can answer |
|---|---|---|
| 1 | [What is security testing?](<1. Fundamentals of Security Testing/01-what-is-security-testing.md>) | How is checking protection different from checking that a feature works? |
| 2 | [Permission and scope](<1. Fundamentals of Security Testing/02-permission-and-scope.md>) | How do I know what I am allowed to test? |
| 3 | [Web requests and HTTPS](<1. Fundamentals of Security Testing/03-web-requests-and-https.md>) | What does HTTPS protect? |
| 4 | [Identity and permissions](<1. Fundamentals of Security Testing/04-identity-and-permissions.md>) | Why are signing in and getting access different? |
| 5 | [Data and input](<1. Fundamentals of Security Testing/05-data-and-input.md>) | How should a server handle invalid input and private data? |
| 6 | [Planning defensive tests](<1. Fundamentals of Security Testing/06-planning-defensive-tests.md>) | How do I turn a security rule into checks? |
| 7 | [Logs and findings](<1. Fundamentals of Security Testing/07-logs-and-findings.md>) | What evidence belongs in a report? |
| 8 | [Checking a fix](<1. Fundamentals of Security Testing/08-checking-a-fix.md>) | How do I know a fix works without breaking normal use? |

**Short on time?** Read topics 1 and 2 first. Then try the small offline exercise in topic 6.

## Real examples by topic

| Example | What it teaches |
|---|---|
| [Twilio, 2022](<1. Fundamentals of Security Testing/01-what-is-security-testing.md#twilio-2022>) | A working sign-in is not enough to protect data. |
| [Let's Encrypt, 2015](<1. Fundamentals of Security Testing/03-web-requests-and-https.md#a-good-example-lets-encrypt-2015>) | Making HTTPS easier helps teams protect data in transit. |
| [Cloudflare, 2022](<1. Fundamentals of Security Testing/04-identity-and-permissions.md#a-good-example-cloudflare-2022>) | A hardware security key can help stop fake sign-ins. |
| [GitHub, 2023](<1. Fundamentals of Security Testing/05-data-and-input.md#a-good-example-github-secret-scanning-2023>) | Teams can be alerted when they publish a secret by mistake. |
| [Facebook, 2019](<1. Fundamentals of Security Testing/07-logs-and-findings.md#facebook-2019>) | Passwords can leak into internal logs, so test that secrets never get there. |
| [Log4j, 2021](<1. Fundamentals of Security Testing/08-checking-a-fix.md#log4j-2021>) | A first fix can miss a variant, so retest nearby paths and settings. |

Look up unfamiliar words in the [Terminology](Terminology.md).
