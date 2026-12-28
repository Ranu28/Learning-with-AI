# 3. Web requests and HTTPS

> **In one line:** The browser asks, the server replies, and HTTPS protects that conversation.

Previous: [Permission and scope](02-permission-and-scope.md) | [Terminology](../Terminology.md) | Next: [Identity and permissions](04-identity-and-permissions.md)

## The simple idea

At a library desk you ask for a title and the librarian answers. On the web, the browser sends the **request**, and the server sends a **response**.

![Animated request, server check and response between a browser and server](images/request-cycle.gif)

## What the messages tell you

**HTTP** is the set of rules for these messages. The response includes a **status code**, a short number that tells you the outcome. For example, `200` usually means the request succeeded; `403` means the server understood the request but refuses it.

**HTTPS** uses encryption to make the conversation unreadable to people listening in. It also helps the browser verify that it is talking to the named site and protects the messages from being changed in transit. HTTPS does not decide whether you may view a particular record. That decision still belongs to the app.

[Read the request-and-response explanation on MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview).

## Real example

### A good example: Let's Encrypt (2015)

- **What happened:** Let's Encrypt opened its public beta, allowing site owners to get free certificates without an invitation.
- **Why:** It wanted HTTPS to be easier for website owners to set up and manage.
- **Lesson:** Protect data while it travels, then check the app's access rules separately.
- **Source:** [Let's Encrypt announcement](https://letsencrypt.org/2015/12/03/entering-public-beta/)

## Check yourself

<details>
<summary>Which side normally sends the first request?</summary>
The browser.
</details>

<details>
<summary>Does HTTPS decide who may read a library record?</summary>
No. It protects the conversation. The app still has to decide who may see the record.
</details>
