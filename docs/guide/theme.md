---
title: Create a theme
description: Give your Denofy forum its own colours, fonts and layout, and share it as a single file.
---

# Create a theme

A theme decides how the whole forum looks: colours, fonts, corners and layout. You need no programming for it, only a text editor.

## Do you need a theme at all?

For your own colours, a logo or another font, open **Admin → Style**. You can change all of that there without a single file. **Download my style as a theme** on **Admin → Themes** even makes a theme of it for other forums.

A theme of your own is worth it if you want to decide about everything, or keep and share your design.

## Before you start

You need Denofy on your computer, see [Install Denofy](install.md#try-it-on-your-computer). In the folder `Denofy`, create the folder `own` once. Whatever you put there stays yours, and updates don't touch it:

```bash
mkdir -p own
```

## 1. Create it

```bash
npm run denofy -- theme:new my-theme
```

This copies the theme your forum uses now, so you begin with something that works:

```
own/themes/my-theme/
  theme.json   colours, fonts, layout
  theme.css    your own CSS, optional
```

## 2. Try it out

1. Start the forum with `npm start` and log in as administrator.
2. Open **Admin → Themes** and press **Try out** beside `my-theme`.

Only you see it now. Everybody else keeps the old look until you press **Use**.

## 3. Change the colours

Open `theme.json`. The colours for the light look are under `light`, those for the dark one under `dark`. Change a few of them:

```json
"light": {
  "accent": "#9a3412",
  "btn": "#9a3412",
  "wash": "#fff1e8"
},
"dark": {
  "accent": "#fdba74",
  "btn": "#b45309",
  "wash": "#3b2314"
}
```

Then reload **Admin → Themes**. That page reads the file again. You have to do this after every change, unless you started the forum with `npm run dev`: then it notices changes by itself, and you only reload the page you look at.

Do you also see `my-theme: Green`? The theme you copied comes in two colours, and the second one is under `variants` at the end of the file. Delete that part if you don't need it, together with the comma before it.

These are the most important ones:

| Name | What it colours |
| --- | --- |
| `bg` | The page behind everything |
| `panel` | Boxes, posts and menus |
| `ink`, `soft` | Text, and less important text |
| `accent` | Links and what is selected |
| `btn`, `btnink` | Buttons and the text on them |
| `wash` | The background of what is selected |

Always write colours as `#rrggbb`. What you leave out comes from the theme Standard.

## 4. Change the layout

These lines are in `theme.json`, too:

| Line | Values |
| --- | --- |
| `"layout"` | `"top"`: menu in the header. `"side"`: menu at the side |
| `"header"` | `"plain"`: calm. `"color"`: in the colour `bar`, with white text |
| `"posts"` | `"flow"`: author above the text. `"column"`: author beside it, with a large picture |
| `"corners"` | How round the corners are, from `0` to `32` |
| `"font"` | `"standard"`, `"system"`, `"classic"`, `"wide"`, `"book"` or `"round"` |

## 5. Add CSS, if you need it

What `theme.json` can't do goes into `theme.css`. Use the colours by their names, then your CSS fits the light and the dark look:

```css
.note {
  border-left: 4px solid var(--accent);
  background: var(--wash);
}
```

The names of colours stay the same with updates. Names of classes such as `.note` can change, so use as few of them as possible.

## 6. Give it a name

At the top of `theme.json`:

```json
"name": "Autumn",
"description": "Warm colours for long evenings.",
"author": "Your name",
"version": "1.0.0"
```

## Use it and share it

Open **Admin → Themes** and press **Use**. Now everybody sees it.

**Download** makes a single file of your theme. On your server, or in any other Denofy forum, add this file under **Admin → Themes → Add a theme**. Nothing has to be copied to the server, and no restart is needed.

## If something doesn't work

| Problem | What helps |
| --- | --- |
| The theme isn't in the list | Reload **Admin → Themes**. If there is a mistake in the file, the reason stands at the top of that page |
| The page says it isn't a theme | Often a comma is missing, or there is one too many, in `theme.json` |
| Text is hard to read | For themes added as a file, the page lists the places. Choose darker text or a lighter background |
| The forum can't be used any more | Start it with `SAFE_MODE=1 npm start` and choose another theme |

## Where to go from here

- [Theme recipes](theme-recipes.md): headers, boxes, backgrounds and more to copy
- [Check, pack and share](sharing.md)
- [Theme reference](../THEMES.md): all colours, fields and CSS variables, and variants in other colours
- [Create a plugin](plugin.md), if your forum should also do something new
