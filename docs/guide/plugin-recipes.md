---
title: Plugin recipes
description: Short pieces of code for everyday tasks in Denofy plugins, ready to copy.
---

# Plugin recipes

Short answers to “How do I …?”. Every piece belongs inside `setup(api) { … }`, see [Create a plugin](plugin.md). What it uses is imported at the top of `index.ts`:

```ts
import { field, html, HttpError, raw, render, tr, type Extension } from "../../src/extension.ts";
```

Take only the names you need.

## Show something

### Only to guests

```ts
api.block("home.top", (c) => !c.user && html`<p class="note">New here? <a href="/register">Sign up</a>, it's free.</p>`);
```

If the function returns nothing, nothing is shown. All places are in the [reference](../EXTENSIONS.md#places-for-blocks).

### Below the first post of a topic

```ts
api.block("post.bottom", (c, { post, topic }) => post.id === topic.first_post_id && html`<p class="hint">Did this help? Leave a reaction.</p>`);
```

`post.bottom` runs for every post on the page. Ask the simple question first, and don't use the database here if you can avoid it.

### Only in one forum

```ts
api.settings([{ name: "forum", label: "Forum", type: "forum", none: "No forum" }]);
api.block("forum.top", (c, { forum }) => forum.id === Number(api.option("forum")) && html`<p class="note">Please name your version when you ask.</p>`);
```

### Text with formatting from the administrators

```ts
api.settings([{ name: "text", label: "Text", type: "long", value: "**Welcome!** Please read [the rules](/rules)." }]);
api.block("home.bottom", () => html`<section class="panel box prose">${raw(render(api.option("text")).html)}</section>`);
```

`render` turns Markdown into safe HTML. Only because of that is `raw` fine here.

## Ask administrators

Every type of question in one list. `option` always returns text, so use `Number(…)` for numbers, and compare yes with `"1"`:

```ts
api.settings([
  { name: "title", label: "Title", value: "Hello" },
  { name: "more", label: "More text", type: "long", hint: "You can use Markdown." },
  { name: "count", label: "How many", type: "number", value: "5", min: 1, max: 50 },
  { name: "shown", label: "Show it to guests", type: "yesno", value: "1" },
  { name: "size", label: "Size", type: "choice", value: "m", choices: [["s", "Small"], ["m", "Medium"], ["l", "Large"]] },
  { name: "place", label: "Forum", type: "forum", none: "All forums" },
]);
api.block("home.aside", (c) => (c.user || api.option("shown") === "1") && html`<p>${api.option("title")}, ${Number(api.option("count")) * 2}</p>`);
```

Call `settings` once, with everything in it.

## Pages

### Only for the administration

```ts
api.admin("/admin/my-numbers", "My numbers");
api.get("/admin/my-numbers", (c) => {
  c.needAdmin();
  return api.page(c, tr("My numbers"), html`<h1>My numbers</h1><p>${api.load("runs") || "0"} runs so far.</p>`);
});
```

`api.admin` only adds the entry to the menu. `c.needAdmin()` protects the page, so never leave it out.

### Data for your script

```ts
api.get("/my-plugin/time.json", (c) => c.json({ now: Date.now(), member: c.user?.id ?? null }));
```

In `public/script.js`, read it with `await (await fetch("/my-plugin/time.json")).json()`. For programs outside of the forum, there is already an [API](../CONNECTING.md).

### Start a topic from your own form

```ts
api.settings([{ name: "ideas", label: "Forum for ideas", type: "forum", none: "Nowhere" }]);
api.get("/idea", (c) => {
  c.need();
  return api.page(c, tr("Your idea"), html`<h1>Your idea</h1><form method="post" action="/idea" class="panel form">
    ${field({ label: tr("In one sentence"), name: "title", attrs: 'required minlength="3" maxlength="120"' })}
    ${field({ label: tr("Whom does it help?"), name: "who", attrs: "required" })}
    <button class="btn">Send</button></form>`);
});
api.post("/idea", async (c) => {
  const f = await c.form(), forum = Number(api.option("ideas"));
  if (!forum) throw new HttpError(422, "No forum has been chosen for ideas yet.");
  const t = api.topic(c, { forum, title: f.str("title"), text: `**Helps:** ${f.str("who")}` });
  return c.redirect(`/topic/${t.topicId}`, t.pending ? "Thank you! A moderator will have a look." : "Thank you!");
});
```

`api.topic` checks permissions, spam rules and limits like the forum does.

## React to what happens

### Tell somebody

```ts
api.on("post.reacted", ({ postId, type }) => {
  const post = type && api.about("post", postId);
  if (!post) return;
  const count = Object.values(post.reactions).reduce((a, b) => a + b, 0);
  if (count === 10) api.alert(post.author.id, () => tr("Ten people reacted to one of your posts!"), `/post/${postId}`);
});
```

The text is a function, because it is called in the language of whoever reads it.

### Follow what moderators do

```ts
api.on("post.removed", ({ postId, byId }) => {
  console.log(byId ? `Post ${postId} was removed by ${api.about("member", byId)?.name}` : `Post ${postId} is hidden after reports`);
});
```

If your plugin keeps copies of posts, delete them here. Otherwise they stay readable although they were taken down.

> You want to send new topics to Discord, Slack or a program of yours? That needs no plugin: **Admin → Webhooks** has [webhooks](../CONNECTING.md). They already know which forums are public.

### Every hour

```ts
api.every(60, () => {
  const runs = Number(api.load("runs")) + 1;
  api.save("runs", String(runs));
});
```

The first time comes after the 60 minutes, not at once. `save` keeps the value, also after a restart.

## Change and refuse texts

### Replace an old address

```ts
api.filterText((text) => text.replaceAll("https://old.example.org", "https://example.org"));
```

This changes what is saved from now on. Posts that are there already stay as they are.

### No links from people who are new

```ts
api.check((text, user) => /https?:\/\//.test(text) && (api.about("member", user.id)?.posts ?? 0) < 3 && "You can use links after your third post.");
```

The team isn't asked, so try it with an ordinary member. For the usual cases, there are [settings](../admin/order.md) already.

## Several files

A plugin can have as many files as you like. Import them with their full name, including `.ts`:

```
own/extensions/my-plugin/
  extension.json
  index.ts
  store.ts      everything about the database
  views.ts      everything about pages
```

`index.ts` then begins with `import { list } from "./store.ts";`. Types need the word `type`: `import { html, type Ctx } from "../../src/extension.ts"`. Without it, the plugin doesn't start. TypeScript that needs a compiler, such as `enum`, doesn't work either. Denofy runs your files as they are.

## Something is missing?

If you can't do something with `api`, please [tell us](https://github.com/Denofy/Denofy/issues) instead of importing other files from `src/`. Those can change with every update.
