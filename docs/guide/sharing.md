---
title: Check, pack and share
description: Find mistakes in your Denofy plugin or theme, make one file of it, and give it to others.
---

# Check, pack and share

Your plugin or theme works for you. Three steps, and it also works for others.

## 1. Check it

```bash
npm run denofy -- extension:check my-plugin
```

```bash
npm run denofy -- theme:check my-theme
```

A **Mistake** stops it from working. A **Hint** is worth a look, but can be fine. The code of your plugin is only read, never run.

| For plugins | For themes |
| --- | --- |
| Mistakes in `extension.json` and in the code | Mistakes in `theme.json` and `theme.css` |
| Imports that don't exist, or that can change with updates | Names that don't exist, which the forum would silently ignore |
| Files that are missing or that browsers don't get | Text that is hard to read, with the numbers |
| Texts without translation | Colours in CSS that don't exist |
| Data about members that is neither exported nor deleted | |
| Forms that never ask who is there | |
| Files with passwords | |

Not everything can be found that way. [Tests](testing.md) find more, and run by themselves. Try it yourself, too:

- as a guest, as an ordinary member, and as an administrator
- in light and dark, and on a phone
- plugins: switch it off and on again. Nothing should be lost, and nothing should stay behind on the pages
- plugins with tables: with PostgreSQL and with MySQL or MariaDB, if you can

## 2. Describe it

People see these fields first. They are in `extension.json` or `theme.json`:

```json
{
  "name": "Guestbook",
  "description": "A page where members leave a short greeting.",
  "version": "1.0.0",
  "author": "Your name"
}
```

For every new version, raise the number. That is how forums notice that there is something new:

- `1.0.0` → `1.0.1`: something is repaired
- `1.0.1` → `1.1.0`: something is new
- `1.1.0` → `2.0.0`: something works differently, and people should read about it first

Plugins can also have a `"homepage"`, for example the address of your project on GitHub.

## 3. Pack it

```bash
npm run denofy -- extension:pack my-plugin
```

```bash
npm run denofy -- theme:pack my-theme
```

You get `my-plugin-1.0.0.zip` or `my-theme-1.0.0.theme.json`, beside the folder. With `--to folder`, it goes somewhere else. Hidden files of Git and editors, and `node_modules`, stay out.

## 4. Give it to others

**In the catalogue:** forums can have a page **Plugins and themes**, and ours is at [forum.denofy.com/plugins](https://forum.denofy.com/plugins). Upload the file there. Other forums can then find it, and hear about your new versions.

**Yourself:** put the file on your website, or the folder on GitHub.

This is what the others do with it:

| | |
| --- | --- |
| Plugin | Unpack the ZIP file in `own/extensions/`, restart the forum if an older version was there, and switch it on under **Admin → Extensions** |
| Theme | Add the file under **Admin → Themes → Add a theme** |

## When people use it

- **Keep names.** Settings, widgets and tables are found by their names. If you rename one, what people entered is gone.
- **Only add to `tables`.** Every step runs once. A changed old step never reaches forums that have it already.
- **Say what you send.** If your plugin talks to other servers, write into the description which ones, and what they learn.
- **Say which license it has,** or nobody knows whether they may change it.

## Where to go from here

- [Plugin reference](../EXTENSIONS.md) and [theme reference](../THEMES.md)
- [Translating](../TRANSLATING.md) your plugin
