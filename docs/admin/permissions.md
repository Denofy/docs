---
title: Forums and permissions
description: Who can read, write and moderate where.
---

# Forums and permissions

Who can read, write and moderate where.

![The permissions of members in one forum](../images/permissions.webp#gh-light-mode-only)![The permissions of members in one forum](../images/permissions-dark.webp#gh-dark-mode-only)

Everything about permissions is on one page: **Admin → Forums → Permissions**. Choose at the left **where** something should count, everywhere or in one category or forum, and at the top **for whom**. Below is one line for each permission. It says what counts right now and where that comes from. That origin is a link to the line that decides. A blue dot marks places where something is set for the chosen group. **Find a permission** above the list shortens it while you type, and **Undo changes** beside the button for saving takes back what isn't saved.

Whoever can't read a forum can't write or moderate there either. The other lines then say that they don't count without “Read”.

| Choice | What it means |
| --- | --- |
| **Not set** | What counts further up decides. The line says what that is, for example “No · as in “Rooms”” or “Yes · standard” |
| **Yes** | Allowed |
| **No** | Not allowed through this group. Another group of the same member can still allow it |
| **Never** | Not allowed, whatever other groups, forums or exceptions say. Only full administrators aren't held back |

- **Follow** lets a forum take over what is set above it: first its own settings count, then those of the forum or category above, then what is set everywhere, then the standard. New forums do this. Forums from before version 0.10 stand on their own until you press **Follow**. The page of a category lists the forums that don't follow it, and **Let all follow** changes that for all of them. What is set in them stays.
- **Start over here** removes what is set for groups in a forum and lets you choose again who can use it. With the first choice it follows the one above in everything.
- **A new forum** asks who can use it: everybody, everybody with topics only from the team, only members, or only the team. Change the details afterwards.
- The page of a forum lists who can read, write and moderate there.
- Without any settings, a forum can be read by everyone, and all members can write.
- If a group can't read a forum, nothing of it appears anywhere: not in search, lists, feeds, notifications or the API.
- Forums can stand inside others, up to five levels deep.
- A subforum is only visible to those who see the forum above it.
- Hints, voting and a symbol are set on the page of the forum as well.
- **Questions** for new topics can be a text, a number, a choice, several choices or a box to tick, each required or not. **Change the questions** opens a page of its own for them.
- **Members can vote for answers** puts the best answers first. Accepted solutions stay on top.
- **Private topics** suits support and applications: members see only their own topics, guests none. Whoever may moderate the forum sees all, and administrators do. Search, lists, counts, feeds, notifications and the API follow the same rule. If you turn it off, all topics become visible to everyone who can read the forum.

The tabs at the top of the page:

- **Compare** shows all groups side by side in one place, or one group in all forums. Bold means that it is set exactly there, and a click on an answer leads to its line.
- **Check a member** lists everything a member can and can't do in a forum. Click on a line to see why: which group, which forum, a ban, a missing confirmation.
- **Copy** takes the permissions of one forum over to others, and shows first what will change.

**Own posts, polls and files** decides who can edit and delete their own posts and for how long, attach files, create polls, vote, react and start private messages. Without a setting, all members can do that. A setting for a forum counts more than the one for everywhere.

## Parts of moderating

“Moderate” is made of single parts. As long as nothing else is set they follow it, so moderators can do what they always could. Change them under **Moderating**, everywhere or for one forum or category:

- change posts of others and see earlier versions
- remove and restore topics and posts
- lock topics, reply in locked ones, set slow mode
- pin topics
- move, split and merge topics
- approve posts, decide about reports and objections
- stop a member from replying in a topic
- choose solutions and labels in topics of others
- read private topics of others
- publish topics and replies later
- write without approval and waiting times
- delete for good what is in the bin. This one never comes with “Moderate”, it has to be allowed by name

What the team does with members doesn't belong to a forum: warn, ban, remove spammers, write notes and set levels, give badges, handle reports of illegal content, see hidden profiles, change all events, invite at any time, give official answers, write without speed limits. Team groups have all of it at first. Take away single ones, or give them to another group, under **Everywhere → Work of the team**.

## Exceptions for single members

- **A moderator for one forum:** choose the forum at the left and **Single members** at the top, then add the name. In a category, it counts for all forums that follow it.
- **Everything else:** press **Change** beside the name, or **Change exceptions** on the page of the member. Any right can be “Yes” or “Never”, everywhere or in one place.
- Required two-factor login counts for them, too: without it, rights to moderate are on hold.
- Members find their exceptions in the data they can download.
