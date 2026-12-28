---
title: Finding mistakes
description: See changes at once while you write Denofy plugins and themes, and find out why something doesn't work.
---

# Finding mistakes

Something doesn't work the way you want. This page helps you to find out why.

## See changes at once

Start the forum like this while you write:

```bash
npm run dev
```

| You change | What happens |
| --- | --- |
| `index.ts` or another `.ts` file of a plugin | The forum restarts by itself. Reload the page |
| `theme.json` or `theme.css` | It is read again. Reload the page |
| A `.css` or `.js` file in `public/` of a plugin | Reload the page |
| `extension.json` or a file in `languages/` | Save `index.ts` once more, so that the forum restarts |

Mistakes in themes are printed in the terminal window. The forum uses its usual look until they are repaired.

## Where errors are

- **In the terminal window** where the forum runs. The first lines are the important ones: what went wrong, and in which file and line.
- **Under Admin → System.** Everything that was logged is there, also on a server.
- **Under Admin → Extensions,** if a plugin doesn't start.
- **In the browser,** if your own script does nothing. Open the developer tools with F12 and look at the console.

To see what your code does, write something into the terminal window:

```ts
api.on("post.published", (x) => console.log("published", x));
```

## Ask the forum first

These two find the usual mistakes without running anything:

```bash
npm run denofy -- extension:check my-plugin
```

```bash
npm run denofy -- theme:check my-theme
```

## Common mistakes

| What you see | Why, and what helps |
| --- | --- |
| Nothing appears in a block | The function returned nothing, or it failed. Look into the terminal window |
| `undefined` or `[object Promise]` on a page | Something needs `await`. Blocks can't wait, so prepare the data before: with `api.every`, or when an event arrives |
| Your HTML appears as text | It is a normal text. Write it with `` html`…` `` |
| `does not provide an export named …` | It is a type. Write `type` in front: `import { html, type Ctx }` |
| `enum`, `namespace` or `private x` in a constructor don't work | Denofy runs your files as they are. Only TypeScript that can be left out is possible |
| A form leads to an error page with 403 | The member may not do that, or the form came from another address. Open the forum under the address it knows |
| A script or picture from another site doesn't load | Browsers block that on purpose. Put the file into `public/` |
| `onclick="…"` does nothing | Also blocked. Put the code into a file in `public/` and load it with `api.script` |
| A column doesn't exist, although you added it to `tables` | An old step was changed. Every step runs once, so add a new one at the end |
| The forum doesn't start any more | `SAFE_MODE=1 npm start` starts it without plugins and themes |

## Start again with a table

While you try things out, a wrong table can stay behind. The simplest way out is an empty forum: create a new database, set it as `DATABASE_URL`, and start. `npm run seed` fills it with sample content.

Never do that with a forum people use. There, add a step at the end of `tables` that repairs it.

## Ask somebody

Didn't find it? Ask in [our forum](https://forum.denofy.com). Tell us which version of Denofy you have, what you expected, what happened instead, and the first lines of the error.

## Where to go from here

- [Test your plugin](testing.md), so that a mistake doesn't come back
- [Plugin reference](../EXTENSIONS.md)
