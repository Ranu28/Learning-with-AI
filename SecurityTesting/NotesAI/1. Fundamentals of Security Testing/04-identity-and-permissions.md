# 4. Identity and permissions

> **In one line:** Checking who you are is different from checking what you may do.

Previous: [Web requests and HTTPS](03-web-requests-and-https.md) | [Terminology](../Terminology.md) | Next: [Data and input](05-data-and-input.md)

## The simple idea

Your library card proves you are a reader, but it does not open the staff office. The card answers one question; the office key answers another.

![Identity and permission are separate checks before a private response](images/identity-and-permission.png)

## Two separate decisions

- **Authentication** checks who you are. A password or a security key is a **credential**, or proof you present. **Multi-factor authentication** asks for different types of proof.
- A **session** lets the app remember that you signed in as you move between pages.
- **Authorization** checks what you may do. The server must apply the rule when it receives a protected request. Hiding a button is not enough.
- **Least privilege** means granting only the access someone needs. In our example, a signed-in reader may see their own history, but that reader is not a staff member.

## Real example

### A good example: Cloudflare (2022)

- **What happened:** Cloudflare reported that some employees fell for deceptive texts but that its systems were not compromised.
- **Why:** Cloudflare required physical security keys for access to its applications; a stolen password was not enough.
- **Lesson:** Check that the stronger sign-in proof is required. Then separately check that signed-in users have only the permissions they need.
- **Source:** [Cloudflare incident report](https://blog.cloudflare.com/2022-07-sms-phishing-attacks/)

## Check yourself

<details>
<summary>Which decision says a reader may view only their own history?</summary>
Authorization.
</details>

<details>
<summary>Does hiding a staff button replace a server-side check?</summary>
No. It only changes what the person sees. The server still needs to enforce the rule.
</details>
