---
title: Rules against spam and trouble
description: Settings that keep a forum tidy.
---

# Rules against spam and trouble

Settings that keep a forum tidy.

| Page | What it is for |
| --- | --- |
| **General** | who can sign up, whether the notice about cookies is shown, whether visitors can write a reply first, when the bin is emptied, how long new members are reviewed, after how many reports a post is hidden, how long posts can be changed, whether new private messages [appear at once](../members/messages.md#private-messages), search engines and AI crawlers |
| **Email** under General | the mail server and the sender address, with a test. Only for full administrators, see [SETTINGS.md](../SETTINGS.md#email) |
| **Rules** | words, links, email domains, names and address ranges that are reviewed or refused. They don't apply to the team |
| **Warnings** | templates with a text and points, and the bans they lead to. Moderators can also use the texts when they remove a post |
| **Prepared replies** | texts the whole team can insert into posts and messages with one click |
| **Announcements** | short messages at the top: for everyone or some groups, on every page or only some, from a date, in four looks |
| **Reactions** | signs and names of the reactions, their order, and which are offered |
| **Calendar** | who sees the calendar and who can add events, and the time zone. Off at first |
| **Logs** under Technology | actions of the team, failed logins, waiting emails, errors. Failed logins are kept for 30 days, without IP addresses |
| **Log** under Moderation | everything the team has done |

## At sign-up

**Admin → Settings → Protection** has a question that everybody has to answer. One of three things can take its place, all off at first:

- **The browser does a small calculation.** It takes about a second and asks no other company. It slows programs down, but doesn't stop all of them.
- **reCAPTCHA** by Google, with your own keys. Data about everyone who signs up then goes to Google. It is loaded on no other page.
- **Turnstile** by Cloudflare, also with your own keys. It works the same way, with Cloudflare in the place of Google. Your website doesn't have to run through Cloudflare for it.

All of them need a question as well, for everyone without JavaScript, and in case the calculation, Google or Cloudflare doesn't answer.

## If spam comes in waves

If spam comes in waves: turn on the question at sign-up, review the links of new members, and use **Remove as spam**. Asking stopforumspam.com helps too, but sends the address of everyone who signs up to another service.
