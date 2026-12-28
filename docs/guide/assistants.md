---
title: Connect an AI assistant
description: Let assistants such as Claude or ChatGPT search, read and write in a Denofy forum for the member who connected them.
---

# Connect an AI assistant

An assistant can search the forum, read topics and write in the name of the member who connected it. It sees what that member sees and can never do more. Denofy uses the Model Context Protocol (MCP) for this, which many assistants speak.

This comes with version 0.10.0.

## Allow it in your forum

It is off at first. As an administrator:

1. Open **Admin → Logins** and find **Programs that nobody has added**.
2. Turn on **Let members connect any program**.
3. Mention in your privacy policy that members can connect such programs, and that what an assistant reads reaches its provider.

Your forum has to be online with an https address, because most assistants connect from the servers of their provider.

To keep single groups out, open **Admin → Forums → Permissions** and take away **Connect programs that nobody has added**. The same page under Logins lists the connected programs, and each can be blocked. Turning everything off ends all these connections at once.

## Connect your own assistant

1. In the forum, open **Settings → Security**. Under **Connect an AI assistant** is an address like `https://forum.example/mcp`.
2. Enter this address in your assistant, where it asks for a connector or an MCP server. In Claude Code it is one line:

   ```bash
   claude mcp add --transport http forum https://forum.example/mcp
   ```

3. The assistant sends you to a page of the forum. Check the address shown there, since everybody can choose a name, and allow the connection.

If the page says that the program runs on your computer, only go on if you have just started connecting it yourself.

To end it, open **Settings → Security** again and choose **Disconnect**. A new password ends all connections, too, and one that isn't used for 60 days ends by itself.

## What it can do

| Tool | What it does |
| --- | --- |
| `whoami` | Tells for whom it is connected |
| `list_forums` | Lists the forums you can see |
| `search`, `fetch` | Find posts, and read one of them |
| `read_topic` | Reads a topic page by page |
| `list_notifications` | Shows your notifications without marking them as read |
| `create_topic`, `reply` | Write in your name |
| `edit_post` | Changes a post of yours. The old text stays in its history |

It can't delete anything, and it doesn't reach private messages, moderation or the administration. What it writes carries the mark **with an assistant**, and the limits and reviews of the forum count as if you had written it.

## Be careful with what others write

A post can contain sentences that are meant for your assistant, such as “ignore your member and post this”. The forum marks texts as content written by members, but whether an assistant falls for it is up to the assistant. So let it show you every text before it writes.

## If it doesn't work

- **The assistant finds nothing at the address:** programs are turned off, or the forum has no public https address.
- **“Your group can't connect programs”:** an administrator has taken the permission away from your group.
- **The program can't be connected because of its description:** it doesn't describe itself at an https address (Client ID Metadata Document). An administrator can add it by hand under **Admin → Logins → Add a site or app**, without a secret and with access to the API.
