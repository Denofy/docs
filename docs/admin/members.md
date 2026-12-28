---
title: Members and messages
description: Accounts, names, badges and messages to everyone.
---

# Members and messages

Accounts, names, badges and messages to everyone.

![The list of members](../images/admin-members.webp#gh-light-mode-only)![The list of members](../images/admin-members-dark.webp#gh-dark-mode-only)

## Members

**Members** finds people by name or email, changes the main group and creates links for new passwords. **Profile fields**, **Labels** and **Badges** shape profiles and topics. A badge has an icon, a shape and a colour, or a small picture of your own. Below the badges you find the ranks, and **Levels** with the XP for each kind of contribution and the switch that turns them off.

**Change** next to a name gives a member another one. The page also lists earlier names. They stay reserved until you choose **Forget**. Under **General** you decide whether members may change their name themselves (off at first), how long they wait between two changes, and how long profiles show the old name. Every change is in the log.

**Notifications** decides what new members hear about from the start. Everybody can change it for themselves, and members who are already here keep their choice.

If somebody lost their second factor, or you locked yourself out, use the [command line](../COMMAND-LINE.md): `member:reset-2fa`, `member:password`.

## Messages to members

**Admin → Messages** writes to all members or to some: by group, last visit, time since joining and number of posts. After writing you see how many get it, and can send a test to yourself. Nothing leaves before you press **Send**.

- As a **private message**, everyone gets a conversation of their own with you. It appears in your list as soon as somebody answers.
- As an **email**, it goes to confirmed addresses only, in small portions. Set how many your mail provider allows per hour. You can stop at any time and send the rest later. A restart doesn't send anything twice.
- **News** by email only go to members who agreed. Turn on **Offer news by email**, and they are asked at sign-up and in their settings. The time of their consent is stored and part of their data export. Every such email has a link that ends them with one click.
- An **important notice** reaches everybody, so use it only for what members must know, such as changed rules or a security problem. Never put advertising in it.
