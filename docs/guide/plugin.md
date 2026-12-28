---
title: Create a plugin
description: Write your first Denofy plugin step by step, from an empty folder to a page of its own.
---

# Create a plugin

A plugin adds something new to your forum. In Denofy, plugins are called **extensions**, and that is the name you see in the admin area and in the commands.

In this guide you build one that greets people, has a page of its own, and stops posts that are too short.

> Plugins can do everything the server can. Try yours on your own computer first, and only install plugins from people you trust.

## Before you start

You need Denofy on your computer, see [Install Denofy](install.md#try-it-on-your-computer). In the folder `Denofy`, create the folder `own` once. Whatever you put there stays yours, and updates don't touch it:

```bash
mkdir -p own
```

## 1. Create it

```bash
npm run denofy -- extension:new my-plugin
```

You now have two files:

```
own/extensions/my-plugin/
  extension.json   name, description, version
  index.ts         what the plugin does
```

## 2. Switch it on

1. Start the forum with `npm run dev`. That way it restarts by itself when you change your code.
2. Log in as administrator and open **Admin → Extensions**.
3. Press **Switch on** beside `my-plugin`.

Open the first page of the forum. **Hello!** stands above the forums. That is your plugin.

## 3. Understand the code

This is `index.ts`:

```ts
import { html, type Extension } from "../../src/extension.ts";

export default {
  setup(api) {
    api.settings([{ name: "text", label: "Text", value: "Hello!" }]);
    api.block("home.top", () => html`<p class="note">${api.option("text")}</p>`);
  },
} satisfies Extension;
```

- `setup` runs when the plugin starts. Everything it can do comes from `api`.
- `api.settings` asks administrators something. The forum builds the page for it. You find it under **Admin → Extensions**, where you can change the text right away.
- `api.block` shows something in a place of a page. `home.top` is the top of the first page.
- `api.option` reads the answer to a setting.
- `` html`…` `` makes text safe. If somebody enters `<script>`, it appears as text and does nothing.

## 4. Add a page

Put these lines below `api.block`, inside `setup`:

```ts
api.get("/hello", (c) => api.page(c, "Hello", html`
  <p>Hello ${c.user ? c.user.username : "guest"}, nice to see you!</p>
`));
api.nav("/hello", "Hello");
```

Save the file and reload the forum. There is a new entry in the menu, and it leads to your page.

`c` is the visit: who is there and what they asked for. Without a login, `c.user` is empty.

> Everybody can open this page. If only members should see it, begin with `c.need()`, and for administrators with `c.needAdmin()`. The forum can't know who your page is meant for.

## 5. Refuse short posts

Add another line inside `setup`:

```ts
api.check((text) => text.trim().length < 10 && "Please write a little more.");
```

Whoever writes fewer than ten characters now sees this sentence, and the post isn't saved. The team is not asked, so try it with an ordinary member. In the sample content, that is `Jonas`.

## 6. Give it a name

Fill in `extension.json`. The name and description appear in the admin area:

```json
{
  "denofy": 1,
  "name": "Warm welcome",
  "description": "Greets people and asks for more than one word.",
  "version": "1.0.0",
  "author": "Your name"
}
```

Leave `denofy` at `1`. It says which version of the plugin interface you use.

## The whole plugin

```ts
import { html, type Extension } from "../../src/extension.ts";

export default {
  setup(api) {
    api.settings([{ name: "text", label: "Text", value: "Hello!" }]);
    api.block("home.top", () => html`<p class="note">${api.option("text")}</p>`);

    api.get("/hello", (c) => api.page(c, "Hello", html`
      <p>Hello ${c.user ? c.user.username : "guest"}, nice to see you!</p>
    `));
    api.nav("/hello", "Hello");

    api.check((text) => text.trim().length < 10 && "Please write a little more.");
  },
} satisfies Extension;
```

## Put it on your server

Copy the folder `my-plugin` to the server:

| Installed | Folder | Afterwards |
| --- | --- | --- |
| With the installer | `/opt/denofy/own/extensions/` | `sudo denofy restart` |
| With Docker | `own/extensions/` beside `compose.yaml` | `docker compose restart forum` |

Then switch it on under **Admin → Extensions**. To give it to others, see [Check, pack and share](sharing.md).

## If something doesn't work

| Problem | What helps |
| --- | --- |
| The plugin isn't in the list | The folder needs an `extension.json`. Names of folders have only small letters, digits and hyphens |
| It shows an error when you switch it on | The message names the reason. The forum goes on without the plugin |
| A change has no effect | Restart the forum. `npm run dev` does that by itself, `npm start` doesn't |
| The forum is broken | Start it with `SAFE_MODE=1 npm start`. All plugins are off then, and you can switch yours off |

More about this is in [Finding mistakes](debugging.md).

## Where to go from here

- [A plugin with a page and a form](plugin-page.md): the next step, with a table and permissions
- [Plugin recipes](plugin-recipes.md): short pieces to copy
- [Check, pack and share](sharing.md)
- [Plugin reference](../EXTENSIONS.md): all functions, places on pages, events and kinds of settings
- Three small plugins to read: [word-filter](https://github.com/Denofy/Denofy/blob/main/extensions/word-filter/index.ts), [info-box](https://github.com/Denofy/Denofy/blob/main/extensions/info-box/index.ts) and [copy-code](https://github.com/Denofy/Denofy/blob/main/extensions/copy-code/index.ts). A larger one with pages and uploads: [plugin-page](https://github.com/Denofy/Denofy/blob/main/extensions/plugin-page/index.ts)
- [Translating](../TRANSLATING.md) the texts of your plugin
