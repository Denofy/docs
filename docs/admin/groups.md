---
title: Groups and administrators
description: Groups people join, limits, and administrators for single areas.
---

# Groups and administrators

Groups people join, limits, and administrators for single areas.

![The list of groups](../images/groups.webp#gh-light-mode-only)![The list of groups](../images/groups-dark.webp#gh-dark-mode-only)

## Groups

Everyone has one main group: Members, Moderators, Administrators or a team group of your own. It is set under **Members**. In addition, members can be in any number of other groups and have the rights of all of them.

On the page of a group you decide how to get in: only through you, on request, freely, or automatically with a number of posts, days and reactions. Nobody becomes a moderator by joining a group on their own, not even in part. Members can leave such groups again, so use an exception on the account if somebody should never do something.

A new group starts with the rights of members, a new team group with those of moderators. Check the forums that should be different.

**Who may mention this group** lets nobody, the team, its members or everyone write `@name-of-the-group`. Everybody in it is then notified, if they may read the post. Off at first.

Members who log in with another service can get their groups from there, see [Groups from a login service](extending.md#groups-from-a-login-service).

Limits for files, the colour of names and the icon of a team group are set in the list of groups, under **Look and uploads**. Instead of a drawn icon, a team group can have a small picture of its own, such as a favicon.

## Limited administrators

Somebody can look after the design without seeing the members. Create a group, open its **Permissions** and tick the areas under **Administration**: general, looks and pages, forums, members, moderation. Then make it the main group of that person.

- They see only their areas, and nothing else opens, not even with the address.
- They can't give anyone more than they have themselves, no matter whether through a group, a category, a forum that moves or an exception. They can't change full administrators, their own group or groups that can do more than they can. Forums they can't read don't appear.
- Logins, webhooks, extensions and system stay with full administrators, because they lead to everything else.
- Required two-factor login counts for them, too. API keys never administer.
- One full administrator always remains.
