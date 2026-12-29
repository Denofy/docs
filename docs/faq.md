---
title: Questions and answers
description: Short answers to what people ask first about Denofy.
slug: /faq
---

# Questions and answers

## About Denofy

### What does it cost?

Nothing. Denofy is free software under the [MIT license](https://github.com/Denofy/Denofy/blob/main/LICENSE). You only pay for your server and your domain.

### Is it ready for a real forum?

It is in beta. Try it out, but don't rely on it alone yet, and keep [backups](BACKUPS.md) on another machine. The [roadmap](https://github.com/Denofy/Denofy/blob/main/ROADMAP.md) shows what is missing for 1.0.

### Which languages does it speak?

English, German, French and Spanish come along. You can [add others](TRANSLATING.md) with one file.

### Is forum.denofy.com the same as Denofy?

Denofy is the software. [forum.denofy.com](https://forum.denofy.com) is one forum that runs with it, and the place to ask for help.

## Installing

### What do I need?

A Linux server and a domain. The [installer](guide/install.md#put-it-online) takes care of the database, the web server and HTTPS. To look around first, [your own computer](guide/install.md#try-it-on-your-computer) is enough.

### Which databases work?

PostgreSQL, MySQL and MariaDB, see [Server settings](SETTINGS.md#database).

### Can I bring my old forum?

Yes, from phpBB, MyBB, Flarum, XenForo, Discourse, WoltLab, Simple Machines and vBulletin, with members, topics, posts, private messages and most passwords. [Moving from another forum](IMPORT.md) says what comes along and what doesn't.

### Do I need a mail server?

The forum runs without one. But then nobody can choose a new password on their own, and nobody gets news by email. How to set one up is under [Server settings](SETTINGS.md#email).

## Running it

### How do I change the look?

Colours, font and logo: **Admin → Style**. A completely different look: **Admin → Themes**, or [your own theme](guide/theme.md).

### How do I hide a forum from guests?

**Admin → Forums → Permissions**: choose the forum at the left, **Guests** at the top, and set **Read** to **No**. More under [Forums and permissions](admin/permissions.md).

### How do I make somebody a moderator?

Under **Admin → Members**, change the main group. For a single forum, use an [exception](admin/permissions.md#exceptions-for-single-members).

### What helps against spam?

A small calculation or a question at sign-up, a review of first posts and of links from new members, and **Remove as spam**. All of it is under [Rules against spam and trouble](admin/order.md).

### How do I update?

See [Updating](BACKUPS.md#updating). The forum makes a backup before the database changes.

### I'm locked out. What now?

On the server, `sudo denofy member:password YOUR-NAME` sets a new password, and `sudo denofy member:reset-2fa YOUR-NAME` turns off the second factor. All commands are under [Command line](COMMAND-LINE.md).

## Data and privacy

### Does Denofy track anybody?

No. The forum only sets cookies it needs, for example for the login. Its statistics count views as totals per day, without names. Operators can turn on [analytics or ads](admin/services.md) by others. Then you are asked first.

### Is a forum with Denofy legal in my country?

Denofy brings tools for it: legal pages, consent, a download of one's own data, and the deletion of accounts. What applies to you depends on where and how you run your forum. [Data protection](DATA-PROTECTION.md) lists what you should clarify.

## Getting help

### Where do I ask?

In the [forum](https://forum.denofy.com). For mistakes in the software, open an [issue](https://github.com/Denofy/Denofy/issues). Report security holes [in private](https://github.com/Denofy/Denofy/blob/main/SECURITY.md).
