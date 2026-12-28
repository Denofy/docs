---
title: Theme recipes
description: Ready-made pieces for Denofy themes. Colours, headers, boxes, backgrounds, phones and dark mode.
---

# Theme recipes

Pieces to copy into your theme. If you don't have one yet, start with [Create a theme](theme.md). Pieces in `json` belong into `theme.json`, those in `css` into `theme.css`. Reload **Admin → Themes** after every change.

Use the colours by name, for example `var(--accent)`. They fit light and dark by themselves.

> Colours and variables stay the same with updates, names of classes don't always. After an update, have a look at the pieces that use classes. These begin with a dot, such as `.panel`.

## Without CSS

### Only dark

```json
{ "scheme": "dark" }
```

People can then no longer choose light. With `both`, everybody sees what their device is set to.

### A header in colour

```json
{ "header": "color", "light": { "bar": "#1e3a5f" }, "dark": { "bar": "#14263d" } }
```

The text on it is white, so choose something dark.

### The same theme in red

```json
{ "variants": { "red": { "light": { "accent": "#a61b1b", "btn": "#a61b1b", "wash": "#fdeeee" }, "dark": { "accent": "#ff9d9d", "btn": "#b3261e", "btnink": "#ffffff", "wash": "#3a1a1a" } } } }
```

It gets a button of its own under **Admin → Themes**. The names can be `green`, `blue`, `red`, `slate`, `violet` and `orange`.

## Boxes and buttons

### Flat, without shadows

```css
:root { --shadow: none; }
```

### Soft, without lines

```css
.panel, .post { border-color: transparent; box-shadow: 0 1px 3px rgb(0 0 0 / .12); }
```

### Round buttons

```css
.btn { border-radius: 999px; }
```

### A coloured edge on hints

```css
.note { border-inline-start: 4px solid var(--accent); background: var(--wash); }
```

`inline-start` is the left side in English and the right side in Arabic.

## Header and background

### A gradient in the header

```css
.top { background: linear-gradient(100deg, var(--bar), color-mix(in srgb, var(--bar) 70%, #000)); }
```

This one needs `"header": "color"` in `theme.json`, or the text is hard to read.

### A quiet pattern

```css
body {
  background-image: radial-gradient(color-mix(in srgb, var(--ink) 9%, transparent) 1px, transparent 1px);
  background-size: 22px 22px;
}
```

### A picture

Themes can't load anything from other sites, so the picture has to be inside the CSS. That works well for small drawings:

```css
body {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Ccircle cx='30' cy='30' r='3' fill='%23888' fill-opacity='.18'/%3E%3C/svg%3E");
}
```

All CSS of a theme can have 100,000 characters. For photos, use the banner under **Admin → Layout**. A plugin can bring a theme with pictures and fonts as files, like [Minecraft](https://github.com/Denofy/Denofy/tree/main/extensions/minecraft) does.

## Text

### Larger headings

```css
h1 { font-size: 2.2rem; letter-spacing: -.02em; }
```

### Wider lines in posts

```css
.prose { max-width: none; }
```

Lines of about 78 characters are easiest to read. That is why it isn't like this from the start.

### Marked links

```css
.prose a { text-decoration-thickness: 2px; text-underline-offset: 3px; }
```

Leave the line below links in texts. Colour alone doesn't help everybody.

## Different for some

### Only on phones

```css
@media (max-width: 700px) {
  .panel { border-radius: 0; }
}
```

### Different in the dark

For colours, use `light-dark()`. The first one is for light, the second one for dark:

```css
.post { background: light-dark(#fffdf8, #1b1a17); }
```

Don't use `prefers-color-scheme`. Members can choose light or dark in the forum, whatever their device says, and that rule wouldn't notice.

### Movement only for those who want it

```css
@media (prefers-reduced-motion: no-preference) {
  .btn { transition: transform .15s; }
  .btn:hover { transform: translateY(-1px); }
}
```

## Before you share it

Look at these pages, each in light and dark, and once on a phone:

- the first page, a forum, and a topic with quotes, code and a poll
- a form with an error, for example a new topic without a title
- your settings, and a profile

Then let Denofy look for the rest:

```bash
npm run denofy -- theme:check my-theme
```

See [Check, pack and share](sharing.md).
