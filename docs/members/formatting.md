---
title: Formatting posts
description: Every sign Denofy understands in a post, with examples to copy.
---

# Formatting posts

The buttons above the text do all of this for you. If you prefer to type, these are the signs. They work in posts, messages, events and on your profile, and turn into the finished form while you write.

## Text

| You type | You get |
| --- | --- |
| `**bold**` | **bold** |
| `*italic*` or `_italic_` | *italic* |
| `~~crossed out~~` | ~~crossed out~~ |
| `` `code` `` | `code` |
| `# Heading` | A heading. `##`, `###` and `####` are smaller ones |
| `---` alone on a line | A line across the text |
| `@Mara` | A link to the profile. Mara is notified |
| `\*` | The sign itself, here an asterisk |

A new line stays a new line. An empty line begins a new paragraph.

## Lists

```markdown
- Clamps
- Glue
  - for indoors

1. Sand it
2. Oil it
```

Two spaces in front move an entry in. Instead of `-`, you can write `*` or `+`.

## Quotes

```markdown
> Stand the panel on edge, so that both sides get air.
```

You rarely need to type this: select text in a post, and you can quote just that part.

## Links, videos and pages

```markdown
[Cutting list](https://example.org/list)
```

- An address without brackets becomes a link by itself.
- **Alone on a line,** a link becomes a small card with the title of the page. A link to a topic in the same forum shows the title of that topic.
- Links to YouTube and Vimeo that stand alone become a player after a click. Before that, those sites learn nothing about the reader.

## Pictures and files

Drag them into the text, paste them, or choose them with the button. What stands between the brackets describes the picture for people who can't see it:

```markdown
![A table of oak in front of a window](/file/…)
```

`![-](/file/…)` says that a picture is only decoration. More about this under [Pictures](../admin/pictures.md#descriptions-of-pictures).

## Code

Put three backticks above and below it. The name of the language after the first three adds colours:

````markdown
```js
const planks = 5;
```
````

Many languages are known, for example `js`, `ts`, `python`, `java`, `c`, `rust`, `go`, `php`, `sql`, `html`, `css`, `json`, `yaml` and `bash`.

## Tables

```markdown
| Wood  | Outdoors | Hardness |
| :---- | :------: | -------: |
| Larch |   yes    |       19 |
| Beech |    no    |       34 |
```

The colons decide whether a column is aligned to the left, the middle or the right.

## Spoilers

Hides something until the reader clicks it. The words after `spoiler` are the title, and you can leave them out:

```markdown
::: spoiler How the film ends
They sell the workshop.
:::
```

Spoilers stay hidden in search results and previews, too.

> HTML has no effect. It appears in the post exactly as you typed it.
