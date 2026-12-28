---
title: Pictures
description: Descriptions for people who can't see them, and pictures from other sites.
---

# Pictures

Descriptions for people who can't see them, and pictures from other sites.

![The settings for pictures from other sites](../images/pictures.webp#gh-light-mode-only)![The settings for pictures from other sites](../images/pictures-dark.webp#gh-dark-mode-only)

## Descriptions of pictures

People who can't see a picture have its description read to them. Under **Admin → Settings → Posts** you choose whether descriptions are voluntary, as at first, or required. Whether you have to require them depends on who runs the forum and where.

If they are required:

- New pictures in posts, messages, events, own pages and albums need a description or the tick **Only decoration**. The name of a file, such as `IMG_1.jpg`, doesn't count. Without one, the forum says what is missing and keeps the text.
- In the editor, a dashed frame marks pictures that still need one.
- Pictures that are already there stay, also when their post is changed. Pictures in quotes are not checked.
- Programs that use the [API](../CONNECTING.md#api) have to send descriptions, too.

## Pictures from other sites

A picture that lies elsewhere is loaded by every reader's browser from there, and the other site learns their IP addresses. **Admin → Pictures** can change that: your server fetches each picture once and shows its own copy. New forums start with it. It needs space and traffic, so older forums have to turn it on themselves. You set how much space it may use; what nobody looks at goes after 30 days. The copies are in the folder `pictures` next to the database and don't belong in a backup.
