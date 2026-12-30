---
title: Connecting and extending
description: Logins, webhooks, extensions and themes, and what comes along.
---

# Connecting and extending

Logins, webhooks, extensions and themes, and what comes along.

![The extensions that come with Denofy](../images/extensions.webp#gh-light-mode-only)![The extensions that come with Denofy](../images/extensions-dark.webp#gh-dark-mode-only)

- **Logins:** accounts of other services log in here, or your wiki and shop use the accounts of the forum. This is also where you let members [connect AI assistants](../guide/assistants.md) and other programs, and block single ones
- **Webhooks:** tell a chat or your own program what happens
- **Extensions:** add functions. They can do everything the server can, so only use code from people you trust
- **Themes:** can't run programs. You can share your own as one file

## Extensions that come along

They are part of Denofy and off at first. Switch them on under **Admin → Extensions**:

| Extension | What it adds |
| --- | --- |
| **Copy code** | A button that copies code from posts |
| **Info box** | A box with your own text above or beside the forums, for everyone or only for guests |
| **Word filter** | Replaces unwanted words with asterisks, in everything written from then on |
| **Minecraft** | The status of your servers (Java Edition), levels, and the theme Pixel Meadow. Not an official Minecraft product |
| **Plugins and themes** | A [catalogue](catalogue.md) where members share their work |

## What an extension leaves behind

An extension that is off keeps its data, so that nothing is missing when you switch it on again. If you no longer need it, **Admin → Extensions** shows it under **What is left of extensions that are off**. **Delete the data** removes its tables, settings and what members have chosen. Only a backup brings them back. Until then, the export of personal data says that this extension may know more.

## Themes that come along

**Standard** and **Classic**, each in blue and green, light and dark. **Admin → Themes** changes them with one click, and **Try out** shows a theme only to you.

## New versions and the catalogue

**Admin → Extensions** and **Admin → Themes** can look at [the catalogue](https://forum.denofy.com/plugins): press **Look now**, or **Look once a day**. You then hear about new versions of what you use. That server sees the address of yours, but nothing about your forum or its members.

**Themes** from the catalogue are added and updated with one click, because they can't run programs. **Extensions** can do everything the server can, so you still put them there yourself.

## Groups from a login service

If a club or company manages its members elsewhere, groups can follow. Under **Admin → Logins**, open **Groups** at the service and write one line for each:

```text
club-members = Members of the club
board = Board
```

At the left is the name there, at the right the group here. Members enter and leave these groups at every login. Whoever you add by hand stays, and groups of the team can't be given this way. If the service doesn't say it in `groups`, enter the name of the claim, for example `realm_access.roles` for Keycloak.

## Comments below your articles

Your blog or website can show comments from the forum below its articles. Everybody reads them there, and writes them here as a member. With the first comment, an article gets a topic of its own.

1. Under **Admin → Comments elsewhere**, enter the address of the website, the forum for the topics, and the member who starts them. An account just for this makes clear where they come from.
2. Put the lines you then see into the page, where the comments should stand:

```html
<div data-denofy-comments></div>
<script src="https://forum.example.org/static/comments.js" async></script>
```

- The forum has to be readable for guests, otherwise nothing appears.
- An article is recognised by its address. If it has several, name the main one with `data-url="https://…"`.
- `data-look="light"` or `data-look="dark"` sets the colours. Otherwise they follow the visitor's device.
- If your website has a Content Security Policy, allow the address of the forum in `script-src` and `frame-src`.

## Making your own

- [Create a plugin](../guide/plugin.md) and [create a theme](../guide/theme.md), step by step
- [API and webhooks](../CONNECTING.md), for programs outside the forum
